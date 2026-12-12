---
title: FAQ
description: Common questions and setup mistakes for Player Shop.
order: 7
---

# FAQ

## My shop disappeared after a restart.

Shops are stored in the database. Without a database (`database.yml` not set up) the console warns that shops, earnings and
history reset on restart. Set up MySQL/MariaDB or SQLite through the platform config, then restart.

## Money went out but I got no item.

Purchases write the trade to the database and deliver items at once. If the inventory was full, the item goes to your
delivery boxes: type `/pshop collect`. Offline sellers' money waits the same way.

## I am a seller and my earnings have not arrived.

If you were offline when the sale happened, the money waits in your collect list. Log in and run `/pshop collect`.

## Why can I not buy from my own shop?

`shops.allowOwnTrades` is off by default: owners cannot buy from their own shop, because it only inflates the statistics.

## A bid was refused with "too low".

Your bid must be above the current highest bid by at least the minimum increment. The message shows the exact minimum.

## Auctions never start.

The queue starts groups on the clock (every `groupIntervalMinutes`, 15 by default). Check the time zone in `auctions.timeZone`
and whether `/pshop admin enable` is on.

## The shop block vanished.

A shop block is removed when its shop is deleted or moved. Shops can be broken only by their owner through the menu; the
block is protected against breaking, pistons and explosions.

## Can I change the currency of a shop?

Yes, from the shop's manage menu, but not while a buy shop's budget is still in use: empty the budget first.

## The shop's currency is locked.

You (or the shop's owner) lost the permission for that currency economy. Items and balance are safe; the shop stays locked
until the permission is back.

## Can I rename or turn off commands?

Yes, in `commands.yml`. Each command has `name`, `enabled`, `aliases` and `permission`. See [commands](./commands).

## Does it work across servers?

Each server keeps its own shops. There is no cross-server Bazaar yet.
