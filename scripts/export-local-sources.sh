#!/usr/bin/env bash
# 把构建需要的数据导出到 .sources/，和 CI 检出的内容一致：
#   .sources/lithe   主仓库最新稳定版标签（只取官网用到的目录）
#   .sources/matrix  主仓库 origin/main 上的功能矩阵：矩阵是工程盘点记录，PR 合入就生效，不等发版
#   .sources/store   Lithe Store 的 origin/main
#   .sources/core    这个标签固定的 Rust Core 提交上的插件 API 总表（经 GitHub API 读取，不克隆 Core）
# 用法：scripts/export-local-sources.sh [主仓库检出] [Store 检出] [标签] [读矩阵的主仓库检出]
#       scripts/export-local-sources.sh --paths          # 只打印按标签导出的路径（CI 稀疏检出用）
#       scripts/export-local-sources.sh --matrix-paths   # 只打印按 main 导出的路径（CI 稀疏检出用）
# 不传标签时按 GitHub 上标记为 latest 的发布取，和 CI 一致。读矩阵的检出默认就是主仓库检出。
set -euo pipefail

# 只导出官网读取的路径。docs/assets 里的截图是测试遗留，官网不用；
# 官网自己的截图放在本仓库 static/screenshots/。
lithe_paths=(
  README.md
  docs/releases
  desktop/assets/icon.png
  docs/development/macos-plugin-api-plan.md
  scripts/desktop/build-desktop-core.sh
)

# 插件 API 页读取的 Core 文件。Core 的提交取这个标签的 build-desktop-core.sh 里固定的 PINNED_CORE_REVISION，
# 这样官网写的 API 和这个版本实际链接的 Core 一致。
core_repo="Lithe-IDEA/Lithe-core-rust"
core_paths=(
  shared/plugins/reference/api-catalog.md
)

# 功能矩阵读 main，不读标签。
matrix_paths=(
  shared/platform-feature-matrix
)

if [[ "${1:-}" == "--paths" ]]; then
  printf '%s\n' "${lithe_paths[@]}"
  exit 0
fi
if [[ "${1:-}" == "--matrix-paths" ]]; then
  printf '%s\n' "${matrix_paths[@]}"
  exit 0
fi

root="$(cd "$(dirname "$0")/.." && pwd)"
lithe_repo="${1:-$root/../Lithe-IDEA}"
store_repo="${2:-$root/../Lithe-store}"
tag="${3:-}"
matrix_repo="${4:-$lithe_repo}"

if [[ -z "$tag" ]]; then
  tag="$(gh api repos/1lck/Lithe-IDEA/releases/latest --jq .tag_name)"
fi

# 标签已经在本地（CI 的稀疏浅克隆就是按标签检出的）就不再抓取，免得把整个提交的文件都下载下来。
if ! git -C "$lithe_repo" rev-parse -q --verify "refs/tags/$tag" >/dev/null; then
  git -C "$lithe_repo" fetch -q origin "refs/tags/$tag:refs/tags/$tag"
fi
git -C "$store_repo" fetch -q origin main
git -C "$matrix_repo" fetch -q origin main

rm -rf "$root/.sources"
mkdir -p "$root/.sources/lithe" "$root/.sources/matrix" "$root/.sources/store" "$root/.sources/core"
# 不用 git archive：它在部分克隆里会把整个提交的文件都下载下来。逐个读取只碰导出的路径，
# 也不改动主仓库检出的工作区和暂存区。
while IFS=' ' read -r -d '' oid file; do
  mkdir -p "$root/.sources/lithe/$(dirname "$file")"
  git -C "$lithe_repo" cat-file blob "$oid" > "$root/.sources/lithe/$file"
done < <(git -C "$lithe_repo" ls-tree -r -z --format='%(objectname) %(path)' "$tag" -- "${lithe_paths[@]}")
while IFS=' ' read -r -d '' oid file; do
  mkdir -p "$root/.sources/matrix/$(dirname "$file")"
  git -C "$matrix_repo" cat-file blob "$oid" > "$root/.sources/matrix/$file"
done < <(git -C "$matrix_repo" ls-tree -r -z --format='%(objectname) %(path)' origin/main -- "${matrix_paths[@]}")
git -C "$store_repo" archive origin/main | tar -x -C "$root/.sources/store"

core_rev="$(sed -n 's/^PINNED_CORE_REVISION="\([0-9a-f]\{40\}\)"$/\1/p' "$root/.sources/lithe/scripts/desktop/build-desktop-core.sh")"
if [[ -z "$core_rev" ]]; then
  echo "$tag 的 scripts/desktop/build-desktop-core.sh 里找不到 PINNED_CORE_REVISION" >&2
  exit 1
fi
for file in "${core_paths[@]}"; do
  mkdir -p "$root/.sources/core/$(dirname "$file")"
  gh api -H "Accept: application/vnd.github.raw" "repos/$core_repo/contents/$file?ref=$core_rev" > "$root/.sources/core/$file"
done

printf '{"tag":"%s","commit":"%s"}\n' "$tag" "$(git -C "$lithe_repo" rev-list -n1 "$tag")" > "$root/.sources/lithe/.source.json"
printf '{"ref":"main","commit":"%s","date":"%s"}\n' "$(git -C "$matrix_repo" rev-parse origin/main)" "$(git -C "$matrix_repo" log -1 --format=%cs origin/main)" > "$root/.sources/matrix/.source.json"
printf '{"commit":"%s"}\n' "$(git -C "$store_repo" rev-parse origin/main)" > "$root/.sources/store/.source.json"
printf '{"commit":"%s"}\n' "$core_rev" > "$root/.sources/core/.source.json"
echo "已导出 $tag、功能矩阵 main $(git -C "$matrix_repo" rev-parse --short origin/main)、Store $(git -C "$store_repo" rev-parse --short origin/main) 和 Core ${core_rev:0:9} 到 .sources/"
