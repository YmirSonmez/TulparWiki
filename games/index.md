---
title: Tulpar Games
description: Chat games, a daily jackpot, coin flips, dice duels and a slot machine for Paper 26.3 – 26.4, all set up through menus and files.
---

# Tulpar Games

![Tulpar Games](/market/games/banner.png)

Tulpar Games adds chat games that anyone can answer in a second, a daily jackpot that pools players' money into one
draw, one-on-one coin flips and dice duels, and a slot machine. Every game is a menu or a chat question. Every
bet is checked against the player's balance and the configured limits before any money moves.

## Features

- 22 chat and objective games, listed with `/tg list`
- Math rounds, number guessing and word games (scramble, missing letter, reverse, reaction)
- Objective rounds: hunt, mine, place, fish, eat and craft, plus most-mined and similar competitions
- Jackpot with a scheduled draw, weighted by each player's contribution, minus a house edge
- Coin flip and dice duel challenges between two players
- Slot machine with symbol weights, multipliers and a partial-match payout
- Game Hub menu, per-game leaderboards, personal stats and a daily streak
- Ignore list for game challenges
- Each module switches on or off in `config.yml`, and settings reload without a restart

## Requirements

- Paper 26.3 – 26.4 with Java 25 (Folia supported)
- TulparBootstrap (required; included in the download)
- Optional economy: Vault, or CoinsEngine currencies by id

## Installation

1. Download Tulpar Games and put every jar from the download into `plugins/` (TulparBootstrap is included).
2. Start the server once.
3. Optional: connect an economy (any economy plugin through Vault, or CoinsEngine), then restart.

## First 5 minutes

1. Type `/gamehub`. The Game Hub opens with the slot machine, coin flip, dice duel, jackpot, stats, streak and
   leaderboard.
2. Open `/jackpot` and add money to the pot. The scheduled draw runs every day at 20:00 by default.
3. Challenge a friend with `/coinflip <player> <amount>` and accept with `/coinflip accept`.
4. Check the stats with `/tg stats`, and the top players with `/tg leaderboard <game>`.

See [commands](./commands) for every command and [configuration](./configuration) for the settings.
