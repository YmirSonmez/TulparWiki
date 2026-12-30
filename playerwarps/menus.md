---
title: Menus
description: The menus Tulpar Player Warps ships and how to restyle them.
order: 4
---

# Menus

| File | Opened by | What it does |
|---|---|---|
| `menus/pwarps.yml` | `/pwarp`, `/pwarp list`, `/pwarp favorites`, `/pwarp recent` | The warp list: click to visit, right click to favourite, shift + left click to rate. Bottom row: search, all / favourites / recent, mine, sort, paging |
| `menus/pwarp_mine.yml` | `/pwarp mine` | Your own warps, with your count against your limit |
| `menus/pwarp_edit.yml` | Click one of your warps in "my warps" | Visit, description, icon, kind, entry fee, lock, bank deposit and collect, rename, move, delete, visitors |
| `menus/pwarp_visitors.yml` | Edit menu | Who visited the warp most recently (owner and staff only) |
| `menus/pwarp_admin.yml` | `/pwarp admin` | Every warp, including closed ones: visit, close or reopen, unlock, delete; bulk actions |

Dialogs: `dialogs/pwarp_create.yml` (name and kind), `dialogs/pwarp_category.yml`, `dialogs/pwarp_confirm.yml`
(unsafe spot), `dialogs/pwarp_rate.yml` (stars).

To restyle a menu, edit its YAML: slots, materials, names and lore. The English text is in `lang/en/menus/`. See the
platform menu guide at `/platform/menus` for the menu format.
