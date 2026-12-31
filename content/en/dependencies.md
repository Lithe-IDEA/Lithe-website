---
title: Lithe Dependencies
description: Find the manifest that declares a package and compare its version range with the locked and latest versions.
---

When a project has several manifests, use the bundled Lithe Dependencies module to find where a package comes from. Language plugins read the manifests and lockfiles. The panel groups their results by provider, manifest, and ecosystem.

## Find a dependency

1. Open your project and choose **Lithe Dependencies** from the bottom tool window bar or the command palette.
2. Type the package name in **Search dependencies**.
3. Select the entry under the relevant manifest and compare **Declared version** with **Locked version**.

For example, `~5.8.2` in a manifest describes an allowed range. A lockfile entry of `5.8.3` tells you which version the lockfile selected. The locked version appears when the plugin supplies it.

## Check one package for updates

1. Select the dependency and click **Check for updates**.
2. Check the name of the plugin that may use the network.
3. Click **Confirm query**.

Compare **Latest version** with the version you have. The provider may also supply release notes, a changelog, and links to security advisories. Reading the inventory is local. A confirmed lookup may use the network. To apply an update to your manifest and lockfile, use your project’s package manager.

## Troubleshoot missing entries and checks

- **No dependency provider connected** means no compatible plugin is supplying the inventory. Check **Settings → Plugins → Installed** for an enabled language plugin that supports dependency listings.
- If you can see versions but can’t check for updates, the provider may only support inventory or may restrict lookups for private dependencies.
- If the window is missing, enable the module or [restore the bundled version](/docs/plugins-manage/).

## Related

- [Install and manage plugins](/docs/plugins-manage/)
- [Packages, classes and dependencies](/docs/java-project/)
- [Native View and process views](/docs/plugins-native-view/)
