---
title: Contribute
description: Learn the repository layout, build Lithe from source, and submit changes as a draft pull request.
---

Lithe is split across several repositories. The desktop client, shared rules, plugins, Marketplace index and website are maintained separately. Find the repository that owns your change, then follow its build and validation workflow.

## Repository layout

| Repository | Contents |
| --- | --- |
| [1lck/Lithe-IDEA](https://github.com/1lck/Lithe-IDEA) | Desktop client, install scripts and release workflow |
| [Lithe-IDEA/Lithe-core-rust](https://github.com/Lithe-IDEA/Lithe-core-rust) | Shared rules, plugin contract and SDKs |
| [Lithe-IDEA/lithe-plugin-*](https://github.com/Lithe-IDEA) | Language and tool plugins, each in its own repository |
| [Lithe-IDEA/Lithe-store](https://github.com/Lithe-IDEA/Lithe-store) | Marketplace index |
| [Lithe-IDEA/Lithe-website](https://github.com/Lithe-IDEA/Lithe-website) | Website and help documentation |

## Before you start

Building the desktop client from source requires:

- Go 1.27.4.
- Rust 1.100.0, installed with rustup. The repository’s toolchain file pins the version.
- Node.js 20.11 or later, for localization messages and script checks.
- GNU make and Bash.
- A platform C toolchain: Xcode Command Line Tools on macOS, MinGW-w64 on Windows, or your distribution’s compiler on Linux.

The first build needs access to GitHub, the Go module proxy and crates.io. Build each system’s program on that system; cross-OS builds are not supported.

On Windows, also add the `x86_64-pc-windows-gnu` target with rustup. On Linux, also install system libraries such as XCB, Vulkan, Cairo and Pango. The [desktop getting-started guide](https://github.com/1lck/Lithe-IDEA/blob/main/docs/development/desktop-getting-started.md) (in Chinese) has the full install commands for each platform.

## Build from source

macOS and Linux:

```bash
git clone https://github.com/1lck/Lithe-IDEA.git
cd Lithe-IDEA
make -C desktop run
```

On Windows, run these commands in Git Bash. Disable line-ending conversion when cloning, then use MinGW’s make:

```bash
git clone -c core.autocrlf=false https://github.com/1lck/Lithe-IDEA.git
cd Lithe-IDEA
mingw32-make -C desktop run
```

The development build starts from `.artifacts/desktop/bin/lithe`, or `lithe.exe` on Windows.

## Run the pre-submit checks

From the repository root, run the same checks as CI:

```bash
make -C desktop check
node scripts/i18n/verify-app-language-localization.mjs
node scripts/i18n/generate-i18n.mjs --check
./scripts/desktop/verify/verify-runtime-bundle-immutability.sh
```

`make -C desktop check` covers formatting, static checks and tests. If the UI text check fails, add the missing messages or use the shared text interface; do not weaken the check.

## Open a pull request

1. Make the change on a branch and put the linked issue first in the pull request.
2. Choose one type: feat, fix, docs or release.
3. Keep only the selected type’s section in the pull request template, plus “Scope checks” and “Verification”.
4. Use the title format `type(scope): summary`, for example `fix(macos): …`.
5. Open it as a draft by default:

   ```bash
   gh pr create --draft --body-file <file>
   ```

6. A draft runs only the Linux checks. After local validation passes, run `gh pr ready` to trigger the full CI.
7. After marking it ready, batch further changes into one push; every push runs the full CI again.

Answer the checklist honestly. Tick what you did; when a whole group does not apply, follow the template’s N/A instructions instead of ticking everything in advance.

## Change UI text and documentation

UI text lives in the Chinese and English messages under `shared/i18n/`. Add both languages first, then run:

```bash
node scripts/i18n/generate-i18n.mjs
```

Do not hard-code user-facing text in Go code.

Website help pages live in `content/zh/` and `content/en/`, with one page per language. Keep UI text identical to the app, and write in-site links from the site root.

## Related

- [Report a problem](/docs/report/)
- [Build a plugin](/docs/plugins-dev/)
- [Publish to the Marketplace](/docs/plugins-publish/)
