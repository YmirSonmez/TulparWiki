---
title: Commands
description: Every Tulpar Bans command, what it does and its permission, plus how to rename or turn off a command.
order: 1
---

# Commands

Punishment commands are top-level (`/ban`, `/mute`, ...). The dashboard, search and profile screens are under
`/tulparbans`. Trials are under `/trial`. Every command tab-completes its player names and durations, and a wrong or
missing argument answers with that command's own usage line.

## Permissions

| Permission | Default | Covers |
|---|---|---|
| `tulparbans.use` | operators | Every punishment command, `/tulparbans`, `/history`, `/staffhistory` |
| `tulparbans.use.perm` | operators | Permanent bans and mutes (the suffix added to a command's permission) |
| `tulparbans.use.hour`, `.day`, `.week`, `.month` | operators | Bans and mutes up to 1 hour, 1 day, 7 days, 30 days |
| `tulparbans.use.viewip` | operators | See a target's IP address on the profile screen |
| `tulparbans.use.viewlinked` | operators | See a target's linked accounts on the profile screen |
| `tulparbans.trial.vote` | operators | Vote in trials, `/trial info`, `/trial list` |
| `tulparbans.admin` | operators | `/tulparbans reload`, `/trial start`, `/trial cancel`, `/trial extend`, `/trial history` |

## Punishment commands

| Command | What it does | Permission |
|---|---|---|
| `/ban <player> [duration] [reason]` | Bans the player. Omit the duration for a permanent ban | `tulparbans.use` |
| `/ipban <player> [duration] [reason]` | Bans the player's last IP address | `tulparbans.use` |
| `/unban <player> [reason]` | Lifts the active ban or IP ban | `tulparbans.use` |
| `/mute <player> [duration] [reason]` | Mutes the player | `tulparbans.use` |
| `/ipmute <player> [duration] [reason]` | Mutes the player's last IP address | `tulparbans.use` |
| `/unmute <player> [reason]` | Lifts the active mute or IP mute | `tulparbans.use` |
| `/kick <player> [reason]` | Removes the player from the server | `tulparbans.use` |
| `/warn <player> [reason]` | Records a warning | `tulparbans.use` |
| `/history <player>` | Opens the player's punishment history | `tulparbans.use` |
| `/staffhistory <player>` | Opens a staff member's issue and revoke history | `tulparbans.use` |

Permanent punishments and long durations also need the matching suffix permission (see the table above).

## Dashboard commands

| Command | What it does | Permission |
|---|---|---|
| `/tulparbans` | Opens the dashboard | `tulparbans.use` |
| `/tulparbans search <query>` | Finds a player by name | `tulparbans.use` |
| `/tulparbans active` | Opens every active punishment | `tulparbans.use` |
| `/tulparbans history <player>` | Opens a player's history | `tulparbans.use` |
| `/tulparbans profile <player>` | Opens a player's profile | `tulparbans.use` |
| `/tulparbans wizard <player>` | Opens the punishment wizard for a player | `tulparbans.use` |
| `/tulparbans reload` | Reloads every TulparBans module; works from the console too | `tulparbans.admin` |

## Trial commands

| Command | What it does | Permission |
|---|---|---|
| `/trial start <player> [duration] [reason]` | Opens a trial with a voting window | `tulparbans.admin` |
| `/trial vote <player> guilty\|notguilty` | Casts a vote in an open trial | `tulparbans.trial.vote` |
| `/trial info <player>` | Shows the status of a trial | `tulparbans.trial.vote` |
| `/trial list` | Lists open trials | `tulparbans.trial.vote` |
| `/trial cancel <player>` | Cancels an open trial | `tulparbans.admin` |
| `/trial extend <player> <duration>` | Adds time to a voting trial | `tulparbans.admin` |
| `/trial history <player>` | Shows a player's past trials | `tulparbans.admin` |

## Renaming and disabling commands

Each command group has its own commands file under `plugins/TulparBans/modules/`:
`punishment/commands.yml`, `trial/commands.yml`, `audit/commands.yml`, `gui/commands.yml`. Every command has the same fields:

```yaml
ban:
  enabled: true
  name: "ban"
  description: "Oyuncuyu ağdan yasaklar"
  permission: "tulparbans.use"
```

Change `name` to rename it, set `enabled: false` to remove it from the server and from tab completion, and edit
`permission` to point it at a different node. Run `/tulparbans reload` afterwards.
