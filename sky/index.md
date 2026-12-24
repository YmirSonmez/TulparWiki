---
title: Tulpar Sky
description: Island fly, island ads, island reveal, block worth and lava for skyblock servers.
---

# Tulpar Sky

Tulpar Sky adds island tools to a skyblock server. A timed island fly, island warp ads that players rent or bid on,
a construction show when an island is created, a sortable block worth guide, and lava from obsidian. Each of these is a
module with its own config, and any module can be switched off.

## Requirements

- Paper 26.3 – 26.4, Java 25 (Folia is declared in `plugin.yml`)
- TulparBootstrap (required, free)
- SuperiorSkyblock2 (soft dependency): needed by fly (by default), lava, reveal, worth and ad warps
- A database (SQLite, MySQL or MariaDB through TulparBootstrap): needed by fly and ads
- Optional: Vault (ad payments), PlaceholderAPI

## Installation

1. Put TulparBootstrap and TulparSky in `plugins/`.
2. Start the server once. Config files appear in `plugins/TulparSky/`.
3. Install SuperiorSkyblock2 and restart.
4. Open `plugins/TulparSky/config.yml` and switch off any module you do not want.

## First 5 minutes

1. Stand on your island and type `/fly info`. You see your fly time.
2. Give yourself time as an admin: `/fly time add <your name> 1h`.
3. Type `/fly`, then turn on auto-fly with `/fly toggle` if you want a double jump to start flying.
4. Type `/worth` to see the block values from your SuperiorSkyblock2 config.
5. Type `/ads` to see the ad packages. A player must have a public warp to buy an ad.

## Modules

| Module | Needs SuperiorSkyblock2 | Needs database |
|---|---|---|
| Fly | yes, unless `requireIsland: false` | yes |
| Ad | yes (for warps) | yes |
| Reveal | yes | no |
| Worth | yes | no |
| Lava | yes, unless `requireOwnIsland: false` | no |
