---
title: Tulpar Spawner
description: Stackable spawners that drop hittable loot instead of mobs. Stack more, earn more.
---

# Tulpar Spawner

![Tulpar Spawner](/market/spawner/banner.png)

Tulpar Spawner keeps the spawner block and changes what it gives. Spawners here do not spawn mobs. A glass cube appears
above the block; every hit grows it, and when it bursts it drops the loot of **every type stacked in that block**. Stack
more spawners and the reward grows with it.

## Features

- Stack spawners of 87 mob types; one block can hold several types together (glass mode)
- Three modes: glass entity (default), mob (the spawner's own mob as a packet mob), auto-kill (no entity; reward every cycle)
- Each block can switch between glass and mob in its menu
- Loot tables per mob, built from vanilla, editable as small YAML files
- Hits count only with a charged weapon; Sharpness, criticals, Smite, Bane of Arthropods, Fire Aspect and Looting apply
- AFK players get no rewards from their hits
- Spawners work only while a player is nearby and the chunk is loaded
- Vanilla spawners can be left alone, slowed down or switched off per world

## Requirements

- Paper 26.3 – 26.4 (Folia supported), Java 25
- TulparBootstrap (required; included in the download)
- Optional: GriefPrevention (claims), Nexo (custom items), TulparEssentials (AFK check), TulparFarmer (drops into a claim's farmer)

## Installation

1. Download Tulpar Spawner and put every jar from the download into `plugins/` (TulparBootstrap is included).
2. Start the server once.
3. Review `plugins/TulparSpawner/config.yml` (mode, spawn cycle, limits) and `loottables/` before players join.

## First five minutes

1. Get a spawner: `/spawner give <yourname> zombie 10`.
2. Place it inside a claim (outside claims placing is off by default).
3. Wait for a cycle (25 seconds by default) with a player nearby. A glass cube appears above the block.
4. Hit the cube with a sword. It grows and loses health; when it bursts, the loot falls on the ground.
5. Right-click the spawner block to open its menu and take types out, change the mode or toggle the hologram.

See [commands](./commands), [configuration](./configuration), [menus](./menus), [languages](./languages), [API](./api) and [FAQ](./faq).
