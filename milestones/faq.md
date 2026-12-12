---
title: FAQ and troubleshooting
description: Common questions and error messages for Tulpar Milestones.
order: 8
---

# FAQ and troubleshooting

**The console says a chain was not loaded.** The chain file has an error. The console line gives the file and line, for
example a `BREAK_BLOCK` objective with no `materials`, two objectives with the same id, or `endsAt` before `startsAt`.
Fix the file and run `/milestone admin reload`.

**A world reset did not happen.** Check the console for a `resetFailed` line, and the `resetScheduled` notification. The
reset world must not be the same as the safe world. Use `/milestone admin applyreset <chain>` to run it again.

**Players stay in the locked world.** They need to enter through a teleport that asks Teleport rules. `/tpcore check`
shows why a teleport was refused. Players with `tulparmilestones.bypass.gate` are never stopped.

**Votes do not count.** Votifier must be installed and enabled. Without it, the console warns at startup and VOTE objectives
do not move.

**A donation was taken but the progress did not move.** The stage may have completed in the meantime; the unused part is
refunded. Staff can check the contribution log.

**Progress disappeared after a restart.** Scores are saved every `contributionsFlushMinutes` (10 by default) and the log
every `logFlushMinutes` (15). Everything left is written on a clean shutdown. Do not stop the server by killing the process.

**Do AFK players count?** No. PLAYTIME counts only non-AFK minutes.

**Can I run a goal across several servers?** No. Goals and progress belong to one server.

**Can I add my own objective type?** Not in this version. Use `EXTERNAL` with `/milestone admin contribute` from another
plugin or a script.

**Can I rename the commands?** Yes, in `commands.yml`. See [commands](./commands).

**Can I translate it?** Yes. See [languages](./languages).
