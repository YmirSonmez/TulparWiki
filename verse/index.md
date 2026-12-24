---
title: Tulpar Verse
description: The world manager for every extra world on your server. Create, import, load, unload and regenerate worlds, one YAML file per world.
---

# Tulpar Verse

![Tulpar Verse](/market/verse/banner.png)

Tulpar Verse is the world manager for everything beyond your main world. Each extra world is one file in
`plugins/TulparVerse/worlds/`. The file holds the environment, terrain, seed, difficulty, PvP, border, fixed time and
weather, spawn point, mob spawning and game rules. Commands and menus write that file, and you can edit it by hand
and run `/verse reload`.

## Features

- Create a world from an environment, a terrain and a seed, or from a template
- Import a world that already exists on disk without touching its folder or players
- Load and unload worlds; players are moved to a safe hub world first
- Regenerate a world with a new seed, keeping its settings
- Spawn point per world, set where you stand
- Mob spawning per category, with exceptions
- Game rules, border and time and weather locks, checked against the world file
- Menus for daily work and a settings menu for the rest
- Folia: listing, teleporting and settings only

## Requirements

- Paper 26.3 – 26.4
- Java 25
- TulparBootstrap (required; included in the download)
- Optional: TulparEssentials, TulparMilestones, any world generator plugin you name in a world file

## Installation

1. Download Tulpar Verse and put every jar from the download into `plugins/` (TulparBootstrap is included).
2. Start the server once.
3. Check `plugins/TulparVerse/` for `config.yml`, `messages.yml`, `commands.yml`, `worlds/`, `templates/` and `menus/`.

## First five minutes

1. Type `/verse menu`. The list shows every world the plugin manages.
2. Type `/verse create test normal normal`. The world is created and loaded; its seed is in the message.
3. Type `/verse tp test` to go there.
4. Type `/verse setspawn` while standing where players should arrive.
5. Type `/verse edit test pvp false` to change one setting, or open `/verse menu` and press the world's settings button.

See [commands](./commands), [world file](./world-file) and [importing worlds](./import-worlds).
