---
title: Menus
description: The menus Tulpar Upgradable Tools ships and how to restyle them.
order: 4
---

# Menus

The plugin ships three menus in `plugins/TulparUpgradableTools/menus/`.

| Menu | Opened by | What it shows |
|---|---|---|
| `mastery.yml` | `/mastery` | The tool in hand: tier, earned rewards, the tier's quests (right click swaps one), its materials (deposit with the hopper), the upgrade and the lock |
| `mastery_branches.yml` | `/mastery branches`, or the upgrade button when a branch is waiting | The branch offers for the current milestone; picking one is permanent for that milestone |
| `mastery_guide.yml` | `/mastery guide`, or the guide button | Every ability: its kind, its highest level and the groups it appears in |

Menus are YAML. Each item has a material, a name, a lore and optional actions. Lines with `when:` show only when a condition holds.

To restyle a menu, edit its file and run `/mastery admin reload`. The layout uses one character per slot in the `layout:` block; the `items:` block gives each character its item. For the full menu syntax see the platform menu guide at `/platform/menus`.

Language: the English menu texts are in `lang/en/menus/`. Texts without an English line stay Turkish. See [languages](./languages).
