---
title: Market
order: 2
description: Categories, prices, selling, discounts and the admin tools of the market.
---

# Market

The market is a menu of categories and items. Players buy and sell from it; admins set prices, slots and discounts.

## Players

| Command | What it does |
|---|---|
| `/shop` | Opens the market (also `/market`, `/store`) |
| `/sell` | Opens the sell menu |
| `/sell hand` | Sells the item in your hand |
| `/sell all` | Sells every sellable item in your inventory |
| `/history` | Your purchase and sale history |

## Discounts (admins)

| Command | What it does |
|---|---|
| `/shopadmin discount start <target> <percent> [duration]` | Starts a discount. Target: `*` (whole market), a category, or `category/item`. Duration like `30m`, `2h`, `1d12h`; leave it out for no end. |
| `/shopadmin discount stop <id \| target>` | Stops a discount |
| `/shopadmin discount list` | Lists running discounts with time left |
| `/shopadmin discount menu` | The same list in a menu |

A discount only lowers the buy price. The highest discount that applies to an item is used; discounts do not add up.
Discounts are kept across restarts and can be announced to the server.

## Item slots

A category file can place an item on a fixed slot and page:

```yaml
items:
  diamond:
    material: DIAMOND
    buyPrice: 500
    slot: 13
    page: 1
```

In game, `/shopadmin slot <category/item> <slot|none> [page]` writes the same fields.

## Placeholders

`%tulparshop_discount%` (market-wide discount), `%tulparshop_discount_<category>%`, `%tulparshop_buy_<category>/<item>%`
and `%tulparshop_sell_<category>/<item>%` (current buy and sell price, including discounts) work with PlaceholderAPI.
