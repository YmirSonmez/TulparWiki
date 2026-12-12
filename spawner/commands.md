---
title: Commands
description: Every command of Tulpar Spawner, its permission and how to rename or disable it.
order: 2
---

# Commands

| Command | What it does | Permission |
|---|---|---|
| `/spawner` | Shows the staff commands (help, built from the ones you may use) | `tulparspawner.admin` |
| `/spawner give <player> <type> [amount]` | Gives spawner items of a mob type (`type` is a mob key such as `zombie`; amount 1 to 4096) | `tulparspawner.admin` |
| `/spawner reload` | Reads `config.yml`, `messages.yml` and `loottables/` again | `tulparspawner.admin` |

Alias: `/tspawner`.

Players do not need a command. Right-click a spawner block to open its menu, and place or stack spawners by holding them.

## Permissions

| Permission | Default | Meaning |
|---|---|---|
| `tulparspawner.admin` | op | Every staff command |
| `tulparspawner.mode.entity` | op | Switch a block to glass entity mode and start new blocks in it. Set the node in `config.yml` with `entityPermission`; an empty value lets everyone use glass mode |

## Renaming and disabling commands

The commands file is `plugins/TulparSpawner/commands.yml`. Each command has a `name`, an `enabled` flag, `aliases` and a `permission`:

```yaml
give:
  name: give
  enabled: true
  aliases: []
  permission: tulparspawner.admin
```

Set `enabled: false` to turn a command off, or change `name` to rename it. Run `/spawner reload` after the change.
