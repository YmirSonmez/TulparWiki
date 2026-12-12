---
title: Commands
description: Every Player Shop command, its permission, and how to rename or switch them off.
order: 2
---

# Commands

Most features live in menus. The commands below are shortcuts into them. Every argument tab-completes, and a wrong or
missing argument shows that subcommand's own usage.

## Player commands

| Command | What it does | Permission |
|---|---|---|
| `/pshop` (`/ps`, `/playershop`) | Lists the subcommands you may use | `tulparplayershop.use` |
| `/pshop menu` (`/pshop m`) | The trade hub | `tulparplayershop.use` |
| `/pshop bazaar` | Global Bazaar | `tulparplayershop.use` |
| `/pshop favorites` | Bazaar showing your favourite products | `tulparplayershop.use` |
| `/pshop shops` | Your shops | `tulparplayershop.use` |
| `/pshop basket` | Gives a shop basket, while you are under your shop limit | `tulparplayershop.use` |
| `/pshop collect` | Receive money and items owed to you | `tulparplayershop.use` |
| `/pshop orders` | Your buy orders | `tulparplayershop.use` |
| `/pshop profile [player]` | A trade profile | `tulparplayershop.use` |
| `/pshop history` | Your trades; rate or report one | `tulparplayershop.use` |
| `/pshop notifications` | Choose the notices you get | `tulparplayershop.use` |
| `/pshop ads` | Ad centre | `tulparplayershop.ads` |
| `/pshop auction` | Auction centre | `tulparplayershop.auctions` |
| `/pshop auction create` | Queue the item in your hand as an auction | `tulparplayershop.auctions` |
| `/pshop auction history` | Your auctions and bids | `tulparplayershop.auctions` |
| `/bazaar` | Opens the Global Bazaar directly | `tulparplayershop.use` |
| `/ah` | Opens the auction centre directly | `tulparplayershop.auctions` |

## Staff commands

| Command | What it does | Permission |
|---|---|---|
| `/pshop admin` | Staff panel (bare), or a staff subcommand | `tulparplayershop.admin` |
| `/pshop admin shops` | Every shop | `tulparplayershop.admin` |
| `/pshop admin auctions` | Every auction | `tulparplayershop.admin` |
| `/pshop admin ads` | Ad slots | `tulparplayershop.admin` |
| `/pshop admin player <name>` | What a player has in the trade system | `tulparplayershop.admin` |
| `/pshop admin give <player> [amount]` | Gives shop baskets | `tulparplayershop.admin` |
| `/pshop admin reload` (`rl`) | Reloads the settings | `tulparplayershop.admin` |
| `/pshop admin enable` / `disable` | Opens or closes trading (in memory; a restart opens it again) | `tulparplayershop.admin` |
| `/pshop admin auctions start\|end\|cancel\|restart\|extend` | Controls one auction | `tulparplayershop.admin` |
| `/pshop admin ads close\|start\|end\|extend\|give` | Controls ad slots | `tulparplayershop.admin` |

## Permissions

| Node | Default | Gives |
|---|---|---|
| `tulparplayershop.use` | everyone | Hub, Bazaar, shops, collect, profile, history, notifications |
| `tulparplayershop.auctions` | everyone | Auction centre, bids, creating auctions |
| `tulparplayershop.ads` | everyone | Bidding for ad slots |
| `tulparplayershop.orders.watch` | everyone | Watch-mode buy orders (no money held) |
| `tulparplayershop.orders.auto` | everyone | Auto-buy orders (money held) |
| `tulparplayershop.orders.buynow` | everyone | Buying from an order right away |
| `tulparplayershop.teleport` | nobody | Teleporting to a shop from the Bazaar |
| `tulparplayershop.admin` | op | Staff panel and every admin command |

A feature whose permission you lack stays visible in its menu, dimmed, with the reason.

## Renaming and disabling commands

The commands file is `plugins/TulparPlayerShop/commands.yml`. Each command has a `name`, an `enabled` switch, `aliases` and
a `permission`:

```yaml
commands:
  root:
    name: "pshop"
    enabled: true
    aliases: ["ps", "playershop"]
    permission: "tulparplayershop.use"
  bazaarShortcut:
    name: "bazaar"
    enabled: true
    aliases: []
    permission: "tulparplayershop.use"
```

Set `enabled: false` to switch a command off. Reload with `/pshop admin reload`.
