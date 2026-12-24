---
title: Farmer
description: Claim farmer NPC that stores everything dropped in your claim, with per-product levels, sales and members.
---

# Tulpar Farmer

![Tulpar Farmer](/market/farmer/banner.png)

A farmer is an NPC you place inside your claim. Every plain item that drops in that claim goes into the farmer's
storage instead of the ground. Each material has its own storage, its own level ladder and its own capacity. You take
items back, sell them from the menu, or let a full product sell itself while you are online.

Features:

- Per-product storage with levels; a higher level stores more and pays a lower tax
- Sell one product or everything (Sell all) from the farmer menu
- Auto-sell for a full product while the owner is online
- Optional XP collector, auto-kill and auto-farm (auto-farm is off by default)
- Members with their own rights (view, take, sell, settings)
- Farmer NPC (villager, golem, allay or player skin) with a hologram
- Farmer log of every action, kept 30 days by default

## Requirements

- Paper 26.3 – 26.4, Java 25
- TulparBootstrap (required; included in the download)
- GriefPrevention (the claims the farmer is placed in)
- Optional: Vault (buying farmers and paid upgrades), TulparEssentials (the server shop that buys the items), WorldGuard

## Installation

1. Download Tulpar Farmer and put every jar from the download into `plugins/` (TulparBootstrap is included).
2. Start the server once. Config files appear in `plugins/TulparFarmer/`.
3. Set `buyPrice` and `upgradeEconomy` in `config.yml` if you sell farmers.

## First 5 minutes

1. Type `/farmer buy` to buy a farmer (needs the price in `buyPrice`).
2. Stand in your claim and place the farmer item. Only one farmer per claim.
3. Break a crop, mine something listed in `collectibles.yml`, or kill a mob: the item goes to the farmer.
4. Type `/farmer` in the claim to open the menu, sell a product or take items back.
