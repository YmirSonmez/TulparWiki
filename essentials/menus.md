---
title: Menus
description: The menus Tulpar Essentials ships and how to restyle them.
---

# Menus

Every menu is a YAML file under `plugins/TulparEssentials/menus/<feature>/`. The menus you will meet first:

| Menu file | Opened by | What it shows |
|---|---|---|
| `homes/homes.yml` | `/home`, `/homes` | Your homes (left click to teleport, right click to set an icon, shift for rename or delete) |
| `warps/warps.yml` | `/warp` | Warps, grouped in categories |
| `rtp/rtp.yml` | `/rtp` | The worlds a player can be sent to at random |
| `shop/shop_main.yml` | `/shop` | Market categories |
| `shop/shop_discounts.yml` | `/shopadmin discount menu` | Running discounts |
| `kits/kits.yml` | `/kit` | Kits the player may claim |
| `giveaway/giveaways.yml` | `/giveaway` | Running giveaways |
| `preferences/preferences.yml` | `/preferences` | Every on/off setting from every Tulpar plugin |
| `voucher/voucher.yml` | `/voucher` | Voucher menu |

## Restyling

Change a menu's layout, material, name or lore in its file, then reload with `/essentials reload <module>`. The
placeholders each menu accepts are listed at the top of its file. Colours and symbols follow the platform menu guide.

## Language

English menu texts live in `lang/en/menus/<feature>.yml`. A text left out of an English file shows in Turkish. See
[languages](./languages).
