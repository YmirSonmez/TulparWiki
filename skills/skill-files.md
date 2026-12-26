---
title: Skill files
description: "Skill files of Tulpar Skills."
order: 60
---

# Skill files

One file per skill in `plugins/TulparSkills/skills/`.

- `curve`: the XP from level n to n+1 is `base + linear * n + quadratic * n * n`.
- `sources`: what gives XP. `*` is a wildcard: `"*IRON_ORE": 18`.
- `maxXpPerMinute`: the cap. `sameSpotRule`: less XP for standing in one place.
- `rewards`: `level`, `repeat: true` for every multiple, and a list of `money`, `item` or `command` rewards.
- `abilities`: opens at `unlockLevel`, one rank more every `everyLevels`, up to `maxRank`.
- `enabled: false` turns the skill off.

Run `/skills admin reload` after a change.
