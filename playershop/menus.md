---
title: Menus
description: The menus Player Shop ships and how to restyle them.
order: 4
---

# Menus

Every player screen is a menu file in `plugins/TulparPlayerShop/menus/`. Their English texts are in
`lang/en/menus/`. Restyling works the same way as on every Tulpar plugin: see the [platform menu guide](/platform/menus).

## The trade hub (`main.yml`)

`/pshop menu` shows the hub. The head is your trade profile and opens it. The row of buttons:

| Button | Opens |
|---|---|
| Global Bazaar | `bazaar.yml`: every product with a listed shop |
| Auctions | `auctions.yml`: live and queued auctions |
| Orders | `orders.yml`: your buy orders |
| My shops | `shops.yml`: your shops, with `shop_manage.yml` for each |
| Collect | Money and items owed to you |
| More | `more.yml`: ads, trade history, notifications |

Only the often-used actions sit on the hub. Rarely used ones sit under More. A button whose permission you lack stays on
the hub, dimmed.

## Menu files

| File | What it does |
|---|---|
| `main.yml`, `more.yml`, `_common.yml` | Hub, More and shared layout |
| `bazaar.yml`, `bazaar_shop.yml`, `bazaar_product.yml`, `bazaar_seller.yml`, `bazaar_follows.yml` | Global Bazaar: list, a shop, a product, a seller, followed sellers |
| `shops.yml`, `shop_view.yml`, `shop_manage.yml`, `shop_settings.yml`, `shop_history.yml` | Your shops and visitors' view |
| `shop_product*.yml` | Product picker used by shop, order and auction forms |
| `auctions.yml`, `auction_view.yml`, `auction_queue.yml`, `auction_history.yml` | Auction centre and live view |
| `orders.yml`, `order_edit.yml` | Buy orders |
| `ads.yml`, `ad_mine.yml` | Ad centre |
| `notifications.yml`, `trade_history.yml`, `price_history.yml`, `reviews.yml`, `profile.yml` | Notices, trades, price history, ratings, profile |
| `admin*.yml` | Staff panel and its lists |

Forms that take a value (shop, order, auction, ad bid) are dialogs in `dialogs/`.

## Restyling

Edit the `layout` (one row of characters per line) and the `items` (material, name, lore). Keep the `{token}` placeholders
inside each text. Run `/pshop admin reload` to see the change.
