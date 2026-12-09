---
title: Install
description: Install Lithe on macOS, Windows and Linux, and keep it up to date.
---

Lithe runs on macOS 13 or later, Windows x64, and Linux on x64 and arm64. The table below lists every package in the current stable release; it is read from GitHub Releases each time this site is built.

@@LITHE_BLOCK_downloads@@

## macOS

Homebrew is the easiest way to install and upgrade:

@@LITHE_BLOCK_install-homebrew@@

To upgrade:

```sh
brew upgrade --cask lithe
```

You can also download the `.dmg` from the table above: pick `arm64` for Apple Silicon (M-series chips) and `amd64` for Intel. Open it and drag `Lithe Desktop.app` into Applications.

If macOS says it can’t verify the developer the first time you open Lithe, see [macOS says it can’t verify the developer](/docs/macos-gatekeeper/).

> If you added the tap from `https://github.com/Lithe-IDEA/Lithe-IDEA.git` before, that tap stopped at 0.6.1. Point it at the new repository, then upgrade:
>
> ```sh
> brew tap --custom-remote lithe-idea/lithe https://github.com/1lck/Lithe-IDEA.git
> brew upgrade --cask lithe
> ```
>
> Upgrading from 0.6.x replaces the old `Lithe.app` with `Lithe Desktop.app` automatically.

## Windows

Download the Windows x64 installer (`.exe`) from the table above, run it and follow the prompts.

There is no dedicated build for Windows on Arm yet. Download the same x64 installer; Windows runs it under its built-in emulation.

## Linux

Install for your user with one command, no `sudo` needed:

@@LITHE_BLOCK_install-linux@@

It downloads the release from the update feed, checks its SHA-256, puts the `lithe` command in `~/.local/bin` and adds Lithe to your application menu. To uninstall:

@@LITHE_BLOCK_install-linux-uninstall@@

Other options:

- The `.deb` and `.rpm` packages are owned by your package manager and **don’t update themselves**. Download the new package to upgrade.
- To install by hand, unpack the `.tar.gz` and run `./install.sh` in the unpacked folder.

## Updates

Except for the `.deb` and `.rpm` packages, an installed Lithe checks for updates on its own. When an incremental patch applies, only the changed parts are downloaded; otherwise it falls back to the full package.

Two options live in **Settings → Updates**:

- **Update channel**: *Stable* gets released versions only. *AutoBuild* is built from every merge to main: newer, but it may break.
- **Download source**: *Automatic* tries GitHub and the CNB mirror at the same time, uses the faster one and falls back to the other on failure. The plugin Marketplace downloads through the same source.

See the [release notes](/releases/) for what changed in each version.

## Building from source

To build Lithe yourself, see “Develop Lithe” in the [main repository’s README](https://github.com/1lck/Lithe-IDEA#develop-lithe).
