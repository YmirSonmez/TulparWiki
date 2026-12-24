---
title: Installation
description: Install TulparBootstrap on a Paper 26.3 – 26.4 server and check that it runs.
order: 2
---

# Installation

## Requirements

- Paper 26.3 – 26.4 with Java 25
- A server that is not Folia

On Paper 26.4 the `bukkit.yml` and `spigot.yml` settings were merged into Paper's own config, and `/spigot reload` is gone. Edit Paper's own config instead of those files.

## Steps

1. Put every jar from your Tulpar download into `plugins/`. `TulparBootstrap` is included in every product download, so
   there is no separate download.
2. If you own several Tulpar plugins, add their jars too. Keep one copy of each jar, the newest one.
3. Start the server once. The platform creates its files under `plugins/TulparBootstrap/`.
4. If an old `TulparCorePlugin` or `TulparNetwork` jar is still in `plugins/`, stop the server, delete it and start again.
   The platform logs a severe line while both are present.
5. Open `plugins/TulparBootstrap/modules/core/config.yml` and fill in the `brand` block.
6. Restart the server.

## Check it runs

- `/tulparcore` shows the platform's status and the version of each plugin built on it.
- The startup log prints one line when the platform is ready.
- A plugin built for another TulparCore version stops with one readable error line. Install the same version of every Tulpar jar.
