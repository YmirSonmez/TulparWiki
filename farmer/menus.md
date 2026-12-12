---
title: Menus
description: The menus the farmer ships with and how to restyle them.
---

# Menus

All menus are files in `plugins/TulparFarmer/menus/`. Restyle them there; the platform guide explains the format at `/platform/menus`.

| Menu | What it does |
|---|---|
| `farmer.yml` | Main menu: the storage, one product per slot, statistics, the owner head (opens manage), sort and filter, Sell all |
| `product.yml` | One product: take, sell, upgrade, collecting and Sell all switches |
| `sellall.yml` | Confirmation for Sell all; the confirm button moves to a random slot |
| `stats.yml` | Earnings and totals, read-only |
| `manage.yml` | Owner menu: members, NPC look, settings, XP, take back |
| `members.yml` / `member.yml` | Member list and one member's rights |
| `npc.yml` | NPC look picker (VIP looks are locked without their permission) |
| `log.yml` | The farmer log |
| `farmers.yml` | Your farmers, when you own or belong to several |
| `buy.yml` | Buying a farmer |
| `admin.yml` / `adminfarmer.yml` | Staff menus over every farmer |

The settings form is `dialogs/settings.yml`. Each switch there matches a key in `config.yml`.
