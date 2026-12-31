---
title: Publish to the Marketplace
description: Package a plugin, publish a Release, and make it installable and updatable from the Lithe Marketplace.
---

Develop and publish the plugin in its own repository. The Marketplace stores only the index, version information and the SHA-256 of each package. When a user installs the plugin, Lithe downloads the Release asset named by the index; plugin code is not copied into the Marketplace repository.

## Before you start

Make sure the package meets these requirements:

- The `id` in `plugin.json` uses your own reverse-domain name. Do not use `dev.lithe` or `dev.lithe.*`.
- `vendor.signatureRequirement` is `"none"`.
- Both `schemaVersion` and `pluginAPIVersion` are `0`.
- `requires` lists exactly the capabilities the package uses. It cannot be empty, and it cannot contain extra or missing capabilities.
- `version` is `MAJOR.MINOR.PATCH` and increases with every release.
- Ship one `.zip` per platform. The package contains exactly one `plugin.json`, and its `id` matches the plugin ID.

## Publish the first version

1. Set the version in `plugin.json` and build a package for each platform. Every platform package for one version must use the same `version`, `pluginAPIVersion` and `requires`.
2. End each asset name with the platform, such as `-darwin-arm64.zip`, `-windows-x64.zip` or `-linux-x64.zip`. When one package serves both arm64 and x64 for a system, use `-darwin.zip`, `-windows.zip` or `-linux.zip`.
3. Publish a formal Release in the plugin repository, not a draft or pre-release, and upload each platform `.zip` as an asset.
4. Name the Release tag `<prefix>MAJOR.MINOR.PATCH`, with the same version as `plugin.json`. The prefix can be empty or `v`, but it can’t end with a digit or `.`; use the same prefix for every version of the plugin.

The index accepts only download URLs of the form `https://github.com/<repo>/releases/download/<tag>/<asset>.zip`. It cannot point to another repository, a source archive or another website.

## Choose a listing method

For an early listing, add the `lithe-idea` topic to a public, unarchived GitHub repository with a description and a recognized license. Use a non-fork repository and a plugin ID of `io.github.<lowercase-owner>.<name>`. An hourly job collects qualifying stable releases. The Marketplace labels these plugins **Unreviewed**, and users update them manually.

For project recommendations and automatic updates, use the main index process below. Once accepted, the plugin moves from the unreviewed list to the main index. See the [Store publishing guide](https://github.com/Lithe-IDEA/Lithe-store/blob/main/docs/publishing.md) for eligibility details.

## Join the main index

Public repositories named `lithe-plugin-*` under the Lithe-IDEA organization are listed automatically after their first formal Release. When release tracking finds a repository with no entry and a formal Release that contains plugin packages, it opens a listing PR. The Store Bot merges it when available; otherwise a maintainer merges it.

For any other repository, submit the listing:

1. Fork [Lithe Store](https://github.com/Lithe-IDEA/Lithe-store).
2. Insert an entry into `plugins` in `lithe-plugin-index.json`, sorted by `id`, with the version, `requires`, download URL for each platform and SHA-256.
3. Run the local checks:

   ```sh
   node scripts/validate-index.mjs --write-format
   node scripts/validate-index.mjs --verify-archives
   ```

4. Open a pull request and fill in the template. CI downloads new or changed packages and verifies the SHA-256, the ID, version and capabilities in `plugin.json`, and the signature declaration.
5. If you prefer not to open the pull request yourself, open a plugin submission issue and ask a maintainer to submit it for you.

Keep one plugin per pull request. Do not change the `downloadURL` or `sha256` of a published version, and do not delete old versions.

## Publish several plugins from one repository

One repository can publish several plugins, each with its own tag prefix. For example, `codex-v0.0.1` and `claude-code-v0.0.1` can live in the same repository.

- Prefixes must be unique within the repository, or index validation fails.
- If the repository belongs to the Lithe-IDEA organization and is named `lithe-plugin-*`, the first plugin follows the automatic listing rules. Otherwise, the first plugin also needs a first-listing pull request as described for other repositories. The second and later plugins always need one.
- After listing, release tracking claims only Releases with that plugin’s prefix and ignores the other plugins’ Releases.

## Add an icon and localized descriptions

Set the index entry’s `icon` field to a raw SVG or PNG in the plugin repository, pinned to a commit. When it is empty, the README plugin overview uses the default icon.

`localizedDescriptions` can provide descriptions per language; the default description is shown when a translation is missing. `homepage`, `tags` and `license` also come from the index entry.

## Publish a new version

After the first listing, new versions do not need another listing pull request:

1. Increase `version` in `plugin.json`, rebuild the packages and publish a new formal Release.
2. Release tracking scans listed plugins every 6 hours, writes the new version into the index and opens a pull request.
3. For organization plugins, the Store Bot tries to merge the pull request; for other plugins, a maintainer reviews and merges it.
4. Once merged, users see the update after refreshing the Marketplace.

Tracking handles only formal Releases; draft and pre-release versions are still skipped. A pre-release needs a manually submitted index entry and the same validation.

> [!WARNING]
> Do not replace or delete Release assets after publishing. The index pins their SHA-256, so replacing an asset makes installation fail. Publish a new patch version to fix a problem.

## Related

- [Build a plugin](/docs/plugins-dev/)
- [Install and manage plugins](/docs/plugins-manage/)
- [Plugin safety and trust](/docs/plugins-trust/)
