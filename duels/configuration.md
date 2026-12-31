---
title: Configuration
description: Every Tulpar Duels config file, what it controls, and its most important keys with defaults and ranges.
order: 5
---

# Configuration

All files live in `plugins/TulparDuels/`. The file name is the id of the thing it describes: `modules/match/modes/sumo.yml`
is the mode `sumo`. Run `/duel admin reload` after a change. A value outside its range stops that file from loading and
the error is written to the console; the rest of the plugin keeps working with the last good values.

| File | What it controls |
|---|---|
| `config.yml` | Settings for the whole plugin: the fallback world and the staff permission |
| `notifications.yml` | Staff and Discord notifications (low TPS, corrupt journal, lost loot, ambiguous bet ...) |
| `modules/match/config.yml` | Invitations, cooldowns, default mode, commands allowed in a match, the loot window |
| `modules/match/commands.yml`, `messages.yml`, `hud.yml`, `sounds.yml`, `teams.yml`, `loot.yml` | Command names, texts, the match sidebar and tab, sounds, team names, loot texts |
| `modules/match/modes/<id>.yml` | One mode; see [Modes](./modes) |
| `modules/match/kits/<id>.yml` | One kit; see [Kits](./kits) |
| `modules/arenas/config.yml` | Arena seed, per-tick budgets, TPS guard, rotation |
| `modules/arenas/themes/<id>.yml` | One arena theme; see [Arena themes](./arena-themes) |
| `modules/queue/config.yml` | Ranked queue windows, repeat avoidance, timeouts, queue cooldown |
| `modules/party/config.yml` | Party size and invitations |
| `modules/stats/config.yml` | ELO curve, leagues, leaderboards, rewards, statistics write interval |
| `modules/bets/config.yml` | Money bets: economy, limits, tax, trade window, abuse checks |
| `modules/safety/config.yml` | The state journal: write timeouts, join guard, archive retention |
| `modules/spectate/config.yml` | Spectators: capacity, chat, camera, spectator tools |
| `modules/prefs/`, `modules/admin/`, `modules/arenas/`, `modules/bets/` ... `commands.yml` and `messages.yml` | Command names and every text players see |
| `journal/` | The state journal (do not edit by hand; see [Recovery](./recovery)) |
| `menus/`, `dialogs/` | Menus and dialogs; see [Menus](./menus) |

## config.yml

| Key | Default | Range | Meaning |
|---|---|---|---|
| `returnFallbackWorld` | `''` (the first world) | world name | Where a player goes when the saved place is gone or unsafe after their state is given back |
| `staffPermission` | `tulparduels.admin` | not empty | The permission of staff: staff menus, invisible watching, commands that are not blocked in a match |

## modules/match/config.yml

| Key | Default | Range | Meaning |
|---|---|---|---|
| `inviteSeconds` | `30` | 5 to 600 | How long an invitation stays open |
| `challengeCooldown.duration` | `10s` | duration | How long a player waits after sending an invitation |
| `challengeCooldown.tiers` | `[]` | permission to duration | A shorter wait for a permission; the shortest one a player holds wins |
| `challengeCooldown.bypassPermission` | `''` | permission | Players with it never wait |
| `rematchSeconds` | `60` | 0 to 600 | How long after a duel of two players `/duel rematch` works; `0` turns it off |
| `defaultMode` | `classic` | a mode id | The mode a challenge uses when none is named |
| `disabledWorlds` | `[]` | world names | Worlds in which nobody can challenge or be challenged |
| `commandWhitelist` | `duel forfeit`, `duels forfeit` | commands | Commands players may use during a match |
| `lootWindow.seconds` | `60` | 5 to 600 | Seconds the winner has to pick up the dropped items |
| `lootWindow.saveSeconds` | `1` | 1 to 30 | How often the winner's data is saved while the loot window is open |
| `lootWindow.allowedCommands` | `pv`, `ec`, `enderchest` | commands | Commands the winner may use in the loot window (their own ender chest and vaults only) |

## modules/queue/config.yml

| Key | Default | Range | Meaning |
|---|---|---|---|
| `baseWindow` | `100` | 10 to 2000 | Rating points apart two players may be when the search starts |
| `expandEverySeconds` | `10` | 1 to 300 | Every this many seconds of waiting the window grows |
| `expandStep` | `50` | 1 to 1000 | How many points the window grows each time |
| `maxWindow` | `600` | 10 to 5000 | The window never grows past this |
| `avoidRepeat` | `2` | 0 to 20 | Two players are not paired again after this many fights in a row (0: no limit) |
| `repeatBlockSeconds` | `60` | 0 to 3600 | The repeat rule holds only while both have waited less than this |
| `searchTimeoutSeconds` | `300` | 10 to 7200 | A search with no match is taken out of the queue after this |
| `arenaRetrySeconds` | `5` | 1 to 300 | When no arena is free, the match is tried again after this many seconds |
| `joinCooldown.duration` | `3s` | duration | How long a player waits after joining or leaving the queue |

## modules/party/config.yml

| Key | Default | Range | Meaning |
|---|---|---|---|
| `maxPartySize` | `6` | 2 to 16 | Most players in a party |
| `inviteSeconds` | `60` | 5 to 600 | How long a party invitation stays open |
| `allowUneven` | `false` | true or false | `true`: a party of 3 may fight a party of 2 |

## modules/arenas/config.yml

| Key | Default | Range | Meaning |
|---|---|---|---|
| `baseSeed` | `20260101` | any number | The seed every arena is derived from. Changing it gives every arena built afterwards a new look |
| `maxAttempts` | `8` | 1 to 64 | Seeds tried for one arena before its theme is given up on |
| `restoreBlocksPerTick` | `4000` | 100 to 50000 | Blocks put back per tick after a match. Lower it if restores cost TPS |
| `scanBlocksPerTick` | `40000` | 1000 to 200000 | Blocks compared or built per tick |
| `overflowThreshold` | `20000` | 1000 to 1000000 | More changed blocks than this after a match: the whole arena is compared instead |
| `slowBelowTps` | `18.0` | 5 to 20 | Below this TPS the budgets shrink, staff are told once, and arena rotation stops |
| `minBudgetPercent` | `25` | 1 to 100 | The share of the budgets still used when the server is two TPS under `slowBelowTps` |
| `rotateEverySeconds` | `0` | 0 to 86400 | Every this many seconds one idle arena gets a new look. `0` turns it off |

## modules/stats/config.yml

| Key | Default | Range | Meaning |
|---|---|---|---|
| `elo.start` | `1000` | 100 to 5000 | Rating of a player's first ranked fight in a mode |
| `elo.floor` | `100` | 0 to 5000 | Nobody drops below this |
| `elo.provisionalGames` | `10` | 0 to 200 | Fights before the rating settles |
| `elo.provisionalK` | `40` | 1 to 100 | How far one fight moves a rating before it settles |
| `elo.k` | `24` | 1 to 100 | How far one fight moves a settled rating |
| `elo.highRating` | `1800` | 0 to 5000 | From this rating on, ratings move by `elo.highK` |
| `elo.highK` | `12` | 1 to 100 | The movement at the top |
| `elo.minGain` | `1` | 0 to 20 | A won fight always gives at least this much |
| `elo.tiers` | Bronze, Silver, Gold, Platinum and up | list, at least 1 | Leagues by rating, lowest first; each has `min`, `name` and `color` |
| `leaderboardCacheSeconds` | `60` | 1 to 3600 | How long a leaderboard is kept before it is read again |
| `leaderboardSize` | `10` | 3 to 100 | Places on a leaderboard and in the `top_` placeholders. A larger number needs a restart |
| `rewards.win` | `[]` | action list | Runs for the winner of every ranked match |
| `rewards.streak` | `{}` | win count to action list | Runs when a ranked win makes the streak exactly this long |
| `matchLogFlushMinutes` | `15` | 1 to 1440 | Minutes between writes of the match history to the database |

## modules/bets/config.yml

| Key | Default | Range | Meaning |
|---|---|---|---|
| `economy` | `vault` | `vault`, `tulpar`, `tulpar:<currency>`, `coinsengine:<currency>` ... | The economy bets are paid in |
| `minMoney`, `maxMoney` | `100`, `1000000` | 1 to 10^12 | The least and most a player can stake |
| `taxPercent` | `5.0` | 0 to 50 | Share of the pool kept back from the winner. Items are never taxed |
| `maxItemStacks` | `9` | 1 to 16 | Most stacks of items in one bet |
| `tradeSeconds` | `90` | 15 to 600 | Seconds to put items in the trade screen; when the time is up the duel is called off |
| `allowedModes` | `[]` | mode ids | Modes bets may be played in; empty means every mode. Bets never reach a ranked match |
| `sameIpBlocked` | `true` | true or false | Two players from the same address cannot bet against each other |
| `pairMaxBets`, `pairWindowMinutes` | `3`, `30` | 0 to 100, 1 to 10080 | Most paid bets between the same two players in the window |
| `lopsidedAfter` | `3` | 0 to 100 | Staff are told when one player wins this many paid bets in a row against the same opponent |
| `logFlushMinutes` | `10` | 1 to 1440 | Minutes between writes of settled bets to the database |

## modules/safety/config.yml

| Key | Default | Range | Meaning |
|---|---|---|---|
| `armTimeoutMs` | `2000` | 100 to 30000 | Milliseconds the journal may take to save the players' states before the match is called off |
| `maxStateBytes` | `1048576` | 65536 to 16777216 | Largest saved state. A bigger one keeps its player out of matches. Needs a restart |
| `archiveRetentionDays` | `30` | 1 to 3650 | Days finished journal files stay in `archive/` |
| `joinGuardSeconds` | `20` | 1 to 120 | Seconds a player is held while their saved state is given back after joining |
| `staleAfterHours` | `24` | 1 to 8760 | A saved state older than this is given back, and staff get a `staleRestore` notice |
| `auditFlushMinutes` | `10` | 1 to 1440 | Minutes between writes of the safety audit to the database |

## modules/spectate/config.yml

| Key | Default | Range | Meaning |
|---|---|---|---|
| `maxPerMatch` | `40` | 0 to 500 | Most spectators one match takes (0: no limit). Invisible staff do not count |
| `chat` | `ISOLATED` | `ISOLATED`, `SHARED_WITH_MATCH`, `GLOBAL` | Who hears a spectator's chat |
| `follow.distance`, `follow.height` | `4.5`, `1.5` | 1 to 16, 0 to 8 | Camera position behind and above the followed player |
| `follow.smoothing` | `0.45` | 0.05 to 1 | How far the camera moves toward its place at each step |
| `flySpeeds`, `startSpeed` | `0.5, 1, 2, 4`, `1` | multiples of flying speed | The speeds the speed tool cycles through |
| `tools` | compass, and the rest of the spectator tools | slot 0 to 8 | The hotbar tools and what each click does |

## notifications.yml

`events` holds one entry per notification (`tpsLow`, `journalCorrupt`, `lootLostItems`, `betAmbiguous`, `staleRestore` ...).
Each one has `enabled` and `channels` (`staff`, `system`, `discord`) and its in-game text. A missing entry is added
on the next update.
