---
title: Configuration
description: "Every file of Tulpar Harvest and its important keys."
---

# Configuration

All paths are under `plugins/TulparHarvest/`. Type `/harvest reload` after a change.

| File | What it sets |
|---|---|
| `config.yml` | Currency, levels, prestige, streak, sack sizes, loot, limits, sounds |
| `tools.yml` | The tiers of the tool: look, points, digging speed, price |
| `products.yml` | What goes into the sack and what it sells for |
| `zones/<name>.yml` | One [farm or mine](./zones) |
| `enchants/<name>.yml` | One [enchant](./enchants) |
| `messages.yml`, `menus/*.yml` | Everything players read |
| `commands.yml`, `notifications.yml`, `database.yml` | Commands, staff and Discord alerts, SQLite (default) or MySQL |

| Key in config.yml | Default | Meaning |
|---|---|---|
| `economy` | `vault` | The currency of sales, tool and sack |
| `toolOnJoin` | true | false: the tool comes when a player first enters a zone |
| `levels.firstXp`, `levels.growth` | 500, 1.13 | XP for level 2, and how much more each level takes |
| `prestige.levelsEach`, `most`, `pointsPercent` | 5, 100, 5 | Prestige 1 needs level 5, prestige 2 level 10; 5% more points each |
| `streak.breaks`, `seconds`, `xpPercent` | 100, 45, 20 | Blocks without a pause, and what they bring |
| `sack` | 1,000 to 1,000,000 | Ten sizes with their prices |
| `loot.percent`, `waitMinutes`, `sameAddress` | 25, 10, false | What a killer gets in a zone with `pvpLoot` |
| `limits` | 20, 200, 64 | Blocks by hand in a second, by enchants for one hit, by enchants in a tick |

Do not change the id of a product in use: the sacks of your players carry it.
