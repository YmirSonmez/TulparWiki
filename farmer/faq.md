---
title: FAQ
description: Common questions and troubleshooting for the farmer.
---

# FAQ

**Can I place a farmer outside a claim?**
No. A farmer is placed only inside a GriefPrevention claim you can build in. Players see "A farmer can only be placed inside a claim."

**Why does my claim already have a farmer?**
One claim holds one farmer. Take the existing one back from its menu first.

**Which claim plugins work?**
GriefPrevention only. Lands and other claim plugins are not supported yet.

**Items still fall on the ground.**
Check that the material is listed in `collectibles.yml` and that collecting is on for it in the product menu. Items with a custom name or enchantment are never stored; they fall.

**My storage is full. What now?**
Sell some product, take items back, or upgrade its level. If auto-sell is on and you are online, a full product sells on its own.

**Auto-sell does nothing when I am offline.**
That is by design: auto-sell only works while the owner is online. The product waits in storage.

**Auto-farm does not harvest.**
It is off by default. Set `autoFarm.enabled: true` and restart; the setting is read at startup.

**Sell all says it is on cooldown.**
`sellAll.cooldownSeconds` sets the wait between two uses. Set it to 0 to remove the wait.

**Members cannot sell.**
Selling needs the `SELL` right, given per member in the members menu. Members with only `VIEW` can see the farmer but not sell.

**Farmer NPC is not shown.**
The NPC is drawn only for players within `npc.viewRange` blocks. Check the NPC type in `config.yml`.

**Can I take back a farmer when its claim is deleted?**
Yes. The farmer stops collecting, but its owner can still take the storage back from the menu.

**Where is the farmer log?**
In the farmer menu under statistics. It keeps 30 days by default (`log.keepDays`).

**Can I change the price of a farmer?**
Yes: `buyPrice` in `config.yml`, reloaded with `/farmer reload`.

**The Turkish texts show up.**
A line whose English source changed shows in Turkish until it is translated again. Edit it under `lang/en/` on your server.
