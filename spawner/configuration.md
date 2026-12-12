---
title: Configuration
description: The config files of Tulpar Spawner and their most important keys.
order: 3
---

# Configuration

All files are in `plugins/TulparSpawner/`. Run `/spawner reload` after an edit.

| File | What it controls |
|---|---|
| `config.yml` | Mode, spawn cycle, range, limits, placing and breaking rules, the glass entity, combat, mob sizes, hologram, AFK |
| `loottables/<mob>.yml` | What one mob type drops and its health (one file per mob) |
| `messages.yml` | Every text the plugin sends |
| `menus/spawner.yml` | The spawner block's menu |
| `commands.yml` | Names, aliases and permissions of the commands |

## Main keys of config.yml

| Key | Default | Range | Meaning |
|---|---|---|---|
| `mode` | `ENTITY` | ENTITY, MOB, AUTOKILL | Mode a new spawner starts in |
| `spawnIntervalSeconds` | 25 | 1 to 86400 | Seconds between two spawns |
| `activationRange` | 32 | 1 to 256 | Spawners work only while a player is this close |
| `areaSize` | 3 | 1 to 9, odd | Side of the square where the entity spawns |
| `maxPerBlock` | 1000 | 1 to 100000 | Spawners in one block, all types together |
| `maxTypesPerBlock` | 5 | 1 to 100 | Different types in one block |
| `mixedStackRewardMultiplier` | 0.25 | 0 to 1 | Reward share of a block with several types (1 turns it off) |
| `entityMultiplier` | 0.85 | 0 to 10 | Reward share of a glass entity pop |
| `autokillMultiplier` | 0.5 | 0 to 10 | Reward share in AUTOKILL mode |
| `entityPermission` | `tulparspawner.mode.entity` | text | Permission for glass mode; empty means everyone |
| `saveIntervalSeconds` | 10 | 1 to 600 | Seconds between database writes |
| `disabledWorlds` | empty | list | Worlds where spawners do not work |

Other sections: `placing` (outside claims, permission, owner-only stacking, chunk limits), `breaking` (give item on break,
chance, shift-break, commands), `vanillaSpawners` (NORMAL, REDUCED or DISABLED for natural spawners, and their breaking
rules), `entity` (glass block, base and max scale, hit cooldown, max health, max alive), `combat` (damage rules,
charge, durability, criticals, Looting bonus), `mob` (size per mob type), `afk`, `hologram`.

## A loot table

```yaml
enabled: true
health: 20
drops:
  - item: PORKCHOP
    chance: 100
    min: 4
    max: 12
xp:
  chance: 100
  min: 4
  max: 12
```

`health` is the health one spawner adds to the entity; a stack adds `health` times its count. `chance` is a percentage.
Set `enabled: false` to stop a mob type from being spawnable.
