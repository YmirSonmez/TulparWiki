---
title: Tulpar Fishing
description: Catch games for every bite, rarities, rod upgrades and scheduled fishing tournaments.
---

# Tulpar Fishing

![Tulpar Fishing](/market/fishing/banner.png)

Tulpar Fishing replaces vanilla fishing. Every bite comes from a fish table and is played as a short catch game:
the fish picks its game, every game has a time limit, and a fish that gets away is gone. Players upgrade their
rod, record every species in the catalog, and join tournaments that run on a schedule and pay the top places.

## Features

- Eight catch games: Strike, Fill, Hold, Advanced Hold, Reel, Advanced Reel, Speed and Dance
- Fish tables with rarity, length, water or lava, biome, day or night and weather
- Five rod upgrades: bite speed, luck, ease and a chance of a second fish
- A catalog of every species caught
- One-time rewards for filling the catalog
- Loot drops that can come up with a catch
- Scheduled tournaments with seven types, a boss bar, standings and prizes
- Practice mode for every game without a fish

## Requirements

- Paper 26.3 – 26.4 (Folia supported)
- Java 25
- TulparBootstrap (required; included in the download)
- A database: scores, the catalog and the tournament history are stored in it
- Optional: Vault (rod prices and money prizes), PlaceholderAPI, Floodgate (simpler Bedrock view), TulparEssentials (shop sale of fish)

## Installation

1. Download Tulpar Fishing and put every jar from the download into `plugins/` (TulparBootstrap is included).
2. Start the server once.
3. Set the database in the TulparBootstrap config. The plugin will not open without one.
4. Restart the server.

## First five minutes

1. Type `/fishing admin giverod <your name> 5` to get a rod (admin).
2. Cast into water and wait for the bite. The action bar shows the controls.
3. Type `/fishing tutorial` to try each game without a fish.
4. Type `/fishing rod` to see the rod's bonuses and the next upgrade.
5. Type `/fishing tournament` to see the next scheduled tournament.

See [commands](./commands), [configuration](./configuration), [catch games](./catch-games), [tournaments](./tournaments).
