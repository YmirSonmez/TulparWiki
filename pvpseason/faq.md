---
title: FAQ
description: Troubleshooting and common setup mistakes for Tulpar PvP Season.
order: 7
---

# FAQ

## The plugin does not load. What do I check?

Paper 26.3 – 26.4 and Java 25 are required, and TulparBootstrap and TulparArena must be in `plugins/` with the plugin. The
console prints the missing dependency by name.

## Folia?

Not supported. Mode worlds are created at runtime, which Folia does not allow. Use Paper 26.3 – 26.4.

## `/pvp` says the mode is closed.

The mode's world was not built, or it has too few players for its event. Check the console for the mode's name and run
`/pvpadmin regenerate <mode>` if its world is missing.

## Points do not count.

No season is running. Start one with `/pvpadmin season start`, or leave `season.autoStartFirst` on and restart. The
message "No season is running, no points counted" appears in chat when this happens.

## Kills give no points.

Check `farm.sameVictimMinutes` (the same killer on the same victim within the window gives nothing) and
`farm.blockSameIp` (kills between players on one IP give nothing).

## A config change does nothing.

Run `/pvpadmin reload`. If the console says a file has errors, that file keeps its old settings until the error is fixed.

## The map looks wrong after changing modes.yml.

Terrain changes only affect new chunks. Run `/pvpadmin regenerate <mode>` to build a new map.

## Leaderboard numbers are old.

The leaderboard reloads from the database every `storage.leaderboardRefreshSeconds`, and stats are written every
`storage.flushSeconds`. A player who quits is written at once.

## Can I stop the pit?

The lobby asks players to choose between the pit and FastPvP when they join. Turn that off with `ghost.openMenuOnJoin`
in `config.yml`, and players go straight to the mode list. The pit itself is part of the `pit` mode in `modes.yml`.

## Can I translate it?

Yes. Turkish and English ship in the jar. See [languages](./languages).

## Money or item bets?

No. This plugin does not have bets; use TulparDuels for bets.

## A player is stuck in a mode.

Use `/pvp leave`. It is refused while the player is in combat; the message shows how many seconds are left.
