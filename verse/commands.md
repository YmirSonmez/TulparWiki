---
title: Commands
description: Every Tulpar Verse command, what it does and the permission it needs.
order: 2
---

# Commands

The root command is `/verse` (aliases `vs`, `worlds`). Typing it alone shows the commands you may use. A missing
argument shows the usage of that command, and every argument tab-completes.

## Player and staff look commands

| Command | What it does | Permission |
|---|---|---|
| `/verse` | Help for the commands you may use | `tulparverse.use` |
| `/verse list [page]` (`ls`) | Every managed world, with its state | `tulparverse.use` |
| `/verse info <world>` | Every setting of a world | `tulparverse.use` |
| `/verse tp <world> [player] [--force]` (`spawn`, `go`) | Go to a world's spawn point | `tulparverse.use` |

Sending another player (`[player]`) and `--force` (skips the teleport rules) need `tulparverse.admin`.

## Admin commands

| Command | What it does | Permission |
|---|---|---|
| `/verse menu` (`gui`) | Every world in a menu | `tulparverse.admin` |
| `/verse new` | The create form | `tulparverse.admin` |
| `/verse create <name> [environment] [terrain] [seed]` | Create and load a world | `tulparverse.admin` |
| `/verse create <name> [seed] --template <template>` | Create a world from a template | `tulparverse.admin` |
| `/verse template <world> <template>` | Save a world's settings as a template | `tulparverse.admin` |
| `/verse import <name> [environment] [terrain]` | Take an existing world under management | `tulparverse.admin` |
| `/verse load <world>` | Load a managed world | `tulparverse.admin` |
| `/verse unload <world>` | Unload a world (players are moved to the hub first) | `tulparverse.admin` |
| `/verse delete <world> <confirm\|keep>` (`remove`, `rm`) | `confirm` deletes the folder too; `keep` only stops managing the world | `tulparverse.admin` |
| `/verse regenerate <world> [--seed <number>] <confirm>` (`regen`) | New seed; the settings stay | `tulparverse.admin` |
| `/verse setspawn` | Spawn point of the world is where you stand | `tulparverse.admin` |
| `/verse edit <world>` | The edit form | `tulparverse.admin` |
| `/verse edit <world> <setting> <value>` | Change one setting | `tulparverse.admin` |
| `/verse gamerule <world> <rule> <value>` | Set a game rule (kept in the world file) | `tulparverse.admin` |
| `/verse exception <world> <category> <entity>` | Add or remove a mob type from a spawn category's exceptions | `tulparverse.admin` |
| `/verse reload` (`rl`) | Read the files and menus again | `tulparverse.admin` |

`confirm` is the word that confirms a delete or regenerate; `keep` is the word that unmanages a world.

## Permissions

| Permission | Default | Meaning |
|---|---|---|
| `tulparverse.use` | op | Look at worlds and teleport to them |
| `tulparverse.admin` | op | Every command that changes a world, and sending others |
| `tulparverse.bypass` | op | Enter any world whatever its entry permission; keep your game mode in worlds that force one |

Give `tulparverse.use` to players only if you want them to teleport into every managed world.

## Renaming and disabling commands

Every name, alias and permission is in `plugins/TulparVerse/commands.yml`. For example:

```yaml
teleport:
  name: tp
  enabled: true
  aliases: [spawn, go]
  permission: tulparverse.use
```

Set `enabled: false` to remove a command. Run `/verse reload` after editing.
