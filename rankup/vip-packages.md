---
title: VIP packages
description: How VIP packages work as coupons, how to give them, how they are sold in the shop, and how to define a tier.
order: 5
---

# VIP packages

A VIP package is a LuckPerms group, sold as a **coupon**. A coupon gives the group for a number of days. Packages are
ordered: a higher tier replaces a lower one, and a coupon never moves a player down.

## Giving a coupon

```
/vip give <tier> <days> <gift: true/false> <player>
```

- `<tier>`: the tier id, for example `vip`, `lvip`, `mvip` or `sponsor`.
- `<days>`: how many days the coupon adds.
- `<gift>`: `true` adds the tier's gift (its reward templates) to the coupon; `false` gives the package only.
- `<player>`: an online player. The coupon goes to that player's inventory.

The player right-clicks the coupon to use it. With `bindToRecipient: true` only the recipient can use it. A player who
already has a higher tier gets a message and the coupon is not used.

## Selling in the shop

The platform shop has a ready-made `vip` category that sells these tiers as products. A bought package is handed over as a
coupon when `shopGivesCoupon` is `true` (the default). When it is `false`, the package is applied straight away: it upgrades
the player or adds days.

The shop keeps the price, the discounts and the history. The price and the tier list are set in the shop's own
category file, not in this plugin.

## Defining a tier

Tiers are in `plugins/TulparRankup/modules/vip/config.yml` under `tiers`. The defaults are `vip` (rank 1), `lvip` (2),
`mvip` (3) and `sponsor` (4).

| Field | Meaning |
|---|---|
| `id` | Used in commands and on the coupon. |
| `rank` | Order of the tiers. Higher is more senior. |
| `luckpermsGroup` | The LuckPerms group the coupon grants. Its permissions are the tier's advantages. |
| `displayName` | The name on the coupon and in `/vip`. |
| `material` | The coupon's item. Default `PAPER`. |
| `itemModel` | Optional item model, so each tier can have its own picture. |
| `description` | Extra advantage lines for `/vip`, for advantages no permission can show. |
| `rewards` | The gift: reward templates from `modules/templates/config.yml`. |
| `store` | Where this tier's "get VIP" button goes. Empty uses the module's `store`. |
| `kitCommand` | Optional. The "see the kit" button runs it as the player, without the slash. |

Advantages show in `/vip` when the tier's group has the permission. Inherited permissions count, so a higher tier also
lists what it inherits from a lower one.
