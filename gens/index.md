---
title: Gens
description: "Generators for PvP servers: kill the owner and half of the income is yours."
---

# Gens

![Gens](/market/gens/banner.png)

On most servers the grind and the fighting have nothing to do with each other. In Tulpar Gens they are one game: players place
generators, sell what they make and climb ten tiers, and whoever kills a generator owner takes half of their income for a minute.

The victim is not helpless. Killing the thief ends the heist and brings a bonus, a shield lowers the stolen part, an alarm
shows the way to the thief, and every heist puts a price on the thief's head.

## Features

**Heists**

- A kill sends 50% of the victim's production to the killer for 60 seconds, already sold, plus 10% of the vault at once
- Clan mates within 32 blocks share the heist (TulparClan)
- Killing the thief in time ends the heist and pays a 25% bonus
- 10% of the loot becomes a bounty on the thief: money they do not get, never new money
- A victim who logs out does not save anything

**Generators**

- Ten tiers from coal to netherite; add, change or remove tiers in one file
- Stack up to 64 of a tier in one block
- Upgrade one block or everything you can afford
- A hologram over each block with its tier, stack and income, without a hologram plugin
- Ten levels of production speed, six vault sizes
- Sell from the inventory, the vault or a chest with the sell wand

**Long term**

- Prestige: start over for +10% sales and 2 more generators, ten times
- Seasons of 30 days with a ranking and prizes for the first ten
- An event every hour: double sales, double speed, double drops or a Heist Hour with 75% loot
- KOTH winners get faster generators for their whole clan (TulparKoth)

## Requirements

- Paper 26.3 – 26.4 (Folia declared, not yet tested there), Java 25
- **TulparBootstrap** (required; included in the download)
- Vault and an economy plugin, or another currency in `economy`. Without one generators work, but nothing can be sold or bought
- Optional: TulparClan, TulparKoth, TulparHud (boss bars), TulparEssentials (AFK), TulparQuests, TulparHarvest (generator slots), PlaceholderAPI

## Installation

1. Put every jar from the download into `plugins/` (TulparBootstrap is included), with Vault and an economy plugin.
2. Start the server once.
3. Type `/gens`, put down your free generator and wait ten seconds for the first product. Tiers and prices are in `modules/generator/tiers.yml`.

See also: [commands](./commands), [configuration](./configuration), [heists](./heists), [menus](./menus), [languages](./languages), [placeholders](./placeholders), [faq](./faq).
