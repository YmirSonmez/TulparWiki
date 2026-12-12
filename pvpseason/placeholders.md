---
title: Placeholders
description: PlaceholderAPI placeholders of Tulpar PvP Season with their meaning and example output.
order: 6
---

# Placeholders

The plugin registers `%tulparpvpseason_<token>%` with PlaceholderAPI. Other plugins (TAB, holograms, scoreboards) can use
the same tokens. The same tokens are available as `{token}` inside the plugin's own messages.

| Placeholder | Meaning | Example output |
|---|---|---|
| `%tulparpvpseason_mode%` | Current mode of the player | `Mace` |
| `%tulparpvpseason_kit%` | Kit in use | `Knight` |
| `%tulparpvpseason_streak%` | Current kill streak | `4` |
| `%tulparpvpseason_points%` | Season points | `412` |
| `%tulparpvpseason_kills%` | Season kills | `21` |
| `%tulparpvpseason_deaths%` | Season deaths | `9` |
| `%tulparpvpseason_assists%` | Season assists | `6` |
| `%tulparpvpseason_kdr%` | Kill/death ratio | `2.33` |
| `%tulparpvpseason_best_streak%` | Best streak this season | `11` |
| `%tulparpvpseason_rank%` | Rank on the season leaderboard | `7` |
| `%tulparpvpseason_season%` | Season number | `2` |
| `%tulparpvpseason_season_name%` | Season name | `2. Sezon` |
| `%tulparpvpseason_season_ends%` | Time left in the season | `3 d 4 h` |
| `%tulparpvpseason_event%` | Running event, or `-` | `Hill` |
| `%tulparpvpseason_online%` | Players the viewer can see | `34` |
| `%tulparpvpseason_elo%` | ELO in the current mode | `1240` |
| `%tulparpvpseason_elo_peak%` | Highest ELO reached | `1305` |
| `%tulparpvpseason_elo_games%` | Ranked games played | `48` |
| `%tulparpvpseason_elo_tier%` | ELO tier name | `Gold` |
| `%tulparpvpseason_elo_badge%` | ELO badge in chat and tab | `[1240]` |
| `%tulparpvpseason_pit_*%` | Pit progress, for example `pit_gold` | `1250` |

Example output above is illustrative; the real values come from the player's season.
