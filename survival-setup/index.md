---
title: Survival V2
description: A complete survival server with 26 Tulpar plugins - install, licence key, first start.
---

# Survival V2

![Tulpar Survival V2](/market/survival-setup/banner.png)

A survival server that is already put together: 26 Tulpar plugins with their settings, a spawn world, ranks, crates, kits
and weekly events.

## Requirements

- Paper 26.3 and Java 25 (the installer downloads Paper)
- 6 GB of memory or more
- A second open TCP port (8163) for the resource pack, or another way to host it: see [make it yours](./customize#resource-pack)
- Your licence key: open a ticket on [Discord](https://discord.gg/rxWA7MdnbV) with your BuiltByBit username.

## Installation

1. Unzip the download. Run `install.ps1` (Windows) or `bash install.sh` (Linux). It downloads Paper and the free
   third-party plugins from their publishers into `server/` and checks every file.
2. Write your key into `server/plugins/TulparBootstrap/license.yml`:
   ```yaml
   key: 'TULP-...'
   ```
3. Start with `start.bat` or `start.sh`, accept the Minecraft EULA in `eula.txt`, start again.
4. The ranks and permissions are already set up. Make yourself admin in the console:
   ```
   lp user <your name> parent set manager
   op <your name>
   ```
5. Restart and type `/menu` in game.

Next: [make it yours](./customize). Something not working? See the [FAQ](./faq).
