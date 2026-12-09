// 代码块语法高亮：构建时把代码切成带 class 的 <span>，页面上不需要脚本。
// 只做“看得清结构”的轻量词法着色（字符串、注释、关键字、键名、数字等），不解析语法树。
// 不认识的语言原样转义输出，和没有高亮时一样。

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const span = (cls, s) => `<span class="${cls}">${esc(s)}</span>`;
const words = (list) => new RegExp(`\\b(?:${list.trim().split(/\s+/).join('|')})\\b`, 'y');

/** 字符串里的 ${…} 和 $VAR 单独标出来，插件清单和脚本里的变量一眼就能看到。 */
function stringWithVars(s, vars = /\$\{[^}\n]+\}/g) {
  let out = '';
  let last = 0;
  for (const m of s.matchAll(vars)) {
    out += esc(s.slice(last, m.index)) + span('tk-var', m[0]);
    last = m.index + m[0].length;
  }
  return `<span class="tk-str">${out}${esc(s.slice(last))}</span>`;
}

/**
 * 从左到右扫描：每个位置按顺序试规则，第一条匹配的生效；都不匹配时整段吞掉一个标识符，
 * 避免关键字、数字规则在单词中间命中。
 * @param {string} text
 * @param {{re:RegExp, cls?:string, render?:(m:RegExpExecArray)=>string}[]} rules 每条正则都必须带 y 标志
 */
function tokenize(text, rules) {
  let out = '';
  let plain = '';
  let i = 0;
  const word = /[A-Za-z0-9_]+/y;
  outer: while (i < text.length) {
    for (const r of rules) {
      r.re.lastIndex = i;
      const m = r.re.exec(text);
      if (m && m[0].length) {
        if (plain) { out += esc(plain); plain = ''; }
        out += r.render ? r.render(m) : span(r.cls, m[0]);
        i += m[0].length;
        continue outer;
      }
    }
    word.lastIndex = i;
    const w = word.exec(text);
    const piece = w ? w[0] : text[i];
    plain += piece;
    i += piece.length;
  }
  return out + esc(plain);
}

/* ---------------- 各语言规则 ---------------- */

const DQ = /"(?:[^"\\\n]|\\.)*"/y;
const SQ = /'(?:[^'\\\n]|\\.)*'/y;
const NUM = /-?\b(?:0[xX][\da-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d+)?)(?:[a-zA-Z_]\w*)?\b/y;

const JSON_RULES = [
  { re: /\/\/[^\n]*|\/\*[\s\S]*?\*\//y, cls: 'tk-com' },
  { re: /"(?:[^"\\\n]|\\.)*"(?=\s*:)/y, cls: 'tk-prop' },
  { re: DQ, render: (m) => stringWithVars(m[0]) },
  { re: /-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/y, cls: 'tk-num' },
  { re: /\b(?:true|false|null)\b/y, cls: 'tk-lit' },
  { re: /[{}[\],:]/y, cls: 'tk-pun' },
];

const SHELL_VARS = /\$\{[^}\n]+\}|\$[A-Za-z_]\w*|\$[0-9@#?*!$-]/g;
const SHELL_RULES = [
  { re: /(?<=^|[ \t;])#[^\n]*/my, cls: 'tk-com' },
  { re: /^[ \t]*(?:\$|%|❯|PS>|>) (?=\S)/my, cls: 'tk-pun' },
  { re: /"(?:[^"\\]|\\.)*"/y, render: (m) => stringWithVars(m[0], SHELL_VARS) },
  { re: /'[^']*'/y, cls: 'tk-str' },
  { re: /\$\{[^}\n]+\}|\$[A-Za-z_]\w*|\$[0-9@#?*!$-]|\$\(/y, cls: 'tk-var' },
  { re: /(?<=^[ \t]*|[ \t])[A-Za-z_]\w*(?==)/my, cls: 'tk-var' },
  { re: /(?<=[ \t])--?(?:[A-Za-z0-9][\w.-]*)?(?==|[ \t\n;|&)]|$)/my, cls: 'tk-opt' },
  { re: /\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|source)\b(?![-./])/y, cls: 'tk-kw' },
  { re: /(?<=(?:^|&&|\|\||[|;(])[ \t]*)(?<!\\\n[ \t]*)(?:sudo[ \t]+)?[A-Za-z_./~][\w./~+-]*/my, cls: 'tk-fn' },
  { re: /&&|\|\||[|;&]|>>?|<|\\$/my, cls: 'tk-pun' },
];

const TOML_RULES = [
  { re: /#[^\n]*/y, cls: 'tk-com' },
  { re: /^[ \t]*\[\[?[^\]\n]+\]\]?/my, cls: 'tk-tag' },
  { re: /^[ \t]*[A-Za-z0-9_.\-"' ]+?(?=[ \t]*=)/my, cls: 'tk-prop' },
  { re: /"""[\s\S]*?"""|'''[\s\S]*?'''/y, cls: 'tk-str' },
  { re: DQ, render: (m) => stringWithVars(m[0]) },
  { re: /'[^'\n]*'/y, cls: 'tk-str' },
  { re: /\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})?)?/y, cls: 'tk-num' },
  { re: /[+-]?\b(?:\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d+)?|0x[\da-fA-F_]+|inf|nan)\b/y, cls: 'tk-num' },
  { re: /\b(?:true|false)\b/y, cls: 'tk-lit' },
  { re: /[=[\]{},]/y, cls: 'tk-pun' },
];

const YAML_RULES = [
  { re: /(?<=^|[ \t])#[^\n]*/my, cls: 'tk-com' },
  { re: /^(?:---|\.\.\.)(?=\s|$)/my, cls: 'tk-pun' },
  { re: /(?<=^[ \t]*)-(?=[ \t])/my, cls: 'tk-pun' },
  { re: /(?<=^[ \t]*(?:-[ \t]+)?)(?:"[^"\n]*"|'[^'\n]*'|[^\s#:'"[{\-][^:#\n]*?|-[^\s:#][^:#\n]*?)(?=:(?:[ \t]|$))/my, cls: 'tk-prop' },
  { re: DQ, render: (m) => stringWithVars(m[0]) },
  { re: /'(?:[^'\n]|'')*'/y, cls: 'tk-str' },
  { re: /[&*][A-Za-z0-9_-]+/y, cls: 'tk-var' },
  { re: /(?<=:[ \t]+|-[ \t]+)(?:true|false|null|yes|no|on|off|~)(?=[ \t]*(?:#|$))/my, cls: 'tk-lit' },
  { re: /(?<=:[ \t]+|-[ \t]+)[+-]?\d[\d_]*(?:\.\d+)?(?=[ \t]*(?:#|$))/my, cls: 'tk-num' },
  { re: /[:{}[\],|>]/y, cls: 'tk-pun' },
];

function renderTag(m) {
  // <name attr="value" …> 里拆出标签名、属性名和属性值。
  const t = m[0];
  const head = t.match(/^<\/?[\w:.-]+/)[0];
  const tail = t.match(/\s*\/?>$/)[0];
  const body = t.slice(head.length, t.length - tail.length);
  const attrs = body.replace(/([^\s=]+)(\s*=\s*)?("[^"]*"|'[^']*'|[^\s"']+)?|(\s+)/g, (_, name, eq, val, ws) => {
    if (ws) return ws;
    let s = span('tk-prop', name);
    if (eq) s += span('tk-pun', eq);
    if (val) s += stringWithVars(val);
    return s;
  });
  return span('tk-tag', head) + attrs + span('tk-tag', tail);
}

const XML_RULES = [
  { re: /<!--[\s\S]*?-->/y, cls: 'tk-com' },
  { re: /<!\[CDATA\[[\s\S]*?\]\]>/y, cls: 'tk-str' },
  { re: /<[?!][\s\S]*?>/y, cls: 'tk-pun' },
  { re: /<\/?[A-Za-z][\w:.-]*(?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*\s*\/?>/y, render: renderTag },
  { re: /&(?:#\d+|#x[\da-fA-F]+|\w+);/y, cls: 'tk-lit' },
];

const DIFF_RULES = [
  { re: /^(?:diff |index |\+\+\+ |--- |@@)[^\n]*/my, cls: 'tk-meta' },
  { re: /^\+[^\n]*/my, cls: 'tk-ins' },
  { re: /^-[^\n]*/my, cls: 'tk-del' },
];

const INI_RULES = [
  { re: /^[ \t]*[#;!][^\n]*/my, cls: 'tk-com' },
  { re: /^[ \t]*\[[^\]\n]+\]/my, cls: 'tk-tag' },
  { re: /^[ \t]*(?:export[ \t]+)?[^\s=:#;[][^=:\n]*?(?=[ \t]*[=:])/my, cls: 'tk-prop' },
  { re: DQ, render: (m) => stringWithVars(m[0]) },
  { re: SQ, cls: 'tk-str' },
  { re: /\b(?:true|false|yes|no|on|off)\b/y, cls: 'tk-lit' },
  { re: /\b\d+(?:\.\d+)?\b/y, cls: 'tk-num' },
  { re: /[=:]/y, cls: 'tk-pun' },
];

const MD_RULES = [
  { re: /^```[^\n]*|^~~~[^\n]*/my, cls: 'tk-pun' },
  { re: /^#{1,6}[ \t][^\n]*/my, cls: 'tk-kw' },
  { re: /^[ \t]*(?:[-*+]|\d+\.)(?=[ \t])/my, cls: 'tk-pun' },
  { re: /^>[^\n]*/my, cls: 'tk-com' },
  { re: /`[^`\n]+`/y, cls: 'tk-str' },
  { re: /!?\[[^\]\n]*\]\([^)\n]*\)/y, cls: 'tk-fn' },
  { re: /\*\*[^*\n]+\*\*|__[^_\n]+__/y, cls: 'tk-lit' },
];

const SQL_RULES = [
  { re: /--[^\n]*|\/\*[\s\S]*?\*\//y, cls: 'tk-com' },
  { re: /'(?:[^']|'')*'/y, cls: 'tk-str' },
  { re: /"[^"\n]*"|`[^`\n]*`/y, cls: 'tk-prop' },
  { re: NUM, cls: 'tk-num' },
  { re: /\b(?:select|from|where|and|or|not|insert|into|values|update|set|delete|create|table|index|view|drop|alter|add|column|primary|key|foreign|references|join|left|right|inner|outer|full|on|as|group|by|order|asc|desc|having|limit|offset|union|all|distinct|case|when|then|else|end|is|null|in|exists|between|like|default|unique|constraint|if|begin|commit|rollback|with|returning)\b/iy, cls: 'tk-kw' },
  { re: /\b(?:true|false)\b/iy, cls: 'tk-lit' },
  { re: /\b(?:int|integer|bigint|smallint|text|varchar|char|boolean|bool|real|double|float|numeric|decimal|date|time|timestamp|blob|json|jsonb|uuid|serial)\b/iy, cls: 'tk-typ' },
  { re: /\b[A-Za-z_]\w*(?=\s*\()/y, cls: 'tk-fn' },
];

const DOCKER_RULES = [
  { re: /^[ \t]*#[^\n]*/my, cls: 'tk-com' },
  { re: /^[ \t]*(?:FROM|RUN|CMD|LABEL|MAINTAINER|EXPOSE|ENV|ADD|COPY|ENTRYPOINT|VOLUME|USER|WORKDIR|ARG|ONBUILD|STOPSIGNAL|HEALTHCHECK|SHELL)\b/imy, cls: 'tk-kw' },
  { re: /\b(?:AS)\b/y, cls: 'tk-kw' },
  ...SHELL_RULES.slice(2),
];

/* 类 C 语言：同一套规则，按语言换注释、字符串和关键字。 */

const KW = {
  java: 'abstract assert break case catch class const continue default do else enum extends final finally for goto if implements import instanceof interface native new package private protected public return static strictfp super switch synchronized throw throws transient try volatile while var record sealed permits yield',
  kotlin: 'as break class continue do else for fun if in interface is object package return super throw try typealias typeof val var when while by catch constructor init finally import where actual abstract annotation companion const crossinline data enum expect external final infix inline inner internal lateinit noinline open operator out override private protected public reified sealed suspend tailrec vararg',
  scala: 'abstract case catch class def do else extends final finally for forSome if implicit import lazy match new object override package private protected return sealed super throw trait try type val var while with yield given using then enum export',
  groovy: 'abstract as assert break case catch class const continue def default do else enum extends final finally for goto if implements import in instanceof interface new package private protected public return static super switch synchronized throw throws trait try var while',
  go: 'break case chan const continue default defer else fallthrough for func go goto if import interface map package range return select struct switch type var',
  rust: 'as async await break const continue crate dyn else enum extern fn for if impl in let loop match mod move mut pub ref return static struct trait type unsafe use where while',
  js: 'break case catch class const continue debugger default delete do else export extends finally for from function if import in instanceof let new of return static super switch throw try typeof var void while with yield async await',
  ts: 'break case catch class const continue debugger default delete do else export extends finally for from function if import in instanceof let new of return static super switch throw try typeof var void while with yield async await as interface type enum implements private protected public readonly declare namespace abstract keyof infer is satisfies',
  swift: 'associatedtype class deinit enum extension fileprivate func import init inout internal let open operator private protocol public rethrows static struct subscript typealias var break case continue default defer do else fallthrough for guard if in repeat return switch where while as catch is throw throws try async await some any actor nonisolated',
  c: 'auto break case const continue default do else enum extern for goto if inline register restrict return sizeof static struct switch typedef union volatile while class namespace template typename public private protected virtual override final new delete using operator friend constexpr noexcept explicit mutable try catch throw',
  csharp: 'abstract as base break case catch checked class const continue default delegate do else enum event explicit extern finally fixed for foreach goto if implicit in interface internal is lock namespace new operator out override params private protected public readonly record ref return sealed sizeof stackalloc static struct switch throw try typeof unchecked unsafe using var virtual volatile while async await get set init yield',
  php: 'abstract and array as break callable case catch class clone const continue declare default do echo else elseif empty enddeclare endfor endforeach endif endswitch endwhile extends final finally fn for foreach function global goto if implements include include_once instanceof insteadof interface isset list match namespace new or print private protected public readonly require require_once return static switch throw trait try unset use var while xor yield',
  dart: 'abstract as assert async await break case catch class const continue covariant default deferred do dynamic else enum export extends extension external factory final finally for get if implements import in interface is late library mixin new on operator part required rethrow return set show static super switch sync throw try typedef var while with yield',
  python: 'and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case',
  ruby: 'alias and begin break case class def defined do else elsif end ensure for if in module next not or redo rescue retry return then undef unless until when while yield require require_relative attr_accessor attr_reader puts',
  lua: 'and break do else elseif end for function goto if in local not or repeat return then until while',
};

const LIT = {
  default: 'true false null this super',
  kotlin: 'true false null this super',
  go: 'true false nil iota',
  rust: 'true false self Self super crate',
  js: 'true false null undefined this super NaN Infinity',
  swift: 'true false nil self Self super',
  c: 'true false NULL nullptr this',
  python: 'True False None self cls',
  ruby: 'true false nil self',
  lua: 'true false nil self',
  php: 'true false null TRUE FALSE NULL this',
};

const BUILTIN_TYPES = {
  java: 'boolean byte char double float int long short void',
  kotlin: '',
  go: 'bool byte complex64 complex128 error float32 float64 int int8 int16 int32 int64 rune string uint uint8 uint16 uint32 uint64 uintptr any',
  rust: 'bool char f32 f64 i8 i16 i32 i64 i128 isize str u8 u16 u32 u64 u128 usize',
  c: 'bool char double float int long short signed unsigned void size_t int8_t int16_t int32_t int64_t uint8_t uint16_t uint32_t uint64_t auto',
  csharp: 'bool byte char decimal double float int long object sbyte short string uint ulong ushort void dynamic',
  dart: 'bool double int num void',
  ts: 'any boolean never number object string symbol unknown void bigint',
  python: 'bool bytes dict float int list object set str tuple',
};

function clike(lang) {
  const family = {
    java: 'java', kotlin: 'kotlin', scala: 'scala', groovy: 'groovy', go: 'go', rust: 'rust', js: 'js', ts: 'ts', swift: 'swift',
    c: 'c', csharp: 'csharp', php: 'php', dart: 'dart', python: 'python', ruby: 'ruby', lua: 'lua',
  }[lang];
  const hashComments = family === 'python' || family === 'ruby';
  const rules = [];
  if (family === 'lua') rules.push({ re: /--\[(=*)\[[\s\S]*?\]\1\]|--[^\n]*/y, cls: 'tk-com' });
  else if (hashComments) rules.push({ re: /#[^\n]*/y, cls: 'tk-com' });
  else rules.push({ re: /\/\/[^\n]*|\/\*[\s\S]*?\*\//y, cls: 'tk-com' });
  if (family === 'php') rules.push({ re: /#(?!\[)[^\n]*/y, cls: 'tk-com' });

  // 字符串：先长后短。
  if (family === 'python') rules.push({ re: /(?:[rRbBuUfF]{1,2})?(?:"""[\s\S]*?"""|'''[\s\S]*?''')/y, cls: 'tk-str' });
  if (['java', 'kotlin', 'scala', 'groovy', 'swift', 'dart'].includes(family)) rules.push({ re: /"""[\s\S]*?"""/y, cls: 'tk-str' });
  if (family === 'rust') {
    rules.push({ re: /b?r(#*)"[\s\S]*?"\1/y, cls: 'tk-str' });
    rules.push({ re: /b?'(?:[^'\\\n]|\\(?:x[\da-fA-F]{2}|u\{[\da-fA-F]+\}|.))'/y, cls: 'tk-str' });
    rules.push({ re: /'[A-Za-z_]\w*\b(?!')/y, cls: 'tk-var' });
    rules.push({ re: /#!?\[[^\]\n]*\]/y, cls: 'tk-tag' });
  }
  if (family === 'python') rules.push({ re: /(?:[rRbBuUfF]{1,2})?(?:"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')/y, cls: 'tk-str' });
  else rules.push({ re: /b?"(?:[^"\\\n]|\\.)*"/y, render: (m) => stringWithVars(m[0], /\$\{[^}\n]+\}|\\\([^)\n]*\)/g) });
  if (family !== 'rust' && family !== 'python') rules.push({ re: SQ, cls: 'tk-str' });
  if (family === 'js' || family === 'ts' || family === 'go') rules.push({ re: /`(?:[^`\\]|\\.)*`/y, render: (m) => stringWithVars(m[0]) });
  if (family === 'php') rules.push({ re: /\$[A-Za-z_]\w*/y, cls: 'tk-var' });

  // 注解、装饰器、预处理指令、宏。
  if (['java', 'kotlin', 'scala', 'groovy', 'python', 'dart', 'ts', 'js', 'swift'].includes(family)) rules.push({ re: /@[A-Za-z_][\w.]*/y, cls: 'tk-tag' });
  if (family === 'c' || family === 'csharp') rules.push({ re: /^[ \t]*#[ \t]*\w+[^\n]*/my, cls: 'tk-tag' });
  if (family === 'rust') rules.push({ re: /\b[a-z_]\w*!(?=\s*[([{])/y, cls: 'tk-fn' });

  rules.push({ re: NUM, cls: 'tk-num' });
  rules.push({ re: words(KW[family]), cls: 'tk-kw' });
  rules.push({ re: words(LIT[family] || LIT.default), cls: 'tk-lit' });
  if (BUILTIN_TYPES[family]) rules.push({ re: words(BUILTIN_TYPES[family]), cls: 'tk-typ' });
  // 后面紧跟括号的是调用，优先于“首字母大写即类型”，这样 fmt.Println(…) 显示成函数。
  rules.push({ re: /\b[A-Za-z_]\w*(?=\s*\()/y, cls: 'tk-fn' });
  if (family !== 'lua' && family !== 'python' && family !== 'ruby') rules.push({ re: /\b[A-Z][A-Za-z0-9_]*[a-z][A-Za-z0-9_]*\b/y, cls: 'tk-typ' });
  else if (family === 'python' || family === 'ruby') rules.push({ re: /\b[A-Z][a-z][A-Za-z0-9_]*\b/y, cls: 'tk-typ' });
  return rules;
}

const ALIASES = {
  json: 'json', jsonc: 'json', json5: 'json', jsonl: 'json', webmanifest: 'json',
  sh: 'shell', bash: 'shell', shell: 'shell', zsh: 'shell', fish: 'shell', console: 'shell', 'shell-session': 'shell', terminal: 'shell',
  powershell: 'shell', ps1: 'shell', pwsh: 'shell', bat: 'shell', cmd: 'shell',
  toml: 'toml', yaml: 'yaml', yml: 'yaml',
  xml: 'xml', html: 'xml', htm: 'xml', xhtml: 'xml', svg: 'xml', plist: 'xml', vue: 'xml', pom: 'xml',
  diff: 'diff', patch: 'diff',
  ini: 'ini', properties: 'ini', conf: 'ini', cfg: 'ini', env: 'ini', dotenv: 'ini', editorconfig: 'ini', gitconfig: 'ini',
  markdown: 'markdown', md: 'markdown',
  sql: 'sql', dockerfile: 'docker', docker: 'docker', containerfile: 'docker',
  java: 'java', kotlin: 'kotlin', kt: 'kotlin', kts: 'kotlin', scala: 'scala', sc: 'scala', groovy: 'groovy', gradle: 'groovy',
  go: 'go', golang: 'go', rust: 'rust', rs: 'rust',
  js: 'js', javascript: 'js', mjs: 'js', cjs: 'js', jsx: 'js', node: 'js',
  ts: 'ts', typescript: 'ts', tsx: 'ts', mts: 'ts', cts: 'ts',
  swift: 'swift', c: 'c', h: 'c', cpp: 'c', 'c++': 'c', cc: 'c', cxx: 'c', hpp: 'c', hh: 'c', objc: 'c', m: 'c', mm: 'c',
  cs: 'csharp', csharp: 'csharp', 'c#': 'csharp', php: 'php', dart: 'dart',
  python: 'python', py: 'python', python3: 'python', ruby: 'ruby', rb: 'ruby', lua: 'lua',
};

const FIXED = { json: JSON_RULES, shell: SHELL_RULES, toml: TOML_RULES, yaml: YAML_RULES, xml: XML_RULES, diff: DIFF_RULES, ini: INI_RULES, markdown: MD_RULES, sql: SQL_RULES, docker: DOCKER_RULES };
const cache = new Map();

function rulesFor(lang) {
  const key = ALIASES[String(lang || '').toLowerCase()];
  if (!key) return null;
  if (!cache.has(key)) cache.set(key, FIXED[key] || clike(key));
  return cache.get(key);
}

/**
 * 返回已经转义、带高亮 <span> 的 HTML；不认识的语言只做转义。
 * @param {string} lang 代码块围栏上写的语言，例如 json、bash
 * @param {string} text 代码原文
 */
export function highlight(lang, text) {
  const rules = rulesFor(lang);
  return rules ? tokenize(String(text), rules) : esc(String(text));
}

/** 这个语言是否有高亮规则。 */
export function canHighlight(lang) {
  return rulesFor(lang) !== null;
}
