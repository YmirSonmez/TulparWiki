---
title: Commands
description: Every command of Tulpar Essentials, its permission, and how to rename or switch it off.
---

# Commands

## Player commands

| Command | What it does | Permission |
|---|---|---|
| `/balance [player]` | Shows your balance or another player's | `tulparcore.economy.use` |
| `/pay <player> <amount>` | Sends money to a player | `tulparcore.economy.use` |
| `/baltop` | The richest players | `tulparcore.economy.use` |
| `/home [name]` | Teleports to a home (opens the list without a name) | `tulparcore.home.use` |
| `/sethome <name>` | Saves your location as a home | `tulparcore.home.use` |
| `/delhome <home>` | Deletes one of your homes | `tulparcore.home.use` |
| `/warp <name>` | Teleports to a warp, or opens the warp menu | `tulparcore.warp.use` |
| `/rtp` | Random teleport to a safe spot | `tulparcore.rtp.use` |
| `/kit <kit>` | Claims a kit (`/kit` opens the menu) | `tulparcore.kit.use` |
| `/kit preview <kit>` | Shows what a kit contains | `tulparcore.kit.use` |
| `/giveaway join` | Enters a running giveaway | `tulparcore.giveaway.use` |
| `/giveaway list` | Lists running giveaways | `tulparcore.giveaway.use` |
| `/seen <player>` | When a player was last online | `tulparcore.seen.use` |
| `/playtime [player]` | Time spent on the server; another player's needs `tulparcore.playtime.others` | `tulparcore.playtime.use` |
| `/near [radius]` | The players around you, the closest first | `tulparcore.near.use` |
| `/mail` | Opens your mailbox | `tulparcore.mail.use` |
| `/mail send <player> <message>` | Sends mail, also to a player who is offline | `tulparcore.mail.use` |
| `/mail clear` | Empties your mailbox | `tulparcore.mail.use` |
| `/daily` | The daily reward calendar | `tulparcore.daily.use` |
| `/daily claim` | Takes today's reward without the menu | `tulparcore.daily.use` |
| `/daily playtime` | Rewards for time played | `tulparcore.daily.use` |
| `/shop` | Opens the market | (none by default) |
| `/sell`, `/sell hand`, `/sell all` | Sells items | (none by default) |

## Admin commands

| Command | What it does | Permission |
|---|---|---|
| `/eco give \| take \| set \| reset <player> <amount>` | Changes a balance | `tulparcore.economy.admin` |
| `/giveaway start \| end \| cancel \| reroll` | Manages giveaways | `tulparcore.giveaway.admin` |
| `/shopadmin discount start \| stop \| list \| menu` | Manages discounts | `tulparcore.shop.admin` |
| `/kitadmin ...` | Kit management | `tulparcore.kit.admin` |
| `/daily reload` | Reloads the daily rewards | `tulparcore.daily.admin` |
| `/essentials list` | Lists every module and its state | `tulparcore.admin.list` |
| `/essentials enable \| disable <module>` | Switches a module, saved to disk | `tulparcore.admin.enable` / `.disable` |
| `/essentials enableall \| disableall` | Switches every module | `tulparcore.admin.enableall` / `.disableall` |
| `/essentials reload [module \| all]` | Reloads settings | `tulparcore.admin.reload` |

The Core module (`/essentials`) cannot be switched off.

## Renaming and disabling commands

Every module has a `commands.yml` under `plugins/TulparEssentials/modules/<module>/`. Each command has a name, a
permission, a description and optional aliases. Example from the kit module:

```yaml
kit:
  name: kit
  permission: tulparcore.kit.use
  aliases: [kits]
```

Change the name or aliases, then run `/essentials reload <module>`. To turn a command off, set `enabled: false` on it
in the same file.

## Tab completion and help

Every command tab-completes its arguments. Typing a root command alone shows its help, built from the subcommands you
are allowed to use.
