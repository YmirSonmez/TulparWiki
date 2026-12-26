---
title: Crate fields
description: "Crate fields of Tulpar Crates."
order: 60
---

# Crate fields

| Field | Meaning |
|---|---|
| `openWith` | `KEYS`, `ITEM` (the crate item itself) or `FREE` (then set `cooldownSeconds`) |
| `keys` | Keys spent by one opening: `vote: 1` |
| `cost`, `economy` | An extra price |
| `pick` | Above 1: the player chooses one of that many drawn rewards |
| `pity` | `after: 50`, `rarity: epic`: at least one epic or rarer reward in 50 openings |
| `milestones` | `at`, `repeat`, `reward`: an extra reward at the n-th opening, or at every n-th |
| `rerolls` | `free`, `max`, `cost`. `max: 0` turns it off. Not for `pick` crates or bulk opening |
| `animation` | An id of `animations/` |
| `model` | A TulparPack model that covers the whole block |

The chance of a reward is its `weight` divided by the sum of all weights. `/crate simulate` tries it for a player without
special permissions; limits and rerolls are not part of the simulation.
