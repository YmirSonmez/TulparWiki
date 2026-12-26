---
title: Commands
description: "Commands and permissions of Tulpar Pack."
---

# Commands

| Command | Description | Permission |
|---|---|---|
| `/pack` | The editor | `tulparpack.admin` |
| `/pack status` | Checks the pack and says what to do | `tulparpack.admin` |
| `/pack build` | Builds the pack | `tulparpack.admin` |
| `/pack give <player> <item>` | Gives a custom item | `tulparpack.admin` |
| `/pack import nexo <folder>` | Converts your Nexo files | `tulparpack.admin` |
| `/pack furniture give <piece>` | Gives furniture | `tulparpack.model.admin` |
| `/pack model spawn <model>` | Places a 3D model | `tulparpack.model.admin` |
| `/pack effect place <effect>` | Places an animated effect | `tulparpack.effect.admin` |

Type a command without arguments, or with `help`, to see everything you may use.

## Permissions

| Permission | Default | Purpose |
|---|---|---|
| `tulparpack.admin` | op | Editor, build, host, items |
| `tulparpack.model.admin` | op | Models and furniture |
| `tulparpack.effect.admin` | op | Effects |

## Placeholders

PlaceholderAPI is needed.

`%tulparpack_glyph_<id>%`, `%tulparpack_shift_<pixels>%`

## Renaming and disabling commands

The `commands.yml` files of the plugin set the name, the aliases, the permission and `enabled: false` for every command. Restart the server after a change.
