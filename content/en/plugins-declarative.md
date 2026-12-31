---
title: Declarative plugins
description: Which features a plugin provides with plugin.json alone, how Lithe carries out those declarations, and when you actually need a backend.
---

Most of what a Lithe plugin does is declarative. In `plugin.json` the plugin describes, as data, what something is, where to find it and how to run it. Lithe validates the declarations, finds the programs, starts the processes, draws the interface and cleans up afterwards. These declarations need no `activate()` or `deactivate()` callbacks. Lithe never special-cases a plugin or tool by name: the official Java and Go plugins follow exactly the same rules as yours.

This has a few direct benefits:

- There is no backend process to maintain. A plugin package can be just `plugin.json` and a few resource files.
- Before installation, **Review plugin** lists the programs and permissions the manifest declares.
- The manifest is checked against the same rules at installation. A wrong field means the plugin doesn’t install, instead of failing halfway through a task.

## What you can declare

| Feature | Manifest field | What you write | What Lithe does |
| --- | --- | --- | --- |
| Languages and syntax highlighting | `languages` | Extensions, file names, a TextMate grammar, comment markers and brackets | Checks the grammar and registers the language with the editor; if the grammar is broken, those files open as plain text |
| Language servers | `languageServers` | Which program to start, its arguments, initialization options and workspace configuration | Finds the program, starts it, keeps the LSP session going, and stops the process when the plugin is disabled |
| Console links | `outputLinkMatchers` | A regular expression capturing `path`, and optionally `line` and `column` | Turns matching text in the build, run and test consoles into clickable links |
| Build systems | `buildSystems` | The files that identify a project, executables, build options, where the project model comes from, tasks, run entries, tests, diagnostics and dependencies | Detects projects, assembles every command, parses the output, and opens a build tool window for it |
| Run configuration types | `runConfigurationTypes` | The fields of the configuration editor and the command line they produce | Draws the editor in **Run/Debug Configurations**, and checks and saves the values entered |
| Tools and toolchains | `toolDefinitions` | Executable names, the shape of install directories, environment variables, and the arguments and pattern that read the version | Scans the machine for installations, reads their versions, and lets the user pick one in Settings |
| Installing missing commands | `commandInstallers` | Which tool installs a missing command, and with what arguments | Reports the missing command, and installs it once the user confirms the command line, network use and install location |
| Debug adapters | `debugAdapters` | How to start and connect to the adapter, default arguments, and which arguments receive the target’s path and working directory | Starts the adapter and provides the whole debugging interface: breakpoints, variables, the debug console and more |
| New projects | `projectGenerators` | Form fields, template files in the package, and commands to run or archives to download | Shows the form and generates the project in a temporary directory; on failure or cancellation it deletes all of it |
| Settings | `settings` | Type, default, global or per project, when a change takes effect, and which settings page it appears on | Draws the controls, stores values at the global and project levels, and fills the merged values into launch arguments or configuration |

A plugin can declare several of these at once. `requires` must list exactly the capabilities and versions it uses; listing too many or too few gets the manifest rejected.

## A plugin made only of declarations

The [LLDB debugging plugin](https://github.com/Lithe-IDEA/lithe-plugin-lldb) lets you debug C, C++, Rust and Swift programs with LLDB, and has no backend code at all. Here’s an excerpt of its `plugin.json`, leaving out the language list, the debug console’s command hints and the tool definition:

```json
{
  "requires": {
    "commandInstallers": 0,
    "debugAdapters": 0,
    "languages": 0,
    "settings": 0,
    "toolDefinitions": 0
  },
  "permissions": ["commands.install", "debug.launch"],
  "activationEvents": ["onDebug:lldb"],
  "debugAdapters": [
    {
      "id": "lldb",
      "displayName": "LLDB",
      "requests": ["launch"],
      "selectors": [
        { "targetKinds": ["file"], "languageIDs": ["clangd", "rust", "swift"] }
      ],
      "launch": {
        "process": {
          "launch": { "kind": "systemCommand", "commands": ["lldb-dap"] }
        },
        "transport": "stdio"
      },
      "configurations": {
        "launch": {
          "targetBindings": {
            "program": "target.executable",
            "cwd": "target.workingDirectory"
          },
          "executable": {
            "setting": "program",
            "candidates": [
              "${fileDirectory}/${fileBasenameNoExtension}",
              "${workspaceFolder}/${fileBasenameNoExtension}",
              "${workspaceFolder}/build/${fileBasenameNoExtension}"
            ]
          }
        }
      }
    }
  ],
  "settings": [
    {
      "id": "program",
      "type": "file",
      "title": "Program",
      "default": "",
      "scope": "project",
      "effect": "nextRun"
    }
  ],
  "commandInstallers": [
    {
      "id": "lldb-dap",
      "commands": ["lldb-dap"],
      "tool": "io.github.lithe-idea.lldb-debug:homebrew",
      "arguments": ["install", "lldb"],
      "mayUseNetwork": true
    }
  ]
}
```

Here’s what each part does:

- `debugAdapters` uses the system’s `lldb-dap` as the debug adapter and talks to it over standard input and output. `selectors` says which languages’ files it handles.
- When the debug target is a source file, Lithe first uses the program the user chose in the `program` setting. If the user chose nothing, it tries the `candidates` in order, looking for an executable named after the source file. If the chosen file can’t run, that’s an error; Lithe doesn’t fall back to the candidates. The path it finds is shown in that setting.
- `settings` declares `program` as a file setting. It can be set per project and takes effect on the next debug session. It names no page, so it appears on the plugin’s own settings page.
- When `lldb-dap` isn’t on the machine, `commandInstallers` tells Lithe it can be installed with Homebrew, and it runs only after the user confirms. Where to look for Homebrew is described by the same plugin’s `toolDefinitions`: `brew` on PATH, plus `bin/brew` under `/opt/homebrew` and `/usr/local`.

## One implementation per feature

Some features can be written either as a declaration or answered by the plugin’s own process. Take a build system’s project model: the `source` of `model` has three values:

| `source` | Where the project model comes from |
| --- | --- |
| `static` | A TOML file in the project, such as `Cargo.toml`, read during detection without starting any process |
| `command` | A command whose output Lithe parses |
| `provider` | The plugin’s own build provider process |

Each feature picks exactly one, and Lithe runs only that one. If the declared way fails, Lithe doesn’t quietly switch to the plugin process, nor the other way round: the two may not give the same answer, and a silent fallback would only hide the real error.

One plugin can choose differently for different features. The [Gradle plugin](https://github.com/Lithe-IDEA/lithe-plugin-gradle) reads the project model and dependencies with commands and builds its task and test commands from templates; only running Java entry points goes to its own provider process.

## How declared commands run

- Arguments are written as separate command-line arguments and never go through a shell, so there’s no quoting or escaping to get right, and nothing gets spliced into an unexpected command.
- Write paths with variables, not machine paths. `${pluginDir}` is the plugin’s install directory and is read-only once installed; write caches, indexes and state to `${stateDir}` and `${workspaceStateDir}`, which Lithe allocates.
- Settings are filled into arguments or configuration with `${setting:<id>}`. A setting’s value can only be a number, a boolean, one of the declared options, or text or a path that doesn’t start with `-`, so nothing a user enters can turn into an extra command-line option.
- Commands that run project code say so with `executesProjectCode`. In a project that isn’t trusted, Lithe doesn’t run tasks, tests or run configurations, nor model commands or language servers declared to run project code. Write `executesProjectCode: false` only for a command that truly runs none of the project’s code. For project trust, see [Plugin safety and trust](/docs/plugins-trust/).

## The interface is a description too

In a declarative view, Lithe draws the interface for the plugin. The simplest tool window shows a block of plain text, and a declaration is all it needs. For interaction such as buttons and tables, a backend function returns a description of the interface: controls such as rows, sections, inputs, buttons, tables and trees, plus vector shapes on a canvas. Lithe draws it with its own native controls and the current theme.

The same description can go in a tool window or in a settings region on a settings page, though a settings region can’t hold a tree. The Settings window never embeds web pages; a plugin’s own web pages can only live in tool windows. A settings region with only search keywords needs no backend, and lets settings search find the plugin’s settings.

To draw your own controls in a tool window, choose `nativeView` or `processView`. See [Native View and process views](/docs/plugins-native-view/) for examples.

## When you need a backend

Declarations cover the common cases with a fixed shape. Add a plugin process when you hit one of these:

| When | Use |
| --- | --- |
| A language server’s command line can only be decided when it starts | Let the backend decide: set `launch.kind` to `backend` |
| A tool is installed somewhere without a fixed directory shape, such as the registry or a version manager’s database | A toolchain provider, `toolchainProviders` |
| No command can print the build model directly | A build provider: set the `source` of `model` to `provider` |
| Console text has to be converted before it points to a file | The link matcher’s `resolve` function |
| Settings regions or interactive tool windows described dynamically by a backend | Plugin functions |
| Supporting a version control system | A version control provider, `vcsProviders` |

The way install directories are described is fixed: a root can only be the user’s home directory, an environment variable or an absolute path, and the only wildcard is a `*` within a single directory name. Installations of any other shape are answered by a toolchain provider.

For which SDK to use for a backend and how to test-install it, see [Build a plugin](/docs/plugins-dev/).

## New fields and older versions

- The Marketplace doesn’t offer plugins that need a capability the current Lithe doesn’t support. The desktop app supports `executionProviders` for running and testing and `keymapImportProviders` for importing keymaps.
- Some fields were added within an existing capability version, and older Lithe versions reject manifests that use them. Before publishing, install the plugin from disk once on the current Lithe release.

## Detailed reference

The full rules, limits and error codes for every field are in the plugin development reference:

- [Languages, language servers and console links](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/reference/domains/languages.md)
- [Build systems](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/reference/domains/build-systems.md)
- [Toolchains](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/reference/domains/toolchains.md)
- [Debug adapters](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/reference/domains/debug-adapters.md)
- [Project generators](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/reference/domains/project-generators.md)
- [Plugin settings](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/reference/domains/settings.md)
- [Interface](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/reference/domains/ui.md)

## Related

- [Build a plugin](/docs/plugins-dev/)
- [Plugin API](/docs/plugin-api/)
- [Plugin safety and trust](/docs/plugins-trust/)
