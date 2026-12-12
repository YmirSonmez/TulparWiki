---
title: Menus
description: The menu of a spawner block and how to restyle it.
order: 4
---

# Menus

## The spawner menu

Right-click a spawner block (with an empty hand, or with anything that is not a spawner). The menu opens for the owner,
staff, and anyone who may build there.

- **Types**: one item per mob type in the block. Left click takes one spawner of that type out as an item; right click takes them all.
- **Waiting types**: after a switch to mob mode, types that do not work now are listed separately. Taking them works the same way.
- **Mode**: switch between glass entity and mob. Blocks with mob mode show the switch back to glass.
- **Hologram**: turn the text above the block on or off.
- **Info**: owner, totals, mode, reward percentage and location.

## Where the menu lives

`plugins/TulparSpawner/menus/spawner.yml`. Layout, materials, names, lore and actions are all there. Its header comment
lists every placeholder you can use in it (`{spawner.total}`, `{row.count}` and so on).

To restyle it, copy the file's structure and change materials or text. See the platform menu guide at `/platform/menus`.

## Language

Menu texts are read in each player's language (`lang/en/menus/spawner.yml` for English). A line whose source text changed is
shown in Turkish until it is translated again.
