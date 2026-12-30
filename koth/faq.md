---
title: FAQ and troubleshooting
description: Common questions and setup mistakes for Tulpar Koth.
order: 10
---

# FAQ and troubleshooting

**The plugin stays off and says it needs its database.**
The win board and pending prizes need the database from `database.yml` (TulparBootstrap). Check the file and the log, then restart.

**`/koth` says no koth is running.**
Only one koth runs at a time, and only when its slot comes up. Run `/koth list` for the next start, or `/koth admin start <koth>` to test.

**A koth did not start at its time.**
It needs `minPlayers` players online at the start. The server tells everybody when it does not start: "did not start: at least N players must be online."

**"The arena could not be built."**
The arena build failed or ran past `buildTimeoutSeconds`. Check the log for TulparArena errors. Nothing is paid.

**A koth ran twice in one slot.**
That cannot happen with `data/state.yml` present. If you deleted the file, the slot may run again after a restart. Restore it from a backup.

**Money prizes were not paid.**
Money prizes need Vault and an economy plugin. Items and commands do not need Vault.

**Does it run on Folia?**
It runs on Paper 26.3 – 26.4. Folia is not supported.

**Can I rename or turn off a command?**
Yes. Edit `commands.yml` (name, enabled, permission, aliases) and run `/koth admin reload`. See [commands](./commands).

**Can I change the schedule?**
Yes. Edit the `slots` of a koth in `koths.yml` and set the `zone` time zone. Reload with `/koth admin reload`.

**Can a koth run without an arena?**
Yes. Give the koth a `fixed` place on your own map and it is played there; TulparArena is then not needed. See [Arenas](./arena.md).

**A player was told they are "outside the arena" after a teleport.**
Ender pearls and chorus fruit that would land outside the arena are refused. Walk back inside.

**What happens when the server restarts during a koth?**
The arena is removed, players go back to where they came from, and the koth pays nothing.

**Can two kothes run at once?**
No. Only one koth runs at a time.
