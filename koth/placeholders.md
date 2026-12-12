---
title: Placeholders
description: Every PlaceholderAPI placeholder of Tulpar Koth, with its meaning and an example output.
order: 8
---

# Placeholders

Placeholders are read with PlaceholderAPI, prefix `tulparkoth`. Every one can be read from any thread.

## The running koth

| Placeholder | Meaning | Example |
|---|---|---|
| `%tulparkoth_running%` | `true` while a koth runs | `true` |
| `%tulparkoth_name%` | Display name | `Koth KAP` |
| `%tulparkoth_mode%` | `CAPTURE` or `SCORE` | `CAPTURE` |
| `%tulparkoth_capturer%` | Player holding the zone (empty if nobody) | `Steve` |
| `%tulparkoth_time_left%` | Time left in long form, `no limit` without a time limit | `12 min 4 s` |
| `%tulparkoth_time_left_short%` | Time left in short form | `12min 4s` |
| `%tulparkoth_capture_left%` | Seconds the holder still needs to win (CAPTURE) | `1min 30s` |
| `%tulparkoth_zone%` | Where the zone is | `120, 64, -30` |
| `%tulparkoth_players%` | Players inside the arena | `7` |
| `%tulparkoth_contested%` | `true` while two or more players are in the zone | `false` |

## Next start

| Placeholder | Meaning |
|---|---|
| `%tulparkoth_next_<koth>%` | Time until the koth starts, e.g. `%tulparkoth_next_kap%` |

## Wins

| Placeholder | Meaning |
|---|---|
| `%tulparkoth_wins%` | The player's wins in all koths |
| `%tulparkoth_wins_<koth>%` | The player's wins in one koth |
| `%tulparkoth_top_<n>_name%` | Name of the player at place `n` overall |
| `%tulparkoth_top_<n>_wins%` | Their wins overall |
| `%tulparkoth_top_<koth>_<n>_name%` | Name at place `n` in one koth |
| `%tulparkoth_top_<koth>_<n>_wins%` | Their wins in that koth |

`<n>` is 1, 2, 3 and so on. A place nobody holds shows nothing.
