---
title: Menus
description: The menus Tulpar Arena ships and how to restyle them.
---

# Menus

| Menu file | What it is |
|---|---|
| `menus/design.yml` | The main design menu: style, options, **Generate**, **New one**, **Save**, **Saved arenas** |
| `menus/design_styles.yml` | The style picker (one card per style in `styles/`) |
| `menus/design_saved.yml` | Saved designs: use in duels, remove from duels, delete |
| `dialogs/design_save.yml` | The name prompt used by **Save** |

Menus are YAML files in `plugins/TulparArena/menus/`. Each item has a material, a name and lore, and an action such as
opening another menu or running a design step. To change a layout, move the characters in `layout:`; to change a text,
edit its `name` or `lore`. The platform menu guide is at `/platform/menus`.

Menus open for a player with `/arena design`. They need the `tulpar.arena.admin` permission.
