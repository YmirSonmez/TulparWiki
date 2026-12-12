---
title: Menus
description: The menus Tulpar Verse ships, what each does, and how to restyle them.
order: 4
---

# Menus

Open the world list with `/verse menu`. Every menu checks the staff permission itself.

| Menu | What it does |
|---|---|
| `worlds` | List of managed worlds; a click opens the world. The last slot creates a new world. |
| `world` | One world: teleport, set spawn, load or unload, and open the settings. |
| `world_settings` | The rare and risky settings: PvP, difficulty, auto-load, hardcore, mob spawning, border, time and weather, players, game rules, regeneration and deletion (both confirmed). |
| `world_spawning` | One button per spawn category, with its state, limit and tick rate. |
| `world_category` | One category: on/off, lower and raise the limit and tick rate, and the exceptions. |
| `world_exceptions` | Every mob of that category with its spawn egg. Clicking adds or removes an exception; the highlighted ones are exceptions. |
| `world_gamerules` | Every game rule of the world with its translated name and description. Boolean rules toggle on click; number rules take a value. |
| `world_border` | Border size steps, a typed value, centre on your position, remove the border, damage and warnings. |

## Restyling

Edit files in `plugins/TulparVerse/menus/`. The layout, the items and the actions are in each file. The English texts
are in `lang/en/menus/`. Run `/verse reload` after editing.

When a new version changes a menu, the old copy in `menus/` is moved to `menus/_retired/` if you have not edited it,
so you can compare with `menus/_defaults/`.

For the style of menus across the platform, see the platform menu guide at `/platform/menus`.
