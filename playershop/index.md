---
title: Player Shop
description: Physical player shops, the Global Bazaar, timed auctions, buy orders and ads for Paper 26.3 – 26.4.
---

# Player Shop

![Player Shop](/market/playershop/banner.png)

Tulpar Player Shop is a player trading system. Players place **shop blocks** in the world, sell or buy from them, browse
one **Global Bazaar** across the server, bid in **timed auctions**, leave **buy orders** that wait for a price and bid for
**ad slots**. Stock is kept in one record that every channel uses, so a physical shop and the Bazaar never sell the same
last item twice. Money and items are written through a ledger, and bids and order budgets are held in escrow.

## Features

- **Physical shops:** sell and buy shops, five levels of capacity, a hologram over each shop, move or hand over.
- **Global Bazaar:** search, sort, categories, favourites, followed sellers, default fees of 10% on each side.
- **Auctions:** queued, started together on the clock, escrowed bids, anti-snipe, commission.
- **Buy orders:** watch a price, auto buy, or buy now.
- **Ads:** bid for the home page, a category, a product group or a featured shop.
- **Trust:** ratings, a trusted-seller mark, reports on completed trades.

## Requirements

- Paper 26.3 – 26.4 (Folia supported), Java 25
- TulparBootstrap (required; included in the download)
- TulparEssentials
- Optional economies: Vault, PlayerPoints, CoinsEngine, ExcellentEconomy
- Optional build checks: WorldGuard, GriefPrevention
- A database (`database.yml`). Without one, shops and earnings reset on restart and the console warns you.

## Installation

1. Put every jar from the download into `plugins/` (TulparBootstrap is included). Also install Tulpar Essentials (sold separately).
2. Start the server once. The plugin creates `plugins/TulparPlayerShop/` with `config.yml`, `messages.yml`, `commands.yml`,
   `appearance.yml`, `teleport.yml`, `notifications.yml`, `menus/` and `dialogs/`.
3. Set up the database, then restart.

## First five minutes

1. Type `/pshop menu`. The hub opens: Global Bazaar, Auctions, Orders, My shops, Collect, More.
2. Type `/pshop basket` to get a shop basket. Place it on a block and fill in the form that opens (product, price, stock).
3. Open the Global Bazaar with `/bazaar` and look for your product. Your shop appears there at once.
4. Try an auction with `/ah`, or queue one with `/pshop auction create` while holding the item.

See [commands](./commands), [configuration](./configuration), [menus](./menus), [languages](./languages) and [faq](./faq).
