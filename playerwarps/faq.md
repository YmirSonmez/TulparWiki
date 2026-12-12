---
title: FAQ
description: Troubleshooting and common questions for Tulpar Player Warps.
order: 6
---

# FAQ

**Players get "Warps can't be opened: the claim plugin is not installed."** GriefPrevention is missing. Install it, or set `claim.required`
to `false` in `config.yml` to allow warps anywhere.

**Players get "A warp can only be opened inside your own claim."** Stand inside your own claim, then run
`/pwarp create`. A claim that belongs to someone else gives "This claim is not yours."

**Players get "A warp can't be opened in this area".** The region has the WorldGuard flag `tulpar-playerwarps` set to
`deny`. Ask the server staff.

**Players get "This spot is not safe, so a warp can't be opened here."** The landing spot is lava, void or otherwise unsafe. Move the warp with
`/pwarp move`.

**My warp disappeared after I deleted my claim.** With `claim.onDeleted: DELETE` (the default) the warp is deleted and
its bank is lost. Set it to `DISABLE` to close the warp instead; the owner can reopen it inside a new claim.

**The warp is closed after I changed the claim.** The claim shrank or changed owner and the warp was left outside, or
the owner changed (`onOutside` / `onOwnerChanged`). Use `/pwarp create` inside the claim to open it again.

**The lock ended by itself.** Each upkeep interval is paid from the bank. When the bank can't pay, the lock is lifted
and the owner is told. Deposit money with `/pwarp deposit <warp> <amount>` before locking.

**Money does not come in.** Check `economy` in `config.yml` and that the economy plugin is installed. A missing
economy shows "economy not found" to the player.

**I can't rate a warp.** You must have visited the warp first, and you can't rate your own. One vote per player; you
can change it.

**Are warps lost on restart?** Not with a database. Without one the plugin logs "No database - player warps reset on
restart".

**Can I name a warp `create`?** No. Subcommand words are reserved so `/pwarp <warp>` can reach every warp.

**Can I turn off a command?** Yes, in `commands.yml`, see [commands](./commands).
