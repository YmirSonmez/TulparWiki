---
title: Placeholders
description: Every Tulpar Duels placeholder for PlaceholderAPI (%tulparduels_...%) and for the platform's {duels_...} tokens, with its meaning and example output.
order: 9
---

# Placeholders

Tulpar Duels answers the same keys in two ways:

- **PlaceholderAPI:** `%tulparduels_<key>%`. Registered only when PlaceholderAPI is installed. Use it in scoreboards,
  chat formats, tab and other plugins that read PlaceholderAPI.
- **Platform tokens:** `{duels_<key>}` in the texts of TulparBootstrap-based menus, messages and the HUD.

Both take the same key. The examples below show the PlaceholderAPI form; for the tokens, replace `%tulparduels_` with
`{duels_` and the final `%` with `}`.

Placeholders about one player answer for the player who reads them. A player whose statistics are not in memory yet
gets the no-data text (`noData` in `modules/stats/messages.yml`). Leaderboard placeholders read the last leaderboard
that was loaded, which is kept for `leaderboardCacheSeconds` (default 60).

## Player

| Placeholder | Meaning | Example output |
|---|---|---|
| `%tulparduels_state%` | What the player is doing: idle, in a duel, watching a match, or in the queue | `idle`, `in a duel`, `watching`, `in the queue` |
| `%tulparduels_in_match%` | Whether the player is in a match right now | `yes`, `no` |
| `%tulparduels_wins%` | Total wins in all modes | `42` |
| `%tulparduels_losses%` | Total losses in all modes | `17` |
| `%tulparduels_kills%` | Total kills in all modes | `58` |
| `%tulparduels_winstreak%` | Current win streak in all modes | `3` |
| `%tulparduels_wins_<mode>%` | Wins in one mode | `%tulparduels_wins_classic%` gives `12` |
| `%tulparduels_elo_<mode>%` | ELO rating in one mode. A player with no ranked fight in the mode has the start rating (`elo.start`, default 1000) | `%tulparduels_elo_classic%` gives `1143` |
| `%tulparduels_rank_<mode>%` | The player's place on the ELO leaderboard of the mode | `%tulparduels_rank_classic%` gives `4`, or the no-rank text when the player is not on the list |
| `%tulparduels_queue_<mode>%` | Number of players waiting in the ranked queue for the mode | `%tulparduels_queue_nodebuff%` gives `3` |

`<mode>` is a mode id: `classic`, `nodebuff`, `sumo` and so on (see [Modes](./modes)). Mode ids may contain underscores.

## Leaderboards

| Placeholder | Meaning | Example output |
|---|---|---|
| `%tulparduels_top_<mode>_<place>_name%` | Name of the player at this place on the ELO leaderboard | `%tulparduels_top_classic_1_name%` gives `Steve` |
| `%tulparduels_top_<mode>_<place>_value%` | The ELO rating of that place | `%tulparduels_top_classic_1_value%` gives `1865` |

`<place>` starts at 1 and goes up to `leaderboardSize` (default 10; the most places the server answers, set in
`modules/stats/config.yml`). A place nobody holds gives the no-data text. The top placeholders are registered when the
server starts, so a larger `leaderboardSize` needs a restart.

## Notes

- Mode ids in placeholders are written as they are in the mode file name, in lower case.
- The example values in the tables are illustrative, not real data.
- The texts `yes`, `no`, `noData`, `noRank` and the state words are in `modules/stats/messages.yml` and can be translated
  (see [Languages](./languages)).
