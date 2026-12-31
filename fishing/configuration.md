---
title: Configuration
description: The files of Tulpar Fishing and their most important keys.
---

# Configuration

All files are in `plugins/TulparFishing/`. Run `/fishing admin reload` after an edit.

| File | What it controls |
|---|---|
| `config.yml` | Bite wait, write intervals, the length announcement, the hint time |
| `fish.yml` | Every fish: rarity, weight, length range, game, water or lava, biome, time, weather |
| `rarities.yml` | Rarity names, colours, weights, the luck bonus and announcements |
| `games.yml` | Catch-game profiles (`profiles`), their visuals and `bedrockVisual` |
| `rod.yml` | Rod levels: `levels` with cost, bite speed, luck, ease, zone and double-catch chance |
| `catalog.yml` | `rewards`: what a number of different fish brings, given once each; `species: 0` means every fish |
| `loot.yml` | `drops`: rare items that can come up with a catch |
| `tournaments.yml` | Slots, zone, minimum players, progress interval, bossbar, worlds, prizes |
| `messages.yml` | Every player text |
| `commands.yml` | Command names, switches, aliases and permissions |
| `notifications.yml` | Discord and staff events: tournament start and end, admin changes |
| `database.yml` | Database (the platform's settings apply) |
| `menus/` | Menus: `fishing`, `fishing_rod`, `fishing_tournament`, `fishing_catalog`, `fishing_catalog_rewards`, `fishing_tutorial` |

## Important keys in config.yml

| Key | Default | Range | Meaning |
|---|---|---|---|
| `biteMinSeconds` | 8 | 1-120 | Shortest bite wait at the base rod |
| `biteMaxSeconds` | 28 | 1-300 | Longest bite wait; must not be below the minimum |
| `flushMinutes` | 10 | 1-60 | Minutes between database writes of the catalog and history |
| `scoreFlushSeconds` | 30 | 5-300 | Seconds between saves of a running tournament's scores |
| `announceLengthFrom` | 0 | 0-100000 | Length in cm that is announced; 0 means never |
| `hintSeconds` | 10 | 1-60 | How long the controls stay in the action bar |

## Important keys in rod.yml

Each level has `cost`, `biteSpeed` (percent), `luck`, `ease`, `zone` (percent wider goals) and `doubleChance` (percent).
The first level is the plain rod and is free. The defaults are five upgrades costing 5,000 up to 250,000.

## Important keys in tournaments.yml

| Key | Meaning |
|---|---|
| `zone` | Time zone of every slot's time, for example `Europe/Istanbul`; empty uses the server's |
| `minPlayers` | Players online and not AFK needed to start a slot; default 3 |
| `progressEvery` | How often standings are announced while it runs; `0s` means start and end only |
| `bossbar` | Shows the countdown bar to everyone online |
| `worlds` | Worlds where a catch counts; empty means every world |
| `slots` | The scheduled tournaments (`id`, `name`, `days`, `time`, `duration`, `types`, `fish`, `prizes`) |

Prizes are lists of rewards with `type: item`, `money` or `command`. A `command` reward runs from the console; `{player}` is the winner.
