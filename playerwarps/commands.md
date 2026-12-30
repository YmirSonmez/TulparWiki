---
title: Commands
description: Every player warp command, its permission, and how to rename or switch them off.
---

# Commands

The root command is `/pwarp`, with aliases `pw` and `playerwarp`. `/pwarp <warp>` visits a warp; with no name it opens
the warp menu. The other words are subcommands.

## Player commands

Permission for every player command: `tulparplayerwarps.use` (default: everyone).

| Command | What it does |
|---|---|
| `/pwarp` | Opens the warp menu |
| `/pwarp <warp>` | Visits a warp (asks first if its landing spot is unsafe) |
| `/pwarp create` | Opens a warp where you stand, inside your claim (name and kind form) |
| `/pwarp move <warp>` | Moves your warp to where you stand; kind, fee and bank are kept |
| `/pwarp rename <warp> <name>` | Gives your warp another name; bank, stars, favourites and visits are kept |
| `/pwarp category <warp> <kind>` | Changes the kind of your warp |
| `/pwarp description <warp> [text]` | Sets the description; no text clears it |
| `/pwarp icon <warp>` | The item in your hand becomes the warp's icon |
| `/pwarp price <warp> <amount>` | Sets the entry fee (0 = free) |
| `/pwarp lock <warp>` | Locks the warp: only you may visit; upkeep comes from the bank |
| `/pwarp unlock <warp>` | Unlocks it |
| `/pwarp deposit <warp> <amount>` | Puts money in the bank |
| `/pwarp collect <warp>` | Takes the whole bank |
| `/pwarp delete <warp>` | Deletes your warp; its bank is paid back to you |
| `/pwarp rate <warp> <1-5>` | Gives stars; you must have visited the warp first, and you can't rate your own |
| `/pwarp favorite <warp>` | Adds or removes a favourite |
| `/pwarp favorites` | Opens the favourites menu |
| `/pwarp recent` | Opens the recent visits menu |
| `/pwarp mine` | Opens your own warps |
| `/pwarp info <warp>` | Shows owner, kind, fee, bank, location and state |
| `/pwarp list [player]` | Opens the warp menu for everyone's warps or one player's |

## Admin commands

| Command | Permission | What it does |
|---|---|---|
| `/pwarp admin [player]` | `tulparplayerwarps.admin` (default: op) | Staff menu of every warp, or of one player's: visit, close or reopen, unlock, delete, and bulk actions |

## Renaming and disabling commands

Every command has its own entry in `plugins/TulparPlayerWarps/commands.yml`. Each entry sets `name`, `enabled`,
`aliases` and `permission`. For example:

```yaml
root:
  name: "pwarp"
  enabled: true
  aliases: ["pw", "playerwarp"]
create:
  name: "create"
  enabled: false
```

A disabled entry gives no command. Words used as subcommands are reserved: a warp can't be named `create` or `lock`,
because `/pwarp <warp>` would never reach it.

## Permissions

- `tulparplayerwarps.use` - every player command (default: everyone).
- `tulparplayerwarps.admin` - the admin menu and staff actions (default: op).
- `tulparplayerwarps.limit.<n>` - how many warps a player may own. The highest value held counts; the default limit
  without any of these is `defaultLimit` (1).
