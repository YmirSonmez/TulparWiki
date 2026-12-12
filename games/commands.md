---
title: Commands
description: Every Tulpar Games command, its permission, and how to rename or switch it off.
order: 2
---

# Commands

## Player commands

| Command | What it does | Permission |
|---|---|---|
| `/gamehub` (alias `games`) | Opens the Game Hub menu | `tulpargames.use` |
| `/tg list` | Lists the chat and money games | `tulpargames.use` |
| `/tg stats [player]` | Shows game stats in chat | `tulpargames.use` |
| `/tg leaderboard <game>` (alias `top`) | Shows the top players of one game | `tulpargames.use` |
| `/tg ignore [player]` | Blocks game challenges from a player; without a name, lists the ignored players | `tulpargames.use` |
| `/jackpot [amount]` | Adds money to the pot; without an amount opens the menu | `tulpargames.play.jackpot` |
| `/jackpot info` | Shows the pot and the time of the next draw | `tulpargames.play.jackpot` |
| `/jackpot history` | Shows the latest draws | `tulpargames.play.jackpot` |
| `/jackpot menu` (alias `gui`) | Opens the jackpot menu | `tulpargames.play.jackpot` |
| `/coinflip <player> <amount>` (alias `cf`) | Challenges a player to a coin flip | `tulpargames.play.coinflip` |
| `/coinflip accept` / `decline` | Answers an incoming coin flip | `tulpargames.play.coinflip` |
| `/dice <player> <amount>` | Challenges a player to a dice duel | `tulpargames.play.diceduel` |
| `/dice accept` / `decline` | Answers an incoming dice duel | `tulpargames.play.diceduel` |
| `/slots [amount]` | Opens the slot panel, or spins with an amount | `tulpargames.play.slots` |

Chat games are answered by typing in chat, or by clicking an answer button. Their answer command is internal.

## Admin commands

| Command | What it does | Permission |
|---|---|---|
| `/tg reload [module\|all]` | Reloads settings and modules | `tulpargames.admin` |
| `/tg admin toggle <module>` | Switches a module on or off and reloads it | `tulpargames.admin` |
| `/tg admin reset <game> [player]` | Deletes a game's stats | `tulpargames.admin` |
| `/tg admin force <module> [game]` | Starts a round now | `tulpargames.admin` |
| `/tg admin stop <module>` | Cancels a running round | `tulpargames.admin` |
| `/tg admin status <module>` | Shows the running round and its time left | `tulpargames.admin` |
| `/jackpot draw` | Draws the pot now | `tulpargames.admin` |

## Permissions

- `tulpargames.use`: Game Hub, stats, leaderboard, ignore list
- `tulpargames.play.jackpot`, `tulpargames.play.coinflip`, `tulpargames.play.diceduel`, `tulpargames.play.slots`: one per money game
- `tulpargames.admin`: reload, module switches, stats reset, round control, jackpot draw

The plugin declares no default values for these nodes, so your permission plugin decides who has them.

## Renaming and disabling commands

Each command is set in its own commands file. The root command file is `plugins/TulparGames/commands.yml`:

```yaml
commands:
  list:
    name: "list"
    enabled: true
    aliases: []
    permission: "tulpargames.use"
```

Set `enabled: false` to remove a subcommand from tab-complete and help. Change `name` to rename it, and `aliases` to
add short names. The money games have their own files under `plugins/TulparGames/modules/<game>/commands.yml`
(for example `modules/jackpot/commands.yml`).
