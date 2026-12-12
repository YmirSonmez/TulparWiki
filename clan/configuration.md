---
title: Configuration
description: The config files of Tulpar Clan and their important keys.
---

# Configuration

Files live under `plugins/TulparClan/`.

| File | Controls |
|---|---|
| `config.yml` | Module switches (`modules.<name>.enabled`), persistence flush times, the command definitions |
| `messages.yml` | Every player message (Turkish source, English included) |
| `menus/*.yml` | Every menu (dashboard, members, bank, homes, war, and more) |
| `modules/core/config.yml` | Clan names and tags, member cap, invites, creation fee and requirements, leave cooldown |
| `modules/bank/config.yml` | Vault provider, deposits, withdrawals, bank limit, history size, roles |
| `modules/upkeep/config.yml` | Daily upkeep cost, grace days, warnings |
| `modules/upgrades/config.yml` | Upgrade levels and prices (home slots, bank limit, member cap, ally limit, banner) |
| `modules/war/config.yml` | Clan war schedule, match length, points, playoff |

## Important keys: war

| Key | Default | Meaning |
|---|---|---|
| `enabled` | `false` | Turns the war league on |
| `matchDurationSeconds` | `600` | Length of a league match |
| `winPoints` / `drawPoints` / `lossPoints` | `3` / `1` / `0` | League points |
| `playoffClanCount` | `4` | Clans in the playoff |
| `playoffThirdPlaceMatch` | `false` | Play a third-place match |
| `strictWarDays` | `true` | Never place a match outside the war windows |
| `playoff.semifinalDay` / `semifinalTime` | Saturday / `20:00` | Semi-finals |
| `playoff.finalDay` / `finalTime` | Sunday / `21:00` | Final |
| `playoff.finalDurationSeconds` | `900` | Length of the final |

The war windows (`matchWindows`) default to Tuesday, Thursday and Saturday, 20:00 to 23:00, in `rotationTimeZone`
(`Europe/Istanbul` by default).

## Important keys: core and bank

| Key | Default | Meaning |
|---|---|---|
| `defaultMemberCap` | `20` | Members per clan before upgrades |
| `inviteExpiryMinutes` | `30` | Invite lifetime |
| `minNameLength` / `maxNameLength` | `3` / `32` | Clan name length |
| `minTagLength` / `maxTagLength` | `2` / `8` | Clan tag length |
| `providerId` (bank) | `vault` | Economy provider |
| `allowNegativeBalance` (bank) | `false` | Bank cannot go below zero |
