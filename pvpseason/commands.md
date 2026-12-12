---
title: Commands
description: Every command of Tulpar PvP Season, its permission, and how to rename or switch commands off.
order: 2
---

# Commands

Every command tab-completes its arguments. Type a command with missing or wrong arguments and it shows its own usage.

## Players

| Command | What it does | Permission |
|---|---|---|
| `/pvp` | Opens the mode menu | tulparpvpseason.use |
| `/pvp leave` | Leaves the mode and returns to the mode picker (not in combat) | tulparpvpseason.use |
| `/pvp stats [player]` | Season statistics | tulparpvpseason.use |
| `/pvp top` | Season leaderboard | tulparpvpseason.use |
| `/pvp settings` | Personal settings | tulparpvpseason.use |
| `/pvp pit` | Pit menu: progress, shop, upgrades, perks and prestige | tulparpvpseason.use |
| `/info` | Info menu: how to play, rules, links, supporters, creators | tulparpvpseason.use |
| `/rules` | Rules menu | tulparpvpseason.use |
| `/links` | Every link in chat | tulparpvpseason.use |
| `/support` | Supporter membership menu | tulparpvpseason.use |
| `/party invite\|accept\|leave\|kick\|disband\|info\|duel <player> [mode]` | Parties and party duels | tulparpvpseason.use |
| `/room create\|invite\|join\|leave\|start\|stop\|kit ...` | Private rooms (creating needs `rooms.yml` createPermission or supporter status) | tulparpvpseason.use |

## Content creators

| Command | What it does | Permission |
|---|---|---|
| `/creator channel <link>` | Saves your channel link for the chat badge | tulparpvpseason.creator |
| `/creator live [title]` | Announces that you are live | tulparpvpseason.creator |
| `/creator camera` | Turns camera (viewer) mode on or off | tulparpvpseason.creator |

## Staff

| Command | What it does | Permission |
|---|---|---|
| `/pvpadmin` | Staff help | tulparpvpseason.admin |
| `/pvpadmin reload` | Reloads every config file and menu | tulparpvpseason.admin |
| `/pvpadmin season start [days] [name]` | Starts a season | tulparpvpseason.admin |
| `/pvpadmin season end` | Ends the season and announces the podium | tulparpvpseason.admin |
| `/pvpadmin event start <type> [mode]` | Starts an event (`koth`, `supply`, `juggernaut`, `killrush`, `itemrain`, `mutator`) | tulparpvpseason.admin |
| `/pvpadmin event stop` | Stops the running event | tulparpvpseason.admin |
| `/pvpadmin clean <mode> [deep]` | Puts changed blocks back now; `deep` compares the whole arena | tulparpvpseason.admin |
| `/pvpadmin regenerate <mode> [seed]` | Builds the mode's world with a new map | tulparpvpseason.admin |
| `/pvpadmin kits` | Kit editor in game; saving reloads the plugin | tulparpvpseason.admin |
| `/pvpadmin bypass` | Turns plugin management off for yourself | tulparpvpseason.admin |
| `/pvpadmin watch <player\|room>` | Watches a player or room unseen; again without a name to stop | tulparpvpseason.admin |
| `/pvpadmin supporter give <player\|uuid> <days\|kalici>` / `take <player>` | Gives or removes supporter status | tulparpvpseason.admin |
| `/pvpadmin creator remove <player>` | Removes a content creator from the list | tulparpvpseason.admin |
| `/pvpadmin pit give\|reset ...`, `npc`, `hologram` | Pit progress and island NPCs and holograms | tulparpvpseason.admin |

## Permissions

- `tulparpvpseason.use` - every player command.
- `tulparpvpseason.admin` - every staff command.
- `tulparpvpseason.creator` - content creator tools.

Supporter and room-creation roles are registered with default false, so operators do not get them automatically. Grant
them in your permission plugin.

## Renaming and disabling commands

Every command is listed in `plugins/TulparPvpSeason/commands.yml` with its name, an enabled switch, aliases and a
permission. Example:

```yaml
pvp:
  name: pvp
  enabled: true
  aliases: [ arena ]
  permission: tulparpvpseason.use
```

Set `enabled: false` to switch a command off, or change `name` to rename it. Run `/pvpadmin reload` after editing.
