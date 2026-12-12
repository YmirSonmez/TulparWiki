---
title: Configuration
description: Every Tulpar Bans config file, what it controls, and its most important keys with defaults.
order: 2
---

# Configuration

All files live in `plugins/TulparBans/`. Run `/tulparbans reload` after a change. A value outside its allowed range stops
that file from loading and the error is written to the console; the rest of the plugin keeps working with the last good
values.

| File | What it controls |
|---|---|
| `database.yml` | SQLite (default) or MySQL / MariaDB connection |
| `notifications.yml` | Staff and Discord notifications for issued, revoked and expired punishments |
| `modules/core/config.yml` | Recently joined names kept for tab completion |
| `modules/punishment/config.yml` | Permission suffixes for durations, muted-player command block list, profile permissions |
| `modules/punishment/commands.yml`, `messages.yml` | Command names and every punishment text |
| `modules/punishment/violations.yml` | Chat filter ladders: which filters punish, their windows and steps |
| `modules/sync/config.yml` | Network channel for punishment changes, database catch-up interval |
| `modules/announcement/announcements.yml` | Public announcement templates per punishment type and the announcement channel |
| `modules/identity/join-alert.yml` | Staff alert on join for players with linked accounts |
| `modules/trial/config.yml` | Trial voting window, guilty threshold, verdict punishment |
| `modules/trial/arena.yml` | Optional courtroom display for trials (off by default) |
| `modules/audit/config.yml` | Audit trail history size and database write interval |
| `modules/gui/config.yml`, `commands.yml` | Dashboard and its commands |
| `menus/` | Dashboard, punishment, profile, search, trial and audit menus |

## modules/punishment/config.yml

| Key | Default | Meaning |
|---|---|---|
| `permanentPermissionSuffix` | `perm` | Suffix added to a ban or mute command's permission for a permanent punishment |
| `durationPermissionSuffixes` | `1h: hour`, `1d: day`, `7d: week`, `30d: month` | Duration bands; a punishment needs the suffix of every band that covers its length |
| `mutedBlockedCommands` | `msg`, `tell`, `w`, `r`, `reply`, ... | Commands a muted player cannot use |

## modules/sync/config.yml

| Key | Default | Meaning |
|---|---|---|
| `punishmentChannel` | `tulparbans:punishment-events` | Network channel for issue, revoke and expiry messages |
| `reconciliationIntervalSeconds` | `15` | How often the database catch-up runs |

## modules/trial/config.yml

| Key | Default | Meaning |
|---|---|---|
| `votingDurationMillis` | `300000` (5 minutes) | How long voting stays open |
| `adminWindowDurationMillis` | `120000` (2 minutes) | Time a guilty verdict waits for a staff cancel |
| `guiltyRatioThreshold` | `0.66` | Share of cast votes needed to convict |
| `minParticipationWeight` | `3` | Minimum votes for a verdict to count |
| `verdictPunishmentType` | `MUTE` | Punishment applied to a guilty target |
| `verdictDurationMillis` | `3600000` (1 hour) | Length of that punishment; `0` means permanent |
| `historyLimit` | `10` | Past trials shown by `/trial history` |

## modules/punishment/violations.yml

Each filter (`blacklist`, `flood`, `whitelist`, `caps`, `syntax`) has `enabled`, `window`, `silent` and `steps`. A step
is `count`, `type` and an optional `duration`. The count of earlier violations from that filter inside the window picks
the highest step reached.

Defaults: `blacklist` and `whitelist` are enabled with a 24-hour window, `flood` with 1 hour. `caps` and `syntax` are off.

## modules/announcement/announcements.yml

| Key | Default | Meaning |
|---|---|---|
| `enabled` | `true` | Master switch for public announcements |
| `announcementChannel` | `tulparbans:announcements` | Network channel for rendered announcements |
| `templates.<TYPE>.chatMessage` | per type | Chat line for BAN, IP_BAN, MUTE, IP_MUTE, KICK and WARN |
