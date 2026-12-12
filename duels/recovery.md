---
title: Recovery
description: How Tulpar Duels protects player items through crashes, corrupt files and ambiguous bets, and the admin commands that repair them.
order: 6
---

# Recovery

Duels keeps a journal on disk. Before a match starts, each player's full state is written to a file and flushed to the
disk. When the match ends, the state is given back from that file. If the server crashes or is killed in the middle of a
fight, the journal still holds the state from before the fight, so nothing is lost and nothing is given twice.

## What is saved

The player state: inventory, armour, offhand, cursor item, XP, health, hunger, effects, game mode and location. Bets
are saved in escrow, so a crash refunds both sides.

## The journal folder

```
plugins/TulparDuels/journal/
  active/<uuid>/<record>.state     a player's state (with a .prev backup)
  active/matches/<match>.decision  the decision of a match
  active/loot/<match>.loot         the loot ledger
  active/claims/<uuid>.claims      items that could not be delivered (claim box)
  active/escrow/<bet>.esc          a bet held in escrow
  archive/<yyyy-MM>/               finished records (kept archiveRetentionDays, default 30)
  quarantine/                      unreadable files (never deleted automatically)
```

Do not edit these files by hand. Use the admin commands below.

## After a crash or kill -9

On start-up, Duels scans `active/` and logs `Journal scanned: N file(s)`. When a player joins:

1. They are held by the join guard for up to `joinGuardSeconds` (default 20): they cannot move, click, take damage or
   use commands.
2. Their saved state is given back and they get a message that it was restored.
3. If no decision was written for the match, the match is treated as void: the state is given back as it was and any
   bet is refunded. A draw is handled the same way.
4. If the match was decided and the loser's inventory was set to drop, the loser comes back with an empty inventory,
   the winner keeps their own items, and the loot goes to the winner's claim box.

If the crash happened while the loot window was open, the winner's real inventory stays as it is on disk, the loot not
yet picked up goes to the claim box, and any item marked as taken but not found on disk is listed in a `lootLostItems`
notice and the audit log. Such an item can be recovered with `/duel admin journal export`.

The rule in all cases is that nothing is duplicated. An item picked up in the loot window but not yet saved to disk can
be lost in a crash; the shorter `lootWindow.saveSeconds` makes that window smaller.

A state older than `staleAfterHours` (default 24) is still given back, and staff get a `staleRestore` notice.

## Corrupt files

When a file cannot be read, Duels tries its `.prev` backup first. If that is also corrupt, the file is moved to
`quarantine/` and staff get a `journalCorrupt` notice. The player is not affected by the corruption and no file is
deleted automatically. A file written by a newer plugin version that this version cannot read is also quarantined.

## Claim box

Items that could not be given to a player (full inventory, for example) go to their claim box. Players collect them
with `/duel claims`.

## Admin commands

| Command | What it does |
|---|---|
| `/duel admin journal list [player]` | Pending records and the number of quarantined files |
| `/duel admin journal inspect <record>` | The contents of one record |
| `/duel admin journal restore <player>` | Gives back a player's saved state. If the player is offline, the file is not touched and the restore happens at their next join |
| `/duel admin journal export <record>` | Gives the items of a record as a shulker box, and leaves the record in place (for compensation) |
| `/duel admin journal quarantine <record>` | Moves a record to `quarantine/` without deleting it |
| `/duel admin journal purge` | Deletes archived files older than `archiveRetentionDays` |
| `/duel admin journal selftest` | Writes a test record of your own state. Use only on a test server |

## Ambiguous bets

If Duels cannot tell whether a money movement happened (for example, the economy did not answer), it does nothing
automatically and sends a `betAmbiguous` notice. Check the two players' inventories and balances first, then decide:

- `/duel admin bets list` or `/duel admin bets menu` shows the bets waiting for a decision.
- `/duel admin bets resolve <bet> refund [player]` returns the stakes.
- `/duel admin bets resolve <bet> pay [player]` pays the winner.
- `/duel admin bets resolve <bet> done [player]` marks it finished when nothing else needs to be done.

A decision that does not fit the current state (for example, while the match is still running) is refused.

## Limits

These behaviours are built and covered by unit tests. The plugin has not yet been run through the full crash checklist
on a live server, so run the checklist in the design document on your own server before you rely on it for real
players.
