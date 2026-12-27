---
title: Tulpar Farm Limits
description: "Free farm limiter for Paper servers: young mobs wait at the nether portal, big piston builds stay put and players wait between raids."
---

# Tulpar Farm Limits

![Tulpar Farm Limits](/market/farmlimits/banner.png)

Three limits against farms that load a server: a mob may use a nether portal only after it has lived for a while, a piston
may not move too many of some blocks, and a player waits between raids. Each one switches off on its own.
This is version 2 of **Limit Portal Farms**.

![A small slime lift moves, a big one is stopped](/market/farmlimits/02-postcard.gif)

## Requirements

- Paper 1.21.4 or newer, or a fork of it (played on 26.3; the portal and piston limits also run on 1.21.4 and 1.21.8; built against 26.4). Spigot and Folia are not supported.
- Java 21 or newer
- Nothing else: one jar, no database, no TulparBootstrap

## Installation

1. Put `TulparFarmLimits-2.0.0.jar` into `plugins/`.
2. Restart the server. `plugins/TulparFarmLimits/` appears with `config.yml` and `lang/`.

## Coming from version 1

1. Stop the server.
2. Delete the `LimitPortalFarms` jar. Keep its folder.
3. Put `TulparFarmLimits-2.0.0.jar` into `plugins/` and start.

At the first start your `plugins/LimitPortalFarms/config.yml` is carried over, with the same numbers, blocks and worlds. The old
folder is not changed. While the old jar is still there, the new plugin stays off and says so in the console.

| Version 1 | Version 2 |
|---|---|
| `teleport-delay-ticks: 900` | `portals.seconds: 45` |
| `random-extra-delay-range: 40` | `portals.randomExtraSeconds: 2` |
| `enabled-worlds` | `portals.worlds` (pistons and raids have their own lists, empty) |
| `raid-farm-cooldown: 300` (`-1` off) | `raids.cooldownSeconds: 300`, `raids.enabled` |
| `piston.blocked-materials` | `pistons.blocked` |
| `piston.block-limits` | `pistons.mostPerPush` |

`/limitportalfarms`, `/lpf`, `/portalfarm` and `limitportalfarms.admin` keep working. `/lpf clear` now starts the counting again.

What behaves differently:

- The delay is now the **age** of the mob. Version 1 counted the whole delay again from the moment a young mob touched the portal.
- A held mob goes through by itself. Version 1 moved it with server internals, which no longer works on current versions.
- Only nether portals are limited. End portals are left alone.
- The raid wait survives a restart, the player is told about it, and adding to a raid that is already there does not count.
- A new install no longer bans slime blocks. Your old settings are kept as they were.

## Commands

| Command | What it does | Permission |
|---|---|---|
| `/farmlimits` (`/lpf`, `/limitportalfarms`, `/portalfarm`) | What was stopped, and the busiest places. Click one to go there | `tulparfarmlimits.admin` (op) |
| `/farmlimits reload` | Read the files again | `tulparfarmlimits.admin` (op) |
| `/farmlimits clear` | Start counting again | `tulparfarmlimits.admin` (op) |
| `/farmlimits debug [on\|off]` | Write every stop to the console | `tulparfarmlimits.admin` (op) |
| `/farmlimits tickrates` | Spawn intervals of the world you are in | `tulparfarmlimits.admin` (op) |

`tulparfarmlimits.raid.bypass` (nobody by default) starts raids without the wait.

![The status command](/market/farmlimits/04-split.png)

## The limits

**Portals.** Monsters, animals, iron golems and underground water creatures wait until they are old enough. Players, items,
boats, minecarts, villagers and mobs carrying a player pass at once. A mob keeps its age while its chunk is unloaded.
This limits *using* a portal; it does not stop zombified piglins from spawning at portals.

**Pistons.** A push or pull is refused when it moves a block of `blocked`, or more of a block than `mostPerPush` allows.
Slime and honey blocks drag their neighbours, so those count too.

**Raids.** After starting a raid a player waits `cooldownSeconds`. The refused attempt uses up their Raid Omen, as the game does.

The counts of `/farmlimits` are kept until the server stops.

## Configuration

```yaml
# Tulpar Farm Limits - https://ymirsonmez.github.io/TulparWiki/farmlimits/

# The file in lang/ that players read: en, tr, or a copy of your own.
language: en

# Mobs may use a nether portal only after they have lived for a while (gold and piglin farms).
# Players, items, boats and minecarts are never held back.
portals:
  enabled: true
  # The age a mob needs, in seconds.
  seconds: 45
  # Up to so many seconds more, different for every mob, so a farm does not release them all at once.
  randomExtraSeconds: 2
  # Only in these worlds. [] = every world.
  worlds: []

# Pistons may not move some blocks, or too many of one kind in one push.
pistons:
  enabled: true
  worlds: []
  # Blocks no piston may push or pull, for example [SLIME_BLOCK, HONEY_BLOCK].
  blocked: []
  # The most of one block a single push or pull may move. A piston moves 12 blocks at most.
  # The values of a new install (4 slime, 4 honey) leave small doors and flying machines alone.
  mostPerPush:
    SLIME_BLOCK: 4
    HONEY_BLOCK: 4

# A wait between the raids a player starts (emerald and totem farms).
# The permission tulparfarmlimits.raid.bypass skips it.
raids:
  enabled: true
  cooldownSeconds: 300
  worlds: []

# Writes a line to the console for everything a limit stops.
debug: false
```

## Texts and languages

English and Turkish are in `lang/en.yml` and `lang/tr.yml`; `language:` in `config.yml` chooses one for the whole
server. For another language, copy a file, translate it and write its name there. Colours are
[MiniMessage](https://docs.advntr.dev/minimessage/format.html). An empty text switches a chat message off.
