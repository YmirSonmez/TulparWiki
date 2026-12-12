---
title: Commands
description: Every command of Tulpar Moderation, its permission and how to rename or switch it off.
order: 2
---

# Commands

## Player and staff commands

| Command | What it does | Permission |
|---|---|---|
| `/vanish` (`v`) | Turns vanish on or off | `tulparmod.vanish.use` |
| `/vanish gui` (`panel`) | Opens the vanish panel | `tulparmod.vanish.gui` |
| `/vanish list` | Lists vanished staff | `tulparmod.vanish.list` |
| `/vanish history` | Shows a player's vanish history | `tulparmod.vanish.history` |
| `/vanish reload` | Reloads vanish settings | `tulparmod.vanish.admin` |
| `/freeze` (`ss`) | Freezes or unfreezes a player | `tulparmod.freeze` |
| `/freezelist` (`fl`, `flist`) | Lists frozen players | `tulparmod.freeze.list` |
| `/freezehistory` (`fh`, `fhistory`) | Shows a player's freeze history | `tulparmod.freeze.history` |
| `/freezegui` (`fgui`, `freezepanel`) | Opens the freeze panel | `tulparmod.freeze.gui` |
| `/freezetp` (`ftp`, `tpfreeze`) | Teleports to a frozen player | `tulparmod.freeze.teleport` |
| `/adminunfreeze` (`aunfreeze`, `forceunfreeze`, `funfreeze`) | Force-removes a freeze, also from the console | `tulparmod.admin` |
| `/staff` (`staffpanel`) | Opens the staff panel | `tulparmod.staff.panel` |
| `/stats` (`s`) | Shows staff statistics | `tulparmod.staff.stats` |
| `/leaderboard` (`top`, `lb`) | Shows the staff leaderboard | `tulparmod.staff.leaderboard` |
| `/online` (`o`) | Shows online staff, including other servers | `tulparmod.staff.online` |
| `/sc` (`staffchat`) | Staff chat | `tulparmod.staff.chat` |
| `/staffwarn` (`swarn`) | Warns a staff member | `tulparmod.staff.warn` |
| `/answer` | Sends a ready reply | `tulparmod.answer.use` |
| `/answer send` | Sends a ready reply to a player | `tulparmod.answer.use` |
| `/answer gui` (`panel`) | Opens the answer panel | `tulparmod.answer.gui` |
| `/answer manual` | Sends a typed reply | `tulparmod.answer.manual` |
| `/answer reload` | Reloads answer settings | `tulparmod.answer.reload` |
| `/chat mute`, `slowmode`, `clear`, `reload`, `help` | Chat management | `tulparmod.admin` |
| `/chatspy` (`networkchat`) | Shows or hides other servers' chat | `tulparmod.chat.spy` |
| `/moderationcore`, `list`, `reload [module]` | Module help and reload | `tulparmod.admin` |
| `/activity` (`events`) | Activity rewards: `info`, `list`, `help`, `admin`, `reload`, `rotate`, `set` | `tulpar.activityrewards.use` |
| `/itemcleanup` (`ic`, `clearitems`, `cleanitems`) | Item cleanup: `now`, `stats`, `toggle`, `reload`, `purge`, `world`, `topchunks`, `debug` | `tulparmod.itemcleanup.admin` |
| `/placeholderscheduler` (`phs`, `placeholdersched`) | Placeholder scheduler: `list`, `run`, `reload` | `tulparmod.placeholderscheduler.admin` |
| `/spectatetour` (`tour`) | Spectator tour: `start`, `next`, `prev`, `stop`, `list`, `current`, `auto` | `tulparmod.spectatetour.use` |

## Permissions

- `tulparmod.admin`: admin commands
- `tulparmod.bypass`: skip chat filters and cooldowns
- `tulparmod.chat.spy`: see other servers' chat
- Every other command has its own node, shown in the table above.

## Renaming and disabling commands

Each module has a commands file under `plugins/TulparModeration/modules/<module>/commands.yml`. Every command has
`name`, `enabled`, `aliases` and `permission`. For example, the vanish commands:

```yaml
commands:
  root:
    name: "vanish"
    enabled: true
    permission: "tulparmod.vanish.use"
    aliases: ["v"]
  history:
    name: "history"
    enabled: false
```

Set `enabled: false` to remove a command and its tab completion and help entry. Restart the server or run the
module's reload command after the change.
