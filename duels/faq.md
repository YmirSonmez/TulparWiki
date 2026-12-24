---
title: FAQ and troubleshooting
description: Common setup mistakes and the messages Tulpar Duels shows, with what to do about each.
order: 10
---

# FAQ and troubleshooting

## Nothing happens when I type /duel, or the plugin does not load

Tulpar Duels needs **TulparBootstrap** and **TulparArena** in `plugins/` next to it. Without them the server log names the
missing dependency. Put every jar from the download in `plugins/`, restart, and check the first lines of the log for
`TulparDuels module enabled`.

## Does it run on Folia?

Yes. The plugin declares Folia support, and Paper 26.3 – 26.4 is the supported version. Java 25 is required.

## I changed a file but nothing changed

Run `/duel admin reload`. A file with a bad value is not loaded, and the error is written to the console (for example a
number outside its range, a material name that does not exist, or a mode without a kit). Fix the value named in the
error and reload again. The rest of the plugin keeps the last good settings.

## "There is no such mode" or "This mode is closed right now"

The mode id does not match any file in `modules/match/modes/`, or the mode has `enabled: false`. Mode ids are the file
names without `.yml`. See [Modes](./modes).

## "This kit cannot be used in this mode"

The kit is not in the `kits:` list of the mode. Add it to the list, or choose one of the listed kits. A mode with
`loadout: OWN_KEEP`, `OWN_DROP` or `OWN_ASK` uses the players' own items and takes no kit.

## A player cannot send a challenge

Likely causes, in order: the player is in a match or in the queue; the player is in a world listed in
`disabledWorlds`; the player is waiting out `challengeCooldown` (the wait after their last invitation); or the target
has turned off invitations (`/duel invites off`).

## A player cannot type a command during a match

During a match only the commands in `commandWhitelist` in `modules/match/config.yml` work (default: `duel forfeit`). A
spectator has its own list in `modules/spectate/config.yml`. Add a command to the right list if you want it allowed.
Staff with `tulparduels.admin` are never blocked.

## A renamed command still uses the old name

After you edit `modules/<module>/commands.yml`, run `/duel admin reload`. The help list and the usage lines follow the
file. Keep names lower case and without spaces.

## No arena is free, and players wait

When every arena of a theme is in use, matches of that mode wait and are tried again every `arenaRetrySeconds`
(default 5); the players keep their place in the queue. Raise `arenas` in the theme file if this is common, or check
`/duel admin perf` for pools that show as faulty. A faulty arena can be repaired with `/duel admin arena info <arena>`
and `/duel admin arena regen <arena>`.

## The server sends "TPS low" notices

Below `slowBelowTps` (default 18) Duels shrinks its arena work and tells staff once. This is a sign that the server
is busy. Lower `restoreBlocksPerTick` and `scanBlocksPerTick` in `modules/arenas/config.yml`, or set
`rotateEverySeconds` to `0`.

## A saved state was given back and a "journalCorrupt" notice appeared

A journal file could not be read, and both its current and `.prev` copies failed. The file is in `journal/quarantine/`
and nothing was deleted. The player is not affected. Look at the file with `/duel admin journal inspect`, or move it
out of quarantine by hand after checking it. See [Recovery](./recovery).

## A bet is waiting for a decision ("betAmbiguous")

Duels could not tell whether a money movement happened, so it did nothing automatically. Check the players' inventory
and balance, then run `/duel admin bets resolve <bet> refund|pay|done`. See [Recovery](./recovery).

## Money bets are not paid

Money bets need the economy named in `economy` in `modules/bets/config.yml` (default `vault`, which needs Vault and
any economy plugin behind it). Items are not taxed; money is taxed by `taxPercent`. Bets never run in ranked matches.

## Can a player play a ranked match with their own kit?

No. Ranked matches are only for modes with `ranked: true`, and those modes use `loadout: KIT`, which means the server
kit. Custom kits are for friendly matches and for the player's own kit layout (`/duel kit layout`).

## Why does a text show in Turkish?

A line is shown in Turkish when no English translation exists for it in `lang/en/`, or the translation is older than
the Turkish source it was made from. Copy the line into `plugins/TulparDuels/lang/en/...` and translate it. See
[Languages](./languages).

## An enchantment or potion in a kit causes an error

Enchantment and potion names are resolved on the server when the kit is first given out. A misspelled name shows up
then, so open the kit in `/duel admin kit edit <kit>` and check the name, or run a test duel with the kit.
