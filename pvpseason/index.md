---
title: Tulpar PvP Season
description: Fast PvP season server in one plugin - generated mode worlds, balanced random kits, live events and a points season, for Paper 26.3 – 26.4.
---

# Tulpar PvP Season

Tulpar PvP Season turns your server into a PvP season. Players pick a mode from a menu, get a random but balanced kit,
and fight in a generated arena. Kills and assists add to a season score, the leaderboard starts from zero each season,
and live events such as a hill, a supply chest or a kill storm run between fights.

Each mode has its own generated world, built from a seed. After a fight only the changed blocks are put back. Every
message, menu, kit, mode and event is a file you can edit. Turkish and English ship in the jar.

## Requirements

- Paper 26.3 – 26.4 with Java 25. Folia is not supported: mode worlds are created at runtime.
- **TulparBootstrap** (required; included in the same download).
- **TulparArena** (engine, required; included in the same download).
- Optional: TulparEssentials (AFK handling, spawn, chat), PlaceholderAPI (placeholders), TulparHud (sidebar, tab and name tags).

## Installation

1. Put every jar from the download into `plugins/` (TulparBootstrap and TulparArena are included).
2. Start the server once. The plugin generates a world for each mode on first start.
3. To change anything, edit the files in `plugins/TulparPvpSeason/` (see [configuration](./configuration)) and run `/pvpadmin reload`.

## First 5 minutes

1. Join and type `/pvp`. The mode menu opens. Pick a mode to start fighting with the kit given to you.
2. As an operator, type `/pvpadmin season start 30` to start a 30-day season. With `autoStartFirst` on (the default),
   the first season starts by itself the first time the plugin runs.
3. Try an event: `/pvpadmin event start koth` puts a hill zone in the mode you are in. `/pvpadmin event stop` ends it.
4. Open the leaderboard with `/pvp top`, and a player's statistics with `/pvp stats`.

## What is included

- **Seven modes**: crystal, mace, sword, build, spear, elytra and op. Each has its own world, kits and rules.
- **30 kits**: four play styles per mode, with power budgets so random kits stay balanced.
- **Random kits**: every life can roll a kit for free. A chosen kit costs points; the random one earns more.
- **Points season**: kills, assists, streak bonuses and shutdown bonuses, with farm protection.
- **ELO** per mode.
- **Events**: hill, supply chest, juggernaut, kill storm, apple rain and mutators.
- **Pit mode**: a floating island with gold, levels, upgrades, perks, streaks and prestige.
- **Parties and private rooms** on the TulparArena engine.
- **Watch mode** for staff.

See [commands](./commands), [configuration](./configuration), [menus](./menus) and [languages](./languages).
