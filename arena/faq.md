---
title: FAQ
description: Troubleshooting and common questions for Tulpar Arena.
---

# FAQ

**`/arena capture` says WorldEdit is not installed.** Install WorldEdit or FAWE. Only capture needs it.

**`/arena capture` says there is no selection.** Select an area with `//pos1` and `//pos2` first.

**`/arena pool create` says the pool may be full.** The template reached its limit. Raise it with
`/arena pool limit <template> <count>`, or wait for an instance to be released.

**A template says it has live instances when I delete it.** Add `confirm` at the end of `/arena delete <template> confirm`.
It closes the instances first.

**A template is defined by a plugin.** Templates of Tulpar Duels or other plugins are changed in that plugin.

**An instance is in the error state.** Remove it with `/arena pool destroy <template> <instance>`, then the pool makes a new one.

**The arena world is empty after a restart.** That is normal: live arenas are built again when a match asks for them.
Templates are files and stay.

**A built-in style is missing.** The engine writes each built-in style only when its file does not exist. Delete the
file and restart the server to get the built-in version back.

**Players walk out of the arena.** The match rules decide that. Duels and the other match plugins can keep players inside
the arena footprint.

**Players cannot enter the arena world.** Only holders of `tulpar.arena.bypass` and players in a session or spectating may
enter it.

**Where are the logs?** In the server console and `logs/latest.log`. Send that file when you ask for help.
