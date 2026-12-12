---
title: Configuration
description: Every TulparDelivery config file and its important keys, with the real defaults.
order: 2
---

# Configuration

All files are in `plugins/TulparDelivery/`. Run `/delivery admin reload` after an edit.

## config.yml

| Key | Default | Range | Meaning |
|---|---|---|---|
| `autoStart` | `true` | | When a season ends, the next one starts by itself |
| `order` | `SEQUENCE` | `SEQUENCE`, `RANDOM` | How the next profile is chosen |
| `profiles` | empty | profile ids | Profiles the rotation uses. Empty means every file in `profiles/` |
| `breakBetween` | `12h` | 0s or more | Pause between two seasons. `0s` starts the next one at once |
| `startTime` | empty | empty or `HH:MM` | Season starts only at this time of day (server time zone) |
| `standingsEvery` | `1d` | 0s, or 10m or more | How often standings are announced. `0s` means never |
| `standingsSize` | `5` | 1 to 15 | Places shown in each category in announcements |
| `endingReminders` | `1h`, `10m` | each above 0s | Reminders before the end. Empty means none |
| `premiumPermission` | `tulpardelivery.premium` | | Permission that receives premium tier rewards. Empty means nobody |
| `plainItemsOnly` | `true` | | Only items without a custom name, lore or model count |
| `progressFlushMinutes` | `10` | 1 to 60 | Minutes between writes of online players' points to the database |

## messages.yml

Every chat message, announcement, Discord table and time unit. Keep every `{token}` in place. The main keys:

| Key | Meaning |
|---|---|
| `longUnits`, `shortUnits` | Time units for menus, chat and `ends_in` placeholders |
| `statuses` | `running`, `paused`, `idle` texts |
| `seasonStarted`, `seasonEnded`, `standings`, `endingReminder` | Announcements |
| `chatTable`, `discordTable` | Ranking tables. Each has the category heading, the line format and medals |
| `deliveredHead`, `deliveredLine` | The delivery receipt |
| `tierReady`, `tierClaimed`, `tierNotReached` | Tier messages |

## commands.yml

Each command has `name`, `enabled`, `aliases` and `permission`. See [commands](./commands).

## notifications.yml

Discord and staff events:

| Event | Goes to | Content |
|---|---|---|
| `seasonStarted` | `events` channel | Profile, categories, end time |
| `standings` | `events` channel | The ranking table |
| `seasonEnded` | `events` channel | Final table |
| `adminChange` | `staff` channel | Who changed what |

The channels are defined in TulparBootstrap's `channels.yml`.

## database.yml

The database connection. TulparDelivery keeps two tables: the points (`delivery_progress`) and the pending
rewards (`tulpar_pending_reward`, shared with the platform). The module needs a database and does not start without one.

## data/season.yml

Where the season stands: its number, profile, phase, times and the next profile. The plugin writes this file.
Do not edit it by hand while the server is running.

## profiles/&lt;id>.yml

The season types. See [seasons](./seasons) for the full format.
