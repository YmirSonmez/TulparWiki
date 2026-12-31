---
title: Commands
description: Every Tulpar Duels command, what it does and its permission, plus how to rename or turn off a command.
order: 1
---

# Commands

The root command is `/duel`, with the alias `/duels`. Typed alone, it opens the main menu. Every subcommand that is
missing an argument or has a wrong one answers with its own usage line, and the tab key completes the arguments:
player names, mode and kit ids, and the words the command accepts.

Two permissions decide what a player can use:

| Permission | Default | Covers |
|---|---|---|
| `tulparduels.use` | everyone | Every player command of `/duel` |
| `tulparduels.admin` | operators | Every command under `/duel admin`, staff menus, watching matches invisibly |

## Player commands

| Command | What it does | Permission |
|---|---|---|
| `/duel` | Opens the main menu | `tulparduels.use` |
| `/duel challenge <player> [mode] [kit]` | Sends a duel invitation. Without a mode, the default mode (`classic`) is used | `tulparduels.use` |
| `/duel accept`, `/duel deny` | Answers the invitation you received | `tulparduels.use` |
| `/duel cancel` | Takes back the invitation you sent | `tulparduels.use` |
| `/duel rematch` | Plays your last duel again with the same settings, within a minute of its end | `tulparduels.use` |
| `/duel forfeit` | Gives up the match you are in | `tulparduels.use` |
| `/duel leave` | Stops spectating a match | `tulparduels.use` |
| `/duel queue join`, `/duel queue leave`, `/duel queue menu` | Joins or leaves the ranked queue, or opens the queue menu | `tulparduels.use` |
| `/duel spectate <player or match>` | Watches a live match | `tulparduels.use` |
| `/duel stats [player] [mode]` | Shows the numbers of a player (yours without a name), all modes or one | `tulparduels.use` |
| `/duel history [player] [page]` | Shows the matches of a player, newest first | `tulparduels.use` |
| `/duel top [mode] [ranking]` | Shows the leaderboard of a mode by elo, wins, kills or streak | `tulparduels.use` |
| `/duel invites on`, `off`, `toggle` | Lets players invite you, or stops it | `tulparduels.use` |
| `/duel settings` | Opens your settings | `tulparduels.use` |
| `/duel profile` | Opens your profile | `tulparduels.use` |
| `/duel kit layout <kit>` | Rearranges the items of a kit for your own use | `tulparduels.use` |
| `/duel claims` | Collects items that could not be delivered to you | `tulparduels.use` |
| `/duel bet money <amount>`, `/duel bet clear`, `/duel bet menu`, `/duel bet counter` | Sets a money bet for your next duel, clears it, opens the bet menu, or opens the bet counter | `tulparduels.use` |
| `/duel party invite <player>`, `accept`, `deny`, `leave`, `kick <player>`, `promote <player>`, `disband`, `list` | Party management | `tulparduels.use` |
| `/duel party chat [on or off]` | Party chat | `tulparduels.use` |
| `/duel party menu` | Opens the party menu | `tulparduels.use` |
| `/duel party split [random, balanced or manual]`, `/duel party ffa` | Starts a team fight from your party, or a free-for-all | `tulparduels.use` |

## Staff commands

| Command | What it does | Permission |
|---|---|---|
| `/duel admin` | Opens the staff menu | `tulparduels.admin` |
| `/duel admin help`, `/duel admin reload` | Shows the staff help, or reads the settings files again | `tulparduels.admin` |
| `/duel admin match list`, `info <match>`, `end <match>`, `void <match>` | Lists live matches; `end` ends one as a draw; `void` cancels it (everybody gets their items back, bets are refunded, no ELO changes) | `tulparduels.admin` |
| `/duel admin arena list`, `check`, `test`, `stop`, `info`, `regen`, `retire`, `tp`, `pool`, `rebuildworld` | Arena pool: check a theme, test one, see or rebuild arenas. `regen`, `retire` and `rebuildworld` only touch idle arenas | `tulparduels.admin` |
| `/duel admin spectate <match>` | Watches a match invisibly | `tulparduels.admin` |
| `/duel admin journal list`, `inspect`, `restore`, `quarantine`, `export`, `purge`, `selftest` | The player-state journal; see [Recovery](./recovery) | `tulparduels.admin` |
| `/duel admin bets list`, `menu`, `resolve <bet> <refund, pay or done> [player]` | Ambiguous bets; see [Recovery](./recovery) | `tulparduels.admin` |
| `/duel admin stats reset <player> [mode]`, `stats set <player> <mode> <stat> <number>` | Corrects statistics (`elo`, `wins`, `losses`, `draws`, `kills`, `deaths`) | `tulparduels.admin` |
| `/duel admin kit create <id>`, `edit <kit>`, `delete <kit> confirm`, `list` | The kit editor; see [Kits](./kits) | `tulparduels.admin` |
| `/duel admin perf` | TPS, arena budgets, arena pools and the duration of the last jobs | `tulparduels.admin` |

## Renaming and disabling commands

Each command group has its own file in `plugins/TulparDuels/modules/<module>/commands.yml`:

| File | Holds |
|---|---|
| `modules/match/commands.yml` | `challenge`, `accept`, `deny`, `cancel`, `forfeit` |
| `modules/queue/commands.yml` | `queue` and its words |
| `modules/spectate/commands.yml` | `spectate`, `leave` and the staff spectate command |
| `modules/stats/commands.yml` | `stats`, `history`, `top` |
| `modules/party/commands.yml` | `party` and its subcommands |
| `modules/prefs/commands.yml` | `invites`, `settings`, `profile`, `kit layout` |
| `modules/bets/commands.yml` | `bet` and its subcommands; the words `refund`, `pay`, `done` |
| `modules/safety/commands.yml` | The root `/duel` (name and aliases), `claims`, `help`, the journal commands |
| `modules/admin/commands.yml` | The staff commands under `/duel admin` |
| `modules/arenas/commands.yml` | The `arena` group of `/duel admin` |

Each entry has the same keys: `name` (the word typed), `enabled` (`false` removes the command), `aliases` (more words
for the same command), `permission`, and `description` (the help line). For example, to rename the challenge command to
`/duel fight` and give it a short alias, and to turn off the top list:

```yaml
# plugins/TulparDuels/modules/match/commands.yml
challenge:
  name: fight
  enabled: true
  aliases: [f]
  permission: tulparduels.use
  description: "Sends a duel invitation"
```

```yaml
# plugins/TulparDuels/modules/stats/commands.yml
top:
  name: top
  enabled: false
```

The root command's name and aliases live in `modules/safety/commands.yml` under `root`; by default the root is `duel` with
the alias `duels`. After you edit a file, run `/duel admin reload`. Keep the names lower case and do not use a space in
them. The help list and the usage lines are built from these entries, so they follow your renames automatically.
