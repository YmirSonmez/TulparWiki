---
title: Harvest
description: "Farms and mines that grow back for each player, with one tool that keeps getting stronger."
---

# Harvest

![Harvest](/market/harvest/banner.png)

A field on a server is empty as soon as three players work on it. In Tulpar Harvest everybody sees their own: what you break is gone
for you and comes back seconds later, and the player next to you still has every plant.

Breaking brings points, points buy enchants, and after a while one swing takes half the field. The same tool turns into a pickaxe in
the mine, with enchants of its own.

## Features

**Farms and mines**

- Every player has the whole field to themselves: a broken block is broken only for the one who broke it
- Blocks come back after 3 seconds, or whatever you set for that zone
- The world itself never changes, so nothing has to be restored after a crash
- Mark two corners, type one command, done

**One tool**

- A hoe in the farm, a pickaxe in the mine, by itself
- Ten tiers from wood to netherite
- Bound to its player: it cannot be dropped, stored, traded or lost by dying
- 18 enchants, among them Explosion, Laser, Lightning, Stampede and Runaway Cart; a new one is one more file

**Progress**

- Points buy enchants, money buys tool tiers and a bigger sack
- Farm and mine have their own level, prestige and ranking
- Each prestige brings 5% more points for good and opens new enchants and blocks
- A streak for breaking without a pause: 20% more XP for 45 seconds

**PvP, if you want it**

- In a zone with `pvpLoot` whoever dies loses 25% of the goods in their sack to the killer
- Not between clan mates, second accounts or the same two players twice in ten minutes

## Requirements

- Paper 26.3 – 26.4 (Folia declared, not yet tested there), Java 25
- **TulparBootstrap** (required; included in the download)
- Vault and an economy plugin, or another currency in `economy`. Without one breaking and enchants work, but nothing can be sold or bought with money
- Optional: TulparGens, TulparClan, TulparCrates, TulparEssentials (`/preferences`), PlaceholderAPI

## Installation

1. Put every jar from the download into `plugins/` (TulparBootstrap is included), with Vault and an economy plugin, and start the server.
2. Build a field of grown wheat. Type `/harvest zone wand`, left-click one corner and right-click the other.
3. Type `/harvest zone create farm farm`. Step in, the hoe is in your hand.

See also: [commands](./commands), [configuration](./configuration), [zones](./zones), [enchants](./enchants), [languages](./languages), [placeholders](./placeholders), [faq](./faq).
