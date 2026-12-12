---
title: Menus
description: The menus TulparDelivery ships, what each one does and how to restyle them.
order: 3
---

# Menus

TulparDelivery has four menus in `plugins/TulparDelivery/menus/`:

| File | Opened by | What it shows |
|---|---|---|
| `delivery.yml` | `/delivery` | The running season (or the last one during a break), its categories, "Deliver all", the box, the overall ranking |
| `delivery_category.yml` | Left click on a category | The items the category takes and their points, the personal tiers (locked, ready or claimed), the category ranking |
| `delivery_box.yml` | The box button, or `/delivery box` | A chest to put items in. Closing it delivers what the season takes and returns the rest |
| `delivery_ranking.yml` | The ranking buttons, `/delivery top` | The first 200 places of a category or of the overall ranking |

## Actions

- Left click on a category opens its menu.
- Right click on a category delivers that category's items. It does nothing between seasons.
- "Deliver all" delivers every item the season takes.
- Claiming a tier is a left click in the category menu.

## Restyling

Menus are YAML files and follow the platform menu guide at `/platform/menus`. Each file starts with a comment that
lists the placeholders it can use (for example `{season.status}` or `{row.my_points}`). Change layout, materials,
names and lore there. Keep the placeholders.

The English texts are in `lang/en/menus/`. A line left out there shows in Turkish.
