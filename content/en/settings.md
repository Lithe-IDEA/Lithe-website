---
title: Settings
description: Open Settings, find the right page, search it, and understand where changes are written.
---

The Settings window manages appearance, language, network, version control, build tools, plugins, and AI. Tool pages read the tool’s own configuration source and keep edits as a draft until you save or apply them; Lithe’s own interface preferences take effect as described on their page.

For Java projects, see how to [change the JDK](/docs/java-jdk/), [configure Maven](/docs/java-maven/) or [set Gradle User Home](/docs/java-gradle/).

## Open Settings

Use any of these:

1. Press <kbd>⌘,</kbd> (<kbd>Ctrl+,</kbd> on Windows/Linux).
2. Click the gear button in the title bar and choose **Settings…**.
3. On Windows/Linux, click **Menu** in the title bar, open **Application**, and choose **Settings…**.
4. On the welcome screen, click the gear button. In the workbench, you can also press <kbd>⌘⇧A</kbd> (<kbd>Ctrl+Shift+A</kbd> on Windows/Linux), open **Find Action**, and search for **Settings…**.

Settings opens on **General**. Groups and pages are on the left, and the current page’s options are on the right.

## Browse the sidebar

| Group | Pages |
|---|---|
| **Appearance & Behavior** | **General**, **Network**, **Directory Marks & Colors**, **Process Termination Policy** |
| **Editor** | **File Type Mappings**, **Fonts** |
| — | **Keymap**, **Plugins** |
| **Version Control** | **Git** |
| **Build, Execution, Deployment** | **Toolchains**, **Debuggers**, and plugin-provided build system and compiler pages |
| **Languages & Frameworks** | Pages that plugins provide for languages and frameworks |
| **Tools** | **Terminal**, **Search**, **Console**, **Trusted Locations**, **Remote Workspace** |
| **AI** | **Generation**, **IDE Connection** |
| — | **About** |

**Version Control**, **Build, Execution, Deployment**, and **Languages & Frameworks** also open directory pages that list the pages in the group. Every page under **Languages & Frameworks** comes from an installed plugin.
Open **Plugins → Installed → Lithe Agent Manager → Settings** for [session and CLI preferences](/docs/agent-manager/). To sign in to GitHub, use the account menu in the [GitHub tool window](/docs/github/).

## Search settings

1. Click **Search settings** at the top of the sidebar.
2. Type part of a page name, such as “fonts”, “Git”, or “network”.
3. The sidebar keeps matching pages and expands the groups that contain them.

With no match, the window says **No matching settings**. Clear the search field to show the full sidebar again.

## Where settings are written

Tool settings pages read the configuration a tool actually uses instead of keeping a second copy that only Lithe reads. The page shows current values. Inherited values are shown too, but become overrides only after you change them explicitly.

Edits on tool pages become a draft first. Only **Save** or **Apply** on the page writes to the target configuration source; cancelling, changing pages, or closing the window writes nothing. Before saving, Lithe checks whether another program changed the file. On a conflict it keeps your draft and asks you to reload.

After a successful save, Lithe reads the configuration again and shows the effective values. Configuration in release bundles and installation folders stays read-only; when a change is needed, Lithe asks you to choose a writable override layer instead of elevating privileges. Passwords and tokens are not echoed in clear text; on the Network page, an existing proxy password appears as **Saved — leave empty to keep**.

> [!NOTE]
> Settings pages are being moved to this “read the real source, write back after confirmation” model page by page. See the [feature matrix](/docs/matrix/) for the state of a particular page.

## Set up a network proxy

1. Open **Settings → Network**.
2. Under **Connection**, choose **Use system proxy settings**, **No proxy**, or **Manual proxy configuration**.
3. For a manual proxy, fill in **Protocol**, **Host**, **Port**, **Username**, and **Password**.
4. Add exceptions under **No proxy for**; the text below the field explains the formats.
5. Click **Apply**, then **Test connection**.

Success shows **Connection succeeded in _N_ ms.**; failure shows **The connection check failed.** Click **Revert** to discard changes you haven’t applied.

These settings affect only Lithe’s own requests, such as the Marketplace, downloads, AI providers, and registries. Terminals and running processes keep their own environment. The password is stored in the system credential store and is not shown on the page.

## Change the interface language

1. Open **Settings → General**.
2. Choose a language in **Language**.

**Language** controls **The language of menus, buttons and messages** and applies as soon as you choose it. The Settings window switches too.

## Open plugin-provided settings

Plugins can add pages under **Languages & Frameworks** or **Build, Execution, Deployment**, and can provide a settings page in their details.

1. Open **Settings → Plugins**.
2. Select an installed plugin.
3. Switch to the **Settings** tab.
4. Under **Settings scope**, choose **Global** or **Project**. Project settings affect only the current project, and values set there override global values.
5. Click **Save** after editing.

To discard a draft and reread the stored values, click **Discard draft and reload** or **Reload**. Some changes report **Saved changes need a language server restart to take effect.**

## Check the version and updates

**About** is the last item in the sidebar and shows the version, platform, build, and runtime. The **Updates** card sets the **Update channel** (**Stable** or **AutoBuild**), turns **Check for updates automatically** on or off, and offers **Check Now**.

## Related

- [Keyboard shortcuts](/docs/keymap/)
- [Install](/docs/install/)
- [Install and manage plugins](/docs/plugins-manage/)
- [Feature matrix](/docs/matrix/)
