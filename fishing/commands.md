---
title: Commands
description: Every Tulpar Fishing command, its permission, and how to rename or switch it off.
---

# Commands

| Command | What it does | Permission |
|---|---|---|
| `/fishing` (`/fish`) | Opens the fishing menu | `tulparfishing.use` |
| `/fishing rod` | Rod menu: level, bonuses and upgrade | `tulparfishing.use` |
| `/fishing catalog` | Menu of the fish you have caught | `tulparfishing.use` |
| `/fishing tournament` (`tour`) | Running tournament, standings, next start | `tulparfishing.use` |
| `/fishing top` | Tournament standings and your gap to the nearest rival | `tulparfishing.use` |
| `/fishing tutorial` (`howto`) | How each game is played; a click starts a practice round | `tulparfishing.use` |
| `/fishing practice [game]` | Practice round of one game type, without a fish | `tulparfishing.use` |
| `/fishing admin reload` (`rl`) | Reads all files and menus again | `tulparfishing.admin` |
| `/fishing admin start [slot] [type]` | Starts a tournament now | `tulparfishing.admin` |
| `/fishing admin stop` | Ends the running tournament and pays prizes | `tulparfishing.admin` |
| `/fishing admin cancel` | Ends the running tournament without prizes | `tulparfishing.admin` |
| `/fishing admin givefish <player> <fish> [amount]` | Gives fish | `tulparfishing.admin` |
| `/fishing admin giverod <player> [level]` | Gives a rod of a level | `tulparfishing.admin` |

## Permissions

- `tulparfishing.use`: every player command. Default: everyone.
- `tulparfishing.admin`: every admin command. Default: op.

## Renaming and disabling commands

The file is `plugins/TulparFishing/commands.yml`. Each command has `name`, `enabled`, `aliases` and `permission`:

```yaml
rod:
  name: "rod"
  enabled: true
  permission: "tulparfishing.use"
  aliases: []
tournament:
  name: "tournament"
  enabled: false
  aliases: ["tour"]
```

Set `enabled: false` to remove a command. Run `/fishing admin reload` afterwards.
