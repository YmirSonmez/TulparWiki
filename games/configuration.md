---
title: Configuration
description: The configuration files of Tulpar Games, what each controls, and its most important keys with their defaults.
order: 3
---

# Configuration

Every key is the name of a field in the plugin's configuration record. Defaults are the values the plugin writes on
first start. Edit the files, then run `/tg reload` (or restart).

## Files

| File | Controls |
|---|---|
| `plugins/TulparGames/config.yml` | Module switches, default economy, chat reaction time |
| `plugins/TulparGames/commands.yml` | Names, aliases, permissions and descriptions of `/tulpargames` and its subcommands |
| `plugins/TulparGames/messages.yml` | Texts of `/tg` (lists, stats, leaderboard, admin results) |
| `plugins/TulparGames/shared-messages.yml` | Texts shared by all games (bets, duels, ignore list, the announcement switches of `/preferences`) |
| `plugins/TulparGames/modules/chat/config.yml` | Chat games: round timing, reward per game, question banks, word lists, prompts |
| `plugins/TulparGames/modules/math/config.yml` | Math rounds: operators, operand range, prompts |
| `plugins/TulparGames/modules/objective/config.yml` | Hunt, mine, place, fish, eat, craft and competition rounds |
| `plugins/TulparGames/modules/jackpot/config.yml` | Jackpot limits, house edge, scheduled draw |
| `plugins/TulparGames/modules/coinflip/config.yml` | Coin flip limits and house edge |
| `plugins/TulparGames/modules/diceduel/config.yml` | Dice duel limits and house edge |
| `plugins/TulparGames/modules/slots/config.yml` | Slot limits, partial-match payout, symbols |
| `plugins/TulparGames/modules/*/gui.yml`, `messages.yml` | Menu settings and texts of each money game |
| `plugins/TulparGames/menus/` | The menu files (see [menus](./menus)) |

## config.yml

| Key | Default | Meaning |
|---|---|---|
| `modules` | every module on | Map of module name to `true` or `false`; `/tg admin toggle` edits it |
| `defaultCurrency` | `vault` | Economy used when a game does not set its own currency; also accepts `coinsengine:<currency id>` |
| `chatGameMinReactionMs` | `400` | Answers faster than this many milliseconds after a question are not accepted |

## Jackpot (modules/jackpot/config.yml)

| Key | Default | Range | Meaning |
|---|---|---|---|
| `currency` | empty | - | Empty uses `defaultCurrency` |
| `minContribution` | `10.0` | - | Smallest amount a player can add to the pot |
| `maxContribution` | `100000.0` | - | Largest amount a player can add to the pot |
| `houseEdgePercent` | `5.0` | 0-100 | Share of the pot kept before the winner is paid |
| `scheduledDrawCron` | `0 0 20 * * ?` | Quartz cron | When the server-wide draw runs (default every day at 20:00) |
| `minParticipants` | `2` | - | Fewest distinct players needed for a scheduled draw |
| `announcementLeadSeconds` | `1800, 900, 300, 60, 30, 10` | - | Countdown announcements before the draw |
| `joinCooldownSeconds` | `3` | - | Pause between two join attempts by one player |
| `minJoinBroadcastAmount` | `1000.0` | - | Smaller joins are not announced in chat |

## Coin flip and dice duel (modules/coinflip/config.yml, modules/diceduel/config.yml)

| Key | Default | Meaning |
|---|---|---|
| `currency` | empty | Empty uses `defaultCurrency` |
| `minBet` | `10.0` | Smallest wager |
| `maxBet` | `50000.0` | Largest wager |
| `houseEdgePercent` | `5.0` | Share of the combined pot kept before the winner is paid |
| `inviteTtlSeconds` | `60` | How long a challenge stays open |

The coin flip also has `minBroadcastAmount` (default `1000.0`): smaller duels are not announced in chat.

## Slots (modules/slots/config.yml)

| Key | Default | Meaning |
|---|---|---|
| `currency` | empty | Empty uses `defaultCurrency` |
| `minBet` | `10.0` | Smallest bet |
| `maxBet` | `1000000.0` | Largest bet |
| `partialMatchFactor` | `0.2` | Share of a symbol's 3-of-a-kind multiplier paid when two of three reels match (0-1) |
| `symbols` | built-in list | Each symbol has `symbol`, `weight`, `multiplier` and `material` |

## Chat games (modules/chat/config.yml)

The round settings come from the shared round configuration. The most useful keys:

| Key | Default | Meaning |
|---|---|---|
| `intervalSeconds` | `300` | How often a new round is broadcast |
| `minOnlinePlayers` | `0` | Timed rounds start only with this many players online; `0` means always |
| `roundDurationSeconds` | `60` | How long a round stays open |
| `roundExpiredMessage` | (see file) | Broadcast when nobody answers; `{answers}` lists the accepted answers |
| `winBroadcast` | (see file) | Broadcast on a win; `{player}` and `{reward}` |
| `types.<game id>.enabled` | `true` | Switches one chat game on or off |
| `types.<game id>.reward` | per game, e.g. `50.0` for trivia | Money reward for a correct answer |
| `types.<game id>.durationSeconds` | `0` (use the round default) | Per-game round length |
| `types.<game id>.rewardCommands` | `[]` (trivia: a diamond) | Extra commands for the winner; `{player}` is replaced |
| `questionBanks.<game id>` | built in | Question lists for trivia, geography, true or false, riddle, emoji, click-here and hover-word |

Example: switching off riddles and changing trivia's reward:

```yaml
types:
  riddle:
    enabled: false
  trivia:
    reward: 75.0
```
