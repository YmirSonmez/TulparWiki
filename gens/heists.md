---
title: Heists
description: "How a heist, the crew, revenge and bounties work."
order: 50
---

# Heists

Whoever kills a player with generators starts a heist. For `seconds` (60) a part of everything the victim's generators make goes
to the thief as money: `share` (0.5). `vaultShare` (0.1) of the vault is taken at once.

- **Crew:** clan mates within 32 blocks of the thief take part, four at most. The thief gets 60%, the crew shares the rest.
- **Revenge:** when the victim or a clan mate of theirs kills the thief in time, the heist ends and they get 25% of the loot on top. This is
  the only new money in a heist; `revengeBonus: 0` turns it off.
- **Bounty:** 10% of the thief's own part goes onto their head instead of into their pocket. Whoever kills them takes it.
- **Leaving:** a victim who logs out pays the rest at once, and their generators work it off later. A thief who logs out ends the heist.
- **Shield:** four levels, each takes five points off the stolen part. **Alarm:** level 1 shows the direction of the thief, level 2 tells the clan.

There is no heist between clan mates and allies, in a duel or another arena, on the same internet address (`blockSameAddress`), or
within `cooldownSeconds` (600) for the same two players. During a Heist Hour the share is 75% and nobody has to wait.
