---
title: Tulpar Duels
description: Crash-safe 1v1 to 3v3 duels with generated arenas, ranked ELO queues, bets, parties and statistics for Paper 26.3 – 26.4 and Folia.
---

# Tulpar Duels

![Tulpar Duels](/market/duels/banner.png)

Tulpar Duels is a complete duels plugin. Players challenge each other, join a ranked ELO queue, or form parties and
fight 2v2 and 3v3. Arenas are generated from 14 themes, so there is no schematic to build and no world to prepare.
Every fight is backed by a state journal on disk: the player's full state is written **before** the fight starts and
can be restored after a crash. See [recovery](./recovery) for how unsaved loot is handled.

Every message, menu, dialog, mode, kit and arena theme is a file. Players never have to type a command: `/duel`
opens the main menu.

## Features

**Fights**

- 1v1 duels, party splits (2v2 and 3v3 in the included modes; larger teams when a mode allows them) and party free-for-all
- Best of 1, 3 or 5 rounds
- 13 included modes: archer, boxing, builduhc, classic, combo, legacy18, mace, nodebuff, ownitems, pot, spleef, strength, sumo
- Win conditions: last standing, first to N hits, sumo push-out, spleef fall, time limit with the health or hits decide
- Legacy (1.8) knockback profile with tunable values
- Per-mode rules: ender pearl and golden apple cooldowns, potions, totems, health, hunger, regeneration, fall damage,
  building and breaking, block blacklist, time of day, weather, world border

**Arenas**

- Generated from 14 themes: terrain, palette, structures, ponds, towers; mirror-symmetric where the theme says so
- A warm pool of ready arenas; only the blocks that changed are restored after a match, within a per-tick budget
- Capture your own WorldEdit builds as arena templates
- TPS aware: work slows down below a threshold and staff are told

**Safety**

- Crash-safe player state journal (inventory, armour, offhand, XP, health, hunger, effects, game mode, location)
- Automatic restore on the next join, behind a join guard
- Corrupt files are moved to quarantine, never deleted; `.prev` backups are tried first
- Bets are held in escrow: a crash refunds both sides
- Kit items are tagged per match and cannot leave the arena

**Players**

- Ranked queue by ELO, with per-mode statistics, match history and leaderboards
- Money and item bets with a trade window
- Spectate any live match
- Per-player settings, an invite toggle and custom kit layouts
- A claim box for items that could not be delivered

**Staff**

- Staff menu, kit editor menu and a live match list (end or void a match)
- Journal tools: list, inspect, restore, export as a shulker box, quarantine
- Ambiguous bet resolution, statistics correction and a performance report
- Staff and Discord notifications (low TPS, corrupt journal, lost loot, ambiguous bet)

## Requirements

- Paper 26.3 – 26.4 (Folia is supported)
- Java 25
- TulparBootstrap (required; included in the download)
- TulparArena (required; it is in the same download)
- Optional: Vault + any economy plugin (money bets), PlaceholderAPI (`%tulparduels_...%`), FastAsyncWorldEdit (off-thread arena builds),
  TulparHud (match sidebar and tab)

## Installation

1. Download Tulpar Duels and put every jar from the download into `plugins/` (TulparBootstrap and TulparArena are included).
2. Start the server once.
3. Type `/duel` in game to open the main menu.
4. Optional: install Vault and any economy plugin for money bets, or FastAsyncWorldEdit for off-thread arena builds.

## First 5 minutes

1. Type `/duel` and open the menu. Click a mode card with a left click for a friendly search, or a right click for a
   ranked search.
2. Open a second account, type `/duel challenge <player>`, and accept with `/duel accept`. The default mode is
   `classic`.
3. Try a single arena from the console or as an admin: `/duel admin arena test sumo_ring`. It drops you into the arena;
   leave it with `/duel admin arena stop`.
4. Look at the files in `plugins/TulparDuels/modules/`. Changing a value there and running `/duel admin reload` applies it.

## Where next

- [Commands](./commands): every command and its permission, and how to rename or turn off a command
- [Configuration](./configuration): the config files and their most important keys
- [Modes](./modes): the 13 modes and how to write a new one
- [Kits](./kits): the kits players fight with
- [Arena themes](./arena-themes): generated arenas and how to write a theme
- [Recovery](./recovery): what happens after a crash, and how to handle corrupt files and ambiguous bets
- [Menus](./menus), [Languages](./languages), [Placeholders](./placeholders), [FAQ](./faq)
- [API](./api): for other plugins that want the duel data and events
