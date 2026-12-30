---
title: Enchants
description: "The enchants and how to add your own."
order: 45
---

# Enchants

Every file in `enchants/` is one enchant. Copy one, rename it, change the numbers and type `/harvest reload`.

| `effect.type` | What it does | Its settings |
|---|---|---|
| `YIELD`, `POINTS` | More goods, more points | `percent` |
| `AREA` | Breaks around the block | `form` (`SQUARE`, `CIRCLE`), `radius`, `height` |
| `LINE` | Breaks the way you look | `length`, `width`, `height` |
| `STRIKES` | Hits random places nearby | `entity`, `count`, `radius`, `splash`, `height` |
| `RUNNER` | Something runs and breaks what is in its way | `entity`, `count`, `length`, `width`, `height`, `speed` |
| `BOOST` | A multiplier for a while | `what` (`POINTS`, `XP`, `GOODS`), `multiplier`, `seconds` |
| `REWARD` | One reward of a list | `rewards` (`key`, `money`, `item`, `command`) |

`{ first: 5, last: 50 }` is the number at the first and at the last level. `price.growth` is how much more each level costs. `{power}` in the
description is the main number of the type.

What an enchant breaks sets off no other enchant. The Key Finder gives the key `starter`; without such a key in your crate plugin it never
goes off and the console says so.
