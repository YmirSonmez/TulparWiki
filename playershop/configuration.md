---
title: Configuration
description: The Player Shop config file and its important keys, with defaults.
order: 3
---

# Configuration

Path on the server: `plugins/TulparPlayerShop/config.yml`. Other files: `messages.yml` (every player text), `commands.yml`,
`appearance.yml` (shop block and hologram look), `teleport.yml`, `notifications.yml`, `menus/` and `dialogs/`. Change a value,
then run `/pshop admin reload`.

## shops

| Key | Default | Meaning |
|---|---|---|
| `levels` | 256, 512, 1024, 2048, 4096 items | Capacity per level; the upgrade price is set per level (2500, 10000, 40000, 125000 by default) |
| `minUnitPrice` / `maxUnitPrice` | 0 / 1000000000 | Price range a shop may ask or offer |
| `allowOwnTrades` | off | Whether an owner may buy from their own shop |
| `viewRange` | 8 to 128 | Distance in blocks at which a visitor sees the shop's hologram |
| `lowStockPercent` | 0 | Stock warning threshold (0 = never); not used yet |

## bazaar

| Key | Default | Meaning |
|---|---|---|
| `fees` | `default`: buyer +10%, seller -10% | Fees per economy id; `default` covers the rest |
| `allowTeleport` | on | Players may teleport to a shop from the Bazaar |
| `teleportWorlds` | empty | Worlds a Bazaar teleport may go to; empty = every world |
| `recentKept` | 20 | Recently viewed products kept per player |
| `pageSize` | 28 | Shops listed per page of a product |

## auctions

| Key | Default | Meaning |
|---|---|---|
| `durationSeconds` | 600 | How long an auction runs once it starts |
| `minIncrement` | 1 | Smallest raise between bids |
| `groupIntervalMinutes` | 15 | A new group starts on the clock every this many minutes; must divide 60 |
| `groupSize` | 5 | Auctions that start together |
| `commissionPercent` | 5 | Share of the winning bid the server keeps |
| `timeZone` | server's zone | Time zone of the start clock, e.g. `Europe/Istanbul` |
| `minStartPrice` / `maxStartPrice` | 0 / 0 | Starting price range (0 = no limit) |
| `listCooldownSeconds` | 0 | Wait between two new auctions by one seller (memory only) |

## Other sections

- `ads`: the four slots (home, category, product group, featured shop), their minimum bids and durations.
- `orders`: limits for standing buy orders, and how long they last.
- `items`: banned items, custom items and shulker rules.
- `economies`: the currencies players may choose, each with an optional `permission`. The first entry is the default.
- `trust`: when a seller counts as trusted (completed trades, refunds and complaints, and rating average).
- `limits`: per-group limits (`tulparplayershop.limit.<group>` style groups; `default` applies to everyone).
- `security`: safety checks.
- `logs`: how often trade, stock and bid records are written to the database.

Economy ids: `vault`, `playerpoints`, `tulpar:<currency>`, `coinsengine:<currency>`, `excellenteconomy:<currency>`.
