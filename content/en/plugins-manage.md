---
title: Install and manage plugins
description: Install plugins from the Marketplace, then update, enable, disable or uninstall them.
---

Plugins add languages, build systems, debug adapters, version control and interface features to Lithe. The Plugins page has **Installed** and **Marketplace** tabs, where you install plugins and manage their updates and enabled state.

## Open the Plugins page

Open **Settings** and select **Plugins**. The page opens on **Installed**; switch to **Marketplace** to find new plugins.

## Search for and install a plugin

1. Open **Marketplace**.
2. Use **Search plugins** to search by name or ID.
3. Use **Sort plugins** to choose **Sort by Name** or **Sort by Last Updated**. You can also choose a source with **Plugin repository**.
4. Select a plugin and click **Install**.
5. In the **Download plugin** dialog, click **Download**.

After downloading, Lithe verifies the plugin package’s SHA-256. The **Review plugin** dialog then lists the plugin’s **Permissions** and **Programs**. If you trust the source and accept its declarations, click **Install**. If an approval you gave earlier still covers this package, Lithe skips the review and installs it right away.

When **Installation complete** appears, check the plugin’s state under **Installed**. Enabling or disabling a plugin refreshes its language services and build systems; automatic updates take effect after you restart Lithe. Individual plugin features may still ask for a restart.

> [!WARNING]
> Install plugins only from sources you trust. Confirming installation approves the permissions and programs declared by that package; Lithe asks again if they change.

## Update plugins

Under **Installed**, select a plugin and use **Update to _version_** to update it.

To update every plugin with a new version, click **Update All (_N_)**. Plugins from the same marketplace source with unchanged permissions and programs continue automatically; plugins with changes or installed from disk pause for confirmation.

### Turn on automatic updates

1. Click the **Plugin settings** gear button on the Plugins page.
2. Select **Automatically update previously approved plugins**.

Automatic updates are off by default. When enabled, Lithe checks about 30 seconds after startup and then every 24 hours. It updates only previously approved plugins from the same marketplace source whose permissions and programs have not changed. Plugins installed from disk are never updated automatically.

To turn automatic updates off, choose **Turn off automatic plugin updates** in the same menu. When updates finish, Lithe says that a restart is required.

## Enable, disable and uninstall

1. Open **Installed**.
2. Filter the list with **All**, **Language Services**, **Build**, **Debug**, **Interface**, **Updates**, **Community / Disk** and **Disabled**.
3. Select a plugin, then click **Enable** or **Disable** in its detail header.
4. To remove a plugin, click **Uninstall** and confirm in **Uninstall _plugin_?**.

Uninstalling first stops the plugin’s language servers, backends and other processes, then removes the plugin package and its state. An update keeps a disabled plugin disabled.

Plugin details include **Overview**, **Features**, **Settings**, **Permissions & Programs**, **Versions & Source** and **Update log**. The review dialog before installation shows the same permissions and program declarations.

## Manage plugin repositories and download sources

The gear menu on the Plugins page also provides **Manage Plugin Repositories…**, **Refresh Plugin Repositories** and **Install Plugin from Disk…**. The repository manager lets you add, refresh and remove custom indexes.

The Marketplace and Lithe updates share the **Download source** under **Settings → About → Updates**:

- **Automatic (_source_)** probes GitHub and the CNB mirror and uses the faster available source.
- **GitHub** uses GitHub only.
- **CNB Mirror** prefers the CNB mirror and falls back to GitHub if it fails.

## Install plugins recommended for a project

After you open a project, Lithe looks at which files it contains (names and paths only, never their contents), checks them against the marketplace’s recommendation rules, and shows a **Recommended Plugins** notification for plugins you haven’t installed. Click **View Plugins** to open the Plugins page. Click **Don't Show Again** and the plugins in that notification won’t be recommended again in any project.

## Troubleshooting

### The Marketplace is unavailable

Check your network and the **Download source** under **Settings → About → Updates**, then choose **Refresh Plugin Repositories** from the gear menu. If one repository fails, the other sources still appear.

### Installation finished but the feature is missing

Check that the plugin is enabled under **Installed**. Language servers and build systems may require a restart. Plugin settings pages can be found by searching for the plugin name in **Settings**.

### An update disabled a plugin

Only one plugin can run a language server for a language. When you enable a new language server, Lithe may disable the previous plugin that served the same language.

## Related

- [Plugin safety and trust](/docs/plugins-trust/)
- [Build a plugin](/docs/plugins-dev/)
- [Coming from IntelliJ IDEA](/docs/from-idea/)
