---
title: Plugin safety and trust
description: Manage project trust, safe mode, trusted locations and plugin permission reviews.
---

Lithe separates two security decisions: whether a project may run its own code, and whether a plugin package is safe to install. Project trust controls the first; download verification, permission review and source judgment control the second.

Project code can appear in build scripts, build wrappers, version control configuration and language servers. Plugins can also start their own background processes. Understanding both boundaries helps you avoid running code without checking where it came from.

## Decide whether to trust a project

When you open a folder with no trust record, Lithe asks:

1. Read the explanation in **Trust and Open Project “_project_”?**
2. Choose **Trust Project** when you trust the source and want the full feature set.
3. Choose **Preview in Safe Mode** when you only want to browse the code.
4. Choose **Don’t Open** to leave the project closed.
5. If Lithe offers the parent folder, select **Trust all projects in the “_folder_” folder** to trust projects at any depth inside it.

Lithe stores the decision on this computer, not in the project. It does not ask again the next time you open the same project, and a project you chose to keep in safe mode stays in safe mode.

## Work in safe mode

Safe mode limits features that may run project code:

- Lithe does not load the project model.
- Language servers that may execute project code do not start, and the status bar shows **LSP safe mode**.
- Git and version control providers do not start, so commit, history and change views are unavailable.
- Before running, building, testing or reloading the project, Lithe shows **Trust Project?**. Choose **Stay in Safe Mode** to cancel the action.

The safe-mode notice above the editor explains the limits. Choose **Trust Project…** and confirm to reload the project model, start eligible language servers and restore Git features.

## Add trusted locations

If you open the same set of folders regularly, add them as trusted locations to skip the question for each project.

1. Open **Settings → Tools → Trusted Locations**.
2. Under **Trusted Folders**, click **Add Folder…**.
3. Select a folder in **Choose a Folder to Trust**.
4. Click **Apply** or **OK**.

Projects at any depth inside the folder then open as trusted, except projects you chose to keep in safe mode. Choose **Stop Trusting This Folder**, then click **Apply** or **OK**; opening a project inside it asks again.

A disk or file system root cannot be a trusted location. The list holds at most 256 entries. Changes are drafts until you click **Apply** or **OK**.

The **Remote Workspaces** card lists folders on remote hosts that you trusted or chose to keep in safe mode. These records are kept per connection, only on this computer, and never apply to local projects or other hosts. Choose **Remove This Record**, then click **Apply** or **OK**, and opening that folder asks again; a remote workspace that is already open keeps its trust until you open it again. New records are made when you open a folder on a host and answer the trust question.

## Review plugin permissions

When you install a plugin, Lithe downloads and verifies the package, then opens **Review plugin**. The review lists the **Permissions** and **Programs** the plugin declares. Those declarations are approved only when you confirm installation.

Common permissions include:

| Permission | What it allows |
| --- | --- |
| **Read files and folders in your workspace** | Read workspace contents. |
| **Create, rename, copy and move to the trash files and folders in your workspace** | Change files and folders in the workspace. |
| **Run build tools for your projects** | Execute project builds. |
| **Start a debugger for your programs** | Start a debugger and control debug sessions. |
| **Start the plugin’s background service** | Start the plugin’s own background process. |
| **Open and manage its own terminals** | Create and manage plugin terminals. |
| **Install the command-line tools the plugin needs (asks you before each installation)** | Install command-line tools required by the plugin, asking again for every installation. |

Marketplace packages are checked with SHA-256. If verification fails, download the plugin again; do not bypass the check. Community plugins in the Marketplace are maintained by third parties, so report their problems in the plugin’s own repository. For plugins installed from disk, Lithe has not verified the publisher or source repository, so check where they came from before installing.

When you update a plugin from the same marketplace and the new version declares the same permissions and programs you approved before, Lithe reuses that approval and installs it directly. If the permissions, programs or marketplace change, Lithe shows **Review plugin** again.

> [!WARNING]
> A permission review is not a code audit. Confirming installation only means you accept the plugin’s declared permissions and programs; install only from publishers you trust.

## Allow native code to run

Plugin backends run in their own processes. A plugin with **Native UI** also loads a shared library. Lithe verifies the library and its packaged dependencies and checks native code consent separately at load time.

> [!WARNING]
> Native code has the same privileges as Lithe, including access to read and modify files. A [separate process](/docs/plugins-manage/) isolates crashes while retaining that file access.

When **Allow native code to run?** appears, check the plugin and its source before choosing a scope.

| Option | Scope |
|---|---|
| **Run once** | Only this instance. |
| **Trust this session** | This view until you quit Lithe. |
| **Always allow** | All native views in this exact package, including after a restart. An update or a code change prompts you again. |

To undo **Always allow**, select the plugin in **Settings → Plugins → Installed**. Open **Permissions & Programs → Native code** and click **Revoke**. Lithe asks again the next time the plugin shows a native view.

Verified preinstalled modules get native access on first installation. They keep it across restarts, disabling, and verified updates. Removing a module revokes that access, so restoring the bundled copy requires fresh consent.

## Troubleshooting

### Many features are unavailable after opening a project

The project may be in safe mode. Check the notice above the editor and **LSP safe mode** in the status bar, then choose **Trust Project…** to enable the full feature set.

### Lithe asks again after I trusted the project

Check that the project path has not changed and that you opened the same local folder. Trusted locations and project trust are recorded by local path; remote workspace records are separate from local projects.

### Integrity verification rejected a plugin

The downloaded package does not match the index record. Download it again. If it still fails, check your proxy and download source rather than using the unverified package.

## Related

- [Install and manage plugins](/docs/plugins-manage/)
- [Build a plugin](/docs/plugins-dev/)
- [FAQ](/docs/faq/)
