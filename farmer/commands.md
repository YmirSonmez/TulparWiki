---
title: Commands
description: Every farmer command and permission, and how to rename or disable them.
---

# Commands

| Command | What it does | Permission |
|---|---|---|
| `/farmer` | Opens the farmer of the claim you stand in | `tulparfarmer.use` |
| `/farmer mine` | Lists the farmers you own or are a member of | `tulparfarmer.use` |
| `/farmer buy` | Buys one farmer for `buyPrice` | `tulparfarmer.use` |
| `/farmer help` | Lists the commands you may use | `tulparfarmer.use` |
| `/farmer give <player> [amount]` | Hands out farmer items | `tulparfarmer.admin` |
| `/farmer item <player> <template> <product> <level> [amount]` | Hands out an upgrade item | `tulparfarmer.admin` |
| `/farmer admin` | Opens the admin menu of every farmer | `tulparfarmer.admin` |
| `/farmer admin help` | Lists the staff commands | `tulparfarmer.admin` |
| `/farmer admin list <player>` | Lists a player's farmers | `tulparfarmer.admin` |
| `/farmer admin info <id\|here>` | Owner, place, storage and switches | `tulparfarmer.admin` |
| `/farmer admin open <id\|here>` | Opens any farmer's menu | `tulparfarmer.admin` |
| `/farmer admin setlevel <id\|here> <product> <level>` | Sets a product level | `tulparfarmer.admin` |
| `/farmer admin tp <id>` | Teleports you to a farmer | `tulparfarmer.admin` |
| `/farmer admin delete <id\|here>` | Removes a farmer; items go to its owner if online | `tulparfarmer.admin` |
| `/farmer reload` | Reads `config.yml` and `messages.yml` again | `tulparfarmer.admin` |

`here` means the farmer of the claim you stand in. Tab completion fills in players, products and levels.

## Permissions

| Permission | Default | Purpose |
|---|---|---|
| `tulparfarmer.use` | everyone | Player commands and your own farmers |
| `tulparfarmer.admin` | op | Admin commands |
| `tulparfarmer.sellall` | op | Sell all (`sellAll.permission`) |
| `tulparfarmer.limit.<n>` | none | Own up to n farmers (`defaultLimit` is the floor) |
| `tulparfarmer.tax.1`, `tulparfarmer.tax.2` | none | Tax reduction of 2 and 4 points |
| `tulparfarmer.vip.1`, `tulparfarmer.vip.2` | none | Member limits of 10 and 20; VIP NPC looks |

## Renaming and disabling commands

The commands file is `plugins/TulparFarmer/commands.yml`. Each command has a name, an enabled switch and aliases:

```yaml
farmer:
  name: farmer
  enabled: true
  aliases:
    - tfarmer
  permission: tulparfarmer.use
```

Set `enabled: false` to turn a command off. Run `/farmer reload` after the change.
