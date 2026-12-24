---
title: TulparDelivery
description: "Delivery seasons for Paper 26.3 – 26.4: players hand in items for points, climb category rankings and claim personal rewards. Seasons rotate by themselves."
---

# TulparDelivery

![TulparDelivery](/market/delivery/banner.png)

TulparDelivery runs weekly delivery seasons. Your server decides which items it needs, for example wheat and
pumpkins one week, ores the next. Players hand those items in through a menu and earn points per item. Each
category has its own ranking and personal tiers. When a season ends, the rankings are rewarded and the next season
starts by itself, taken from your profile files.

## Requirements

- Paper 26.3 – 26.4 (Folia supported), Java 25
- TulparBootstrap (required; included in the download)
- A database configured in `plugins/TulparDelivery/database.yml`. Without a database the module does not start.
- Optional: Vault + any economy plugin (money rewards), PlaceholderAPI (placeholders), AuthMe (offline rewards after login)

## Installation

1. Put every jar from the download into `plugins/` (TulparBootstrap is included).
2. Check `plugins/TulparDelivery/database.yml`.
3. Start the server once. Two example profiles are written to `plugins/TulparDelivery/profiles/`: `tarim.yml`
   (farming) and `maden.yml` (mining).
4. Edit the profiles, then run `/delivery admin reload`.
5. Start the first season with `/delivery admin start tarim`. The first season always starts this way.

## First five minutes

1. Type `/delivery` and open the season menu.
2. Left click a category to see the items it takes, its tiers and its ranking.
3. Right click a category, or press "Deliver all", to hand in the matching items from your inventory.
4. Use the delivery box (`/delivery box`) to put items in. Closing the box delivers what the season takes and
   returns the rest.
5. When a tier unlocks, claim its reward from the category menu.

## Files

| Path | Purpose |
|---|---|
| `config.yml` | Rotation, break, start hour, standings, reminders, premium permission, saving interval |
| `messages.yml` | Chat, announcements, Discord tables, time units |
| `commands.yml` | Command names, aliases, permissions |
| `notifications.yml` | Discord and staff notifications |
| `database.yml` | Database connection |
| `profiles/<id>.yml` | One season type per file. The file name is its id |
| `data/season.yml` | Where the season stands. Written by the plugin, do not edit |
| `menus/` | The season, category, box and ranking menus |

See [configuration](./configuration) for the keys and [seasons](./seasons) for the profile format.

## Next steps

- [Commands and permissions](./commands)
- [Seasons and profiles](./seasons)
- [Configuration](./configuration)
- [Menus](./menus)
- [Languages](./languages)
- [Placeholders](./placeholders)
- [FAQ](./faq)
