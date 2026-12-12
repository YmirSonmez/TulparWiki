---
title: Menus
description: The menus Milestones ships and how to restyle them.
order: 5
---

# Menus

Milestones ships these menus in `plugins/TulparMilestones/menus/`:

| Menu | What it is for |
|---|---|
| `milestones` | `/milestone`: every chain with its stage, percent and countdown. Left click contributes, right click shows the leaderboard |
| `milestone_station` | One chain's objectives: donate, hand in items, leaderboard. Opened by `/milestone` or a station NPC |
| `milestone_amount` | The amount picker: the item in the middle, decrease and increase buttons, "type amount", "give all", confirm |
| `milestone_leaderboard` | Contributors of a chain, best first, with each player's stage share |
| `milestone_admin` | Admin menu: every chain, reload |
| `milestone_admin_chain` | One chain for staff: its stages and progress |
| `milestone_admin_objective` | One objective for staff: target, current progress, complete by hand |

The default texts are in the jar. Copy a file to change its look: layout, materials, names and lore are plain YAML.
Restyle according to the platform menu guide at `/platform/menus`. After a change, run `/milestone admin reload`.

Station NPCs: with TulparEssentials, create an NPC and set its right click to open `tulparmilestones:milestone_station` with
`context: { chain: <id> }`. The NPC's file is `modules/npc/npcs/<id>.yml` in TulparEssentials.
