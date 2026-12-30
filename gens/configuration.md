---
title: Configuration
description: "Every file of Tulpar Gens and its important keys."
---

# Configuration

All paths are under `plugins/TulparGens/`. Type `/gens reload` after a change, or `/gens reload <module>` for one module.

| File | What it sets |
|---|---|
| `config.yml` | Turns the `heist`, `event` and `season` modules on or off |
| `modules/generator/tiers.yml` | The tiers: name, block, product, price of the product, seconds, price |
| `modules/generator/config.yml` | Currency, slots, stacking, free generator, speed, vault, sell wand, sounds |
| `modules/heist/config.yml` | Heists, crew, revenge, bounties, shield, alarm |
| `modules/event/config.yml` | Events and the KOTH speed |
| `modules/season/config.yml` | Prestige, season length, prizes |
| `modules/*/messages.yml`, `menus/*.yml` | Everything players read |
| `notifications.yml` | Staff and Discord alerts |
| `database.yml` | SQLite (default) or MySQL |

## Tiers

The order in the file is the order of the upgrades. `price` is what it costs to get here from the tier before; the shop sells a tier
for the sum of all steps.

```yaml
iron:
  name: Demir
  block: IRON_BLOCK
  product: IRON_INGOT
  sell: 12.0
  seconds: 10
  price: 1500.0
```

Do not change the id of a tier in use: items and the database carry it. Names, blocks and prices may change at any time. Generators
of a removed tier stand still until the tier is back.

## Generators

| Key | Default | Meaning |
|---|---|---|
| `economy` | `vault` | The currency everything is paid in |
| `slots` | 20 | Generators a player may have standing; each one of a stack counts |
| `slotsPerHarvestPrestige` | 1 | More slots for each TulparHarvest prestige |
| `maxStack` | 64 | Generators of one tier in one block; 1 turns stacking off |
| `pauseWhileAfk` | false | Stand still while the owner is AFK (needs TulparEssentials) |
| `starter` | coal, 1 | The free generator, given once and after each prestige |
| `speed` | 10 levels, 5% each | First level 10,000, each further one twice as much |
| `vault.levels` | 1,000 to 50,000 | Six sizes with their prices |
| `autoSellSeconds` | 60 | The shortest time between two automatic sales of a full vault (permission `tulpargens.autosell`); 0: off |
| `hologram` | on, 8 blocks | The text above each generator; its lines are in `messages.yml`. No hologram plugin needed |
| `wand` | 1.5x, 100 uses, 50,000 | The sell wand of the shop; `price: 0` takes it out |

## Events and KOTH

| Key | Default | Meaning |
|---|---|---|
| `everyMinutes` | 60 | Minutes between two events; 0: only by hand |
| `times`, `zone` | none | Times of day such as `["18:00", "21:30"]` at which an event starts instead |
| `minutes` | 5 | How long one takes |
| `minPlayers` | 2 | None starts by itself with fewer players |
| `events` | sell, speed, drops, heist | Type, strength and weight of each |
| `koth.speed`, `koth.minutes` | 1.5, 15 | What the winner's clan gets |

## Boosts

A boost makes the generators of one player faster (`speed`) or their sales better (`sales`) for a while. Give one with `/gens boost`, also
from the console (crates, votes, codes), or sell it in the server shop with `product: gens_boost:speed:2:30` (kind, multiplier, minutes).
The same strength again makes it longer; another strength has to wait until the running one ends. The time runs on while the player is offline.

## Prestige and season

| Key | Default | Meaning |
|---|---|---|
| `prestige.max` | 10 | How often; 0: off |
| `prestige.generators`, `prestige.price` | 5, 10,000,000 | Generators of the best tier and money it takes |
| `prestige.salePercent`, `prestige.slots` | 10, 2 | The lasting gain of each level |
| `days` | 30 | Length of a season; 0: none |
| `prizes` | places 1 to 10 | Money, items or commands by place |

A season that ends while the server is off is closed on the next start. Generators stay when a season ends.
