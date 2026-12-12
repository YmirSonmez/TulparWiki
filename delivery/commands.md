---
title: Commands
description: Every TulparDelivery command, what it does and the permission it needs.
---

# Commands

## Player commands

| Command | What it does | Permission |
|---|---|---|
| `/delivery` (alias `/deliveries`) | Opens the season menu | `tulpardelivery.use` |
| `/delivery deliver [category]` | Hands in the items the season takes from your inventory. Without a category, every category | `tulpardelivery.use` |
| `/delivery box` | Opens a box. Closing it delivers the items the season takes and returns the rest | `tulpardelivery.use` |
| `/delivery top [category]` (alias `ranking`) | Shows a ranking. Without a category, the overall ranking | `tulpardelivery.use` |

## Admin commands

The admin commands live under `/delivery admin`. The group needs `tulpardelivery.admin`.

| Command | What it does |
|---|---|
| `/delivery admin status` | Shows the season state, profile, end time and the next profile |
| `/delivery admin reload` (alias `rl`) | Reads `config.yml`, `messages.yml`, the profiles and the menus again |
| `/delivery admin start [profile]` | Starts a season now. Without a profile, the rotation's next one |
| `/delivery admin stop` | Ends the running season now and hands out its rewards |
| `/delivery admin cancel` | Ends the running season without any reward (for a broken season) |
| `/delivery admin retime <duration>` | Sets the time left of the running season, for example `30m` or `2d` |
| `/delivery admin next <profile>` | Chooses the profile the next season runs |
| `/delivery admin give <player> <category> <points>` | Adds points |
| `/delivery admin take <player> <category> <points>` | Takes points, never below 0 |
| `/delivery admin set <player> <category> <points>` | Sets the points. 0 resets them |

## Permissions

| Permission | Default | Gives |
|---|---|---|
| `tulpardelivery.use` | everyone | The player commands above |
| `tulpardelivery.admin` | staff | Every `/delivery admin` command |
| `tulpardelivery.premium` | nobody | Premium tier rewards. The node is set by `premiumPermission` in `config.yml` |

## Renaming and disabling commands

Every command has an entry in `plugins/TulparDelivery/commands.yml`. You can change its name, switch it off, give
it aliases and set its permission. For example:

```yaml
box:
  name: box
  enabled: false
```

A disabled command disappears from tab completion and from the help. Other entries work the same way.
