---
title: Commands
description: Every Tulpar Sky command, what it does and its permission.
---

# Commands

## Fly

| Command | What it does | Permission |
|---|---|---|
| `/fly` (alias `/islandfly`) | Fly command root | `tulpar.tulparsky.fly.use` |
| `/fly info [player]` | Shows remaining fly time | `tulpar.tulparsky.fly.use` |
| `/fly toggle` (alias `autofly`) | Turns auto-fly on a double jump on or off | `tulpar.tulparsky.fly.use` |
| `/fly time add <player> <duration>` | Adds fly time | `tulpar.tulparsky.admin` |
| `/fly time remove <player> <duration>` | Removes fly time | `tulpar.tulparsky.admin` |
| `/fly time set <player> <duration>` | Sets fly time | `tulpar.tulparsky.admin` |
| `/fly time addtemp <player> <duration> <validity>` | Adds time usable within a validity window | `tulpar.tulparsky.admin` |
| `/fly coupon <player> <duration> [count]` | Gives fly coupon items | `tulpar.tulparsky.admin` |
| `/fly admin <player>` | Turns fly on or off for a player | `tulpar.tulparsky.admin` |
| `/fly global <duration>` | Opens a server-wide free-fly window | `tulpar.tulparsky.admin` |

Durations look like `30m`, `2h`, or a number of seconds.

## Ads

| Command | What it does | Permission |
|---|---|---|
| `/ads` (alias `/islandads`) | Ads root | `tulpar.tulparsky.ad.use` |
| `/ads list` | Lists ad packages | `tulpar.tulparsky.ad.use` |
| `/ads gui` (alias `menu`) | Opens the ad menu | `tulpar.tulparsky.ad.use` |
| `/ads buy <package> <slot> <warp> [message]` | Buys a direct slot | `tulpar.tulparsky.ad.buy` |
| `/ads bid <package> <slot> <amount> <warp> [message]` | Bids on an auction slot | `tulpar.tulparsky.ad.bid` |
| `/ads warp <package> <slot>` | Warps to an advertised island | `tulpar.tulparsky.ad.use` |
| `/ads admin stats <package>` | Shows package statistics | `tulpar.tulparsky.ad.admin` |
| `/ads admin gui` | Opens the admin statistics menu | `tulpar.tulparsky.ad.admin` |
| `/ads admin reload` | Reloads the ad module | `tulpar.tulparsky.ad.admin` |
| `/ads admin forceexpire <package> <slot>` | Ends a slot early | `tulpar.tulparsky.ad.admin` |
| `/ads admin warps <player>` | Lists a player's island warps | `tulpar.tulparsky.ad.admin` |

## Other

| Command | What it does | Permission |
|---|---|---|
| `/reveal setplatform` | Sets the preview platform to where you stand | `tulpar.tulparsky.admin` |
| `/worth` (aliases `deger`, `blockworth`) | Block worth guide | `tulpar.tulparsky.worth.use` |
| `/tulparsky reload [module\|all]` (alias `tsky`, subcommand `rl`) | Reloads config and modules | `tulpar.tulparsky.admin` |

## Permissions

| Permission | Meaning |
|---|---|
| `tulpar.tulparsky.fly.use` | Use fly |
| `tulpar.tulparsky.fly.otherisland` | Fly on other players' islands |
| `tulpar.tulparsky.fly.unlimited` | Never charged fly time |
| `tulpar.tulparsky.fly.vip` | Example tier that receives periodic grants |
| `tulpar.tulparsky.ad.use` | Use `/ads` and warp to ads |
| `tulpar.tulparsky.ad.buy` | Buy direct ad slots |
| `tulpar.tulparsky.ad.bid` | Bid on auction ad slots |
| `tulpar.tulparsky.ad.admin` | Ad administration |
| `tulpar.tulparsky.worth.use` | Use `/worth` |
| `tulpar.tulparsky.lava.use` | Scoop lava from obsidian |
| `tulpar.tulparsky.admin` | Fly time, coupons, global window, reveal, reload |

## Renaming and disabling commands

Each module has its own commands file, for example `plugins/TulparSky/modules/fly/commands.yml`. Each command has a
`name`, `enabled`, `aliases` and `permission`:

```yaml
toggle:
  name: "toggle"
  enabled: true
  aliases:
    - "autofly"
  permission: "tulpar.tulparsky.fly.use"
```

Set `enabled: false` to remove a command from the tab list and the help text.
