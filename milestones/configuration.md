---
title: Configuration
description: The config files of Tulpar Milestones and their main settings, with the real defaults.
order: 3
---

# Configuration

All files are in `plugins/TulparMilestones/`.

| File | Controls |
|---|---|
| `config.yml` | Locked worlds, contribution menu, cooldown, flush intervals, boss bars, titles, sounds |
| `messages.yml` | Every player-facing text (chat, action bar, titles, boss bars, durations, statuses) |
| `commands.yml` | `/milestone` and its admin commands: name, enabled, aliases, permission |
| `notifications.yml` | Staff and Discord messages: stage completed, reset scheduled, reset done, reset failed, admin change |
| `chains/<id>.yml` | One goal per file; the file name is the goal id (letters, digits, `_`, `-`) |
| `menus/` | The menus (see [menus](./menus)) |
| `data/state.yml` | Saved progress. Written by the plugin; do not edit by hand |

## config.yml

| Key | Default | Range | Meaning |
|---|---|---|---|
| `lockedWorlds` | `world_nether`, `world_the_end` | | Worlds locked from the start, until a stage's `WORLD_UNLOCK` names them |
| `allowContributeFromProgressMenu` | `true` | | Clicking a chain in `/milestone` opens its contribution menu |
| `contributionCooldownMillis` | `750` | 0 to 60000 | Shortest wait between two contributions of one player |
| `contributionsFlushMinutes` | `10` | 1 to 60 | Minutes between two writes of contribution scores to the database |
| `logFlushMinutes` | `15` | 1 to 60 | Minutes between two writes of the contribution log |
| `feedback.countdownBossBar` | `true` | | Boss bar counting down a pending world reset |
| `feedback.progressBossBar` | `false` | | Boss bar with each running chain's progress (while no reset is pending) |
| `feedback.progressAnnouncePercents` | `25, 50, 75, 90` | 1 to 99 | Progress percentages announced once to the server |
| `feedback.stageCompletedTitle` | `true` | | Title for every online player when a stage completes |
| `feedback.progressActionBar` | `true` | | The contributor's action bar shows the objective's progress |

## Chain file (`chains/<id>.yml`)

| Key | Meaning |
|---|---|
| `displayName` | The name players read |
| `icon` | The item shown for the chain in `/milestone` |
| `startsAt`, `endsAt` | Optional window (server time zone, e.g. `2026-12-01T18:00`) |
| `onExpire` | `KEEP_PROGRESS` (frozen) or `CLEAR_PROGRESS` (the running stage starts over) |
| `stages` | Ordered list; each stage has `id`, `displayName`, `requiredObjectives` (0 = all), `objectives`, `onComplete`, `contributionRewards` |
| `repeatable`, `resetCountdown`, `countdownReminders` | Stage options for repeating world resets |

Objective keys: `id`, `displayName`, `icon`, `type`, `amount`, `economy` (DONATE), `materials` (or `#tag`), `entities` (KILL),
`world`, `station`. Actions: `WORLD_UNLOCK`, `WORLD_RESET`, `BROADCAST`, `COMMAND_LIST`, `PERMISSION_GRANT`. Details and
examples are in [chains](./chains).

A file with an error (a missing material, a duplicate id, a reset world that equals the safe world) is reported in the
console with its file and line. That chain is not loaded until the file is fixed and reloaded.
