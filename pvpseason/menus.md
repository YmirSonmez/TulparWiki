---
title: Menus
description: The menus Tulpar PvP Season ships with, what each one does, and how to restyle them.
order: 4
---

# Menus

Every menu is a YAML file in `plugins/TulparPvpSeason/menus/`. Players never have to type a command: `/pvp` opens the
lobby, and every other menu is one click away.

| Menu file | What it shows |
|---|---|
| `lobby.yml` | First screen on join: the pit or FastPvP side |
| `main.yml` | FastPvP mode list: left click plays with the chosen kit, right click picks a kit, shift and left click watches the arena |
| `mode.yml`, `kit_picker.yml`, `kit_preview.yml`, `kit_layout.yml`, `kit_potion.yml` | Mode details, kit choice, kit preview and layout |
| `stats.yml`, `leaderboard.yml`, `champions.yml` | Statistics, season leaderboard and past champions |
| `info.yml`, `rules.yml`, `settings.yml`, `support.yml`, `creators.yml` | Info, rules, personal settings, supporter membership and content creators |
| `party.yml`, `room.yml`, `room_create.yml`, `room_kits.yml`, `room_settings.yml`, `room_mode_picker.yml`, `together.yml` | Parties, private rooms and party duels |
| `pit.yml`, `pit_shop.yml`, `pit_upgrades.yml`, `pit_perks.yml`, `pit_streaks.yml`, `pit_prestige.yml` | Pit mode |
| `kit_admin*.yml`, `kit_editor.yml`, `kit_item.yml`, `kit_effect_picker.yml`, `kit_admin_*` | Staff kit editor |

## Restyling

A menu file has a `layout` of rows of characters, an `items` block that gives each character an item, its name and
lore, and an `actions` list for clicks. Change a name or a material, then run `/pvpadmin reload`.

The menu format itself is described in the platform menu guide: `/platform/menus`.
