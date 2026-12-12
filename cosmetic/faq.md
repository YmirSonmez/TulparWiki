---
title: FAQ
description: Common questions and setup mistakes with Tulpar Cosmetic.
order: 7
---

# FAQ

**The plugin does not load.** TulparBootstrap must be installed and enabled first. Check the startup log for a missing
dependency.

**`/cosmetic buy` says the economy is unavailable.** Install Vault and an economy plugin that Vault can use. Without a
working economy, purchases are refused with a message; free and permission options still work.

**A permission option does not show for a player.** Check the option's `access.permission` in `catalog/<slot>.yml` and
that the player has the node. LuckPerms rank changes refresh cosmetics; other permission plugins may need a relog.

**The glow does not show.** The glow only shows in the worlds listed in `config.yml` under `glow.worlds`. Add the world
name there.

**[item] shows plain text in another chat channel.** Item links work in public chat without anything else. Other channels
(staff chat, private messages from other plugins) need PacketEvents.

**Item links show old items.** A shared link keeps the contents at the moment it was shared. Expired links say so.

**I changed a catalog file but nothing changed.** Run `/cosmetic reload`, or restart the server.

**A new slot does not appear.** Add it under `catalog.slots` in `config.yml` and reload. Its options file is created on the
next reload.

**Shared items do not show on another server.** Set `chat.share.proxySync` (in `share.yml`, `proxySync`) to `true` on each
server; both must use the same database.

**Can I give cosmetics from a shop plugin or a reward?** Yes, with `/cosmetic grant <player> <id>` from the console or a
command block. Options with `grantableByCommand: false` cannot be granted this way.

**Can I use the cosmetics in another plugin?** Yes. The Cosmetic API (`tulpar-cosmetic-api`) lets other plugins check
what a player owns and has equipped. See the API page.

**Which permission lets a player use `/cosmetic custom`?** `tulparcosmetic.custom.<slot>` for one slot, or
`tulparcosmetic.custom.*` for all of them.

**Does the glow need TulparHud?** No. Without it the vanilla glow effect is used.

**Folia?** Supported.
