---
title: Clan
description: Clans with a bank, homes, alliances, a monthly war league and a season playoff for Paper 26.3 – 26.4.
---

# Clan

![Clan](/market/clan/banner.png)

Tulpar Clan lets players found a clan with a shared bank, clan homes, alliances and rivalries, and upgrades bought from
the bank. An optional war league runs monthly: clans are paired each week and fight in arenas, and the top four clans
play a playoff for the season title.

## Requirements

- Paper 26.3 – 26.4, Java 25 (Folia supported)
- **TulparBootstrap** (required, free platform)
- **Vault** (optional): the clan bank and upgrades use your economy plugin through Vault
- **TulparArena** (optional): needed only for clan wars
- **PlaceholderAPI** (optional): the `%tulparclan_...%` placeholders

## Installation

1. Download TulparBootstrap and Tulpar Clan (and TulparArena if you want wars).
2. Put the jars in `plugins/` and start the server once.
3. To use wars, open `plugins/TulparClan/modules/war/config.yml`, set `enabled: true`, and check the war days.

## First 5 minutes

1. Type `/clan create` to found a clan.
2. Type `/clan` or `/clan menu` to open the clan menu.
3. Invite a friend with `/clan invite <player>`. They accept with `/clan accept <clan>`.
4. Deposit money with `/clan bank deposit <amount>`.

See [commands](./commands), [configuration](./configuration), [menus](./menus) and [languages](./languages).
