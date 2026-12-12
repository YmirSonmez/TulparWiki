---
title: Menus
description: The menus Tulpar Cosmetic ships and how to restyle them.
order: 4
---

# Menus

The plugin ships these menus in `plugins/TulparCosmetic/menus/`:

| Menu | What it shows |
|---|---|
| `cosmetics.yml` | The catalog: one card per slot with its option count and selection, paged |
| `cosmetic_slot.yml` | The options of one slot, with state (selected, owned, usable, purchasable, locked) and the season rule |
| `cosmetic_preview.yml` | One option: details, a chat preview, and the select or buy button |
| `share_inventory.yml` | A shared inventory from an [inv] link |
| `share_enderchest.yml` | A shared ender chest from an [ender] link |

Open the catalog with `/cosmetic`, or one slot with `/cosmetic open <slot>`.

## Restyling

Each menu is a YAML file with a `layout` (rows of letters), `items` (what each letter is) and `actions`. Change a
material, a name or a lore line and run `/cosmetic reload`. The platform menu guide (`/platform/menus`) explains the
layout, the variants (for example the selected state) and the actions.

Menu texts have English counterparts under `lang/en/menus/`. Keep every `{token}` and tag when you edit a translation.
