---
title: Farms and mines
description: "How to make a farm or a mine."
order: 40
---

# Farms and mines

1. Build it. The grown crops or the ores have to stand there for real; they never change.
2. `/harvest zone wand`, left-click one corner, right-click the other.
3. `/harvest zone create <id> farm` or `/harvest zone create <id> mine`. The same command moves a zone that exists.

`/harvest zone show <id>` draws its edges. In creative mode staff can build inside a zone as usual.

```yaml
branch: FARM
regrowSeconds: 3
pvpLoot: false
blocks:
  - { block: WHEAT, brokenAs: WHEAT, product: wheat, amount: 1, points: 1, xp: 1, prestige: 0 }
```

- `block` can be broken, `brokenAs` is what the player sees until it is back. Both have to be equally solid: a crop turns into its sprout or air,
  an ore into stone. A file that mixes them is refused and the console says why.
- `prestige` is the prestige of the branch that opens the block.
- `pvpLoot: true` lets a killer take a part of the victim's sack. Allow PvP there in your protection plugin.
- Two zones should not overlap; the console warns, and the first one counts.
