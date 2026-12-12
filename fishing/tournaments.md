---
title: Tournaments
description: How the scheduled fishing tournaments run, score and pay.
order: 3
---

# Tournaments

A tournament starts at its slot's time in `tournaments.yml`. The default slots are a daily one at 20:00 for 30 minutes
and a weekend one on Saturday at 21:00 for 60 minutes. A slot is skipped when fewer than `minPlayers` players are online
and not AFK.

## Types

Most fish, longest fish, shortest fish, total length, target fish hunt (one named fish, from the slot's `fish` list),
longest cast, and most biomes. The daily slot rotates its type each day.

## Scores and prizes

- Scores are kept per player and saved while the tournament runs (`scoreFlushSeconds`). A restart continues it.
- First, second and third get their prizes. A participation prize goes to every player with enough catches
  (`participationMinCatches`).
- Offline winners get their prize at their next login.
- `/fishing admin stop` ends it and pays. `/fishing admin cancel` ends it without prizes.

Prizes are lists in `tournaments.yml`. A `command` prize runs from the console; a default example runs a crate command,
so change it if your server has no such plugin.
