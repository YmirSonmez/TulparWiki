---
title: Tulpar XpVouchers
description: "Free experience vouchers for Paper servers: turn experience into an item, trade or store it, and redeem it with a right click."
---

# Tulpar XpVouchers

![Tulpar XpVouchers](/market/xpvouchers/banner.png)

A player turns experience into a voucher item, paying the tax the server sets. The voucher can be stored, traded or given
away, and a right click brings the experience back.

![Redeeming four vouchers](/market/xpvouchers/02-postcard.gif)

## Requirements

- Paper 1.21.4 or newer, up to 26.4, or a fork of it (played on 26.3; started on 1.21.4 and 1.21.8; built against 26.4). Spigot and Folia are not supported.
- Java 21 or newer
- Nothing else: one jar, no database, no TulparCore or TulparBootstrap

## Installation

1. Put `TulparXpVouchers-2.0.0.jar` into `plugins/`.
2. Restart the server. `plugins/TulparXpVouchers/` appears with `config.yml` and `lang/`.

## Coming from version 1

XpVouchers 1.0 is now Tulpar XpVouchers 2.0.0.

1. Delete the old `XpVouchers` jar. **Keep the folder `plugins/XpVouchers/`.** While the old jar is there, the new plugin
   stays off and says so in the log.
2. Add `TulparXpVouchers-2.0.0.jar` and restart.

On its first start the new plugin reads `plugins/XpVouchers/config.yml` once. It never changes or deletes that file.

**Keeps working:** every voucher players already own, `/xpvoucher`, `/xpwithdraw`, `/xpdepo`, `create` (`withdraw`),
`give`, `reload`, and the permissions `xpvouchers.give` and `xpvouchers.reload`.

**Carried over:** the tax rate, smallest and largest amount, most packages per click, stacking, Mending, disabled worlds,
sound, particles, the voucher's look (name, lore, material, glow, custom model data, head texture or owner) and the level
packages (level and icon).

**Not carried over:** your messages, your menus (including package names, lore and slots, and command buttons) and renamed
commands, subcommands or permissions from the `commands:` section. The new menu and texts come from `lang/`.

The carried name and lore are written to `voucher.name` and `voucher.lore`, so new vouchers look as before. Empty them to
use the text of the language file.

**Behaves differently:**

- Disabled worlds now block making vouchers too, not only redeeming them.
- Nothing is made or redeemed in creative or spectator mode, so that copied items cannot become experience.
- Without room in the inventory no experience is taken (before, the voucher was dropped).
- Above level 20,000 nothing is moved.
- Sneak and right click redeems the whole stack.
- Right click on a chest, door or table opens it; sneak to redeem there.

## Commands

| Command | What it does | Permission |
|---|---|---|
| `/xpvoucher` (`/xpwithdraw`, `/xpdepo`) | The menu | `tulparxpvouchers.use` (everyone) |
| `/xpvoucher create <points\|30L\|all>` (`withdraw`) | A voucher paid with your experience | `tulparxpvouchers.use` (everyone) |
| `/xpvoucher give <player> <points\|30L>` | A free voucher, also from the console | `tulparxpvouchers.give` (op) |
| `/xpvoucher reload` | Read the files again | `tulparxpvouchers.reload` (op) |

`30L` means what level 30 is worth counted from nothing (1395 points). Redeeming a voucher needs no permission.

## Points, levels and tax

A voucher holds experience **points**. A level costs more the higher it is, so the same voucher raises a low level far
more than a high one. The tax is paid on top, rounded up: at 15 percent a voucher of 1395 points costs 1605.

## What a voucher cannot do

It cannot be placed, eaten or thrown by a dispenser, and it does not go into a crafting table, crafter, anvil, grindstone,
smithing table, loom, cartography table, stonecutter, enchanting table, brewing stand, furnace, beacon or villager trade.
Chests, shulker boxes, hoppers and trading between players work as with any item.

## Configuration

```yaml
# Tulpar XpVouchers - https://ymirsonmez.github.io/TulparWiki/xpvouchers/
# Amounts are experience points. Level 30 from nothing is 1395 points.

# The file in lang/ that players read: en, tr, or a copy of your own.
language: en

# Paid on top of a voucher, in percent: a 1000 point voucher at 15 costs 1150. Rounded up. 0 = no tax.
taxPercent: 15

# The smallest voucher a player can make from a chosen amount or "all". Level packages are not limited.
minWithdraw: 1395

# The largest one. 0 = no limit.
maxWithdraw: 0

# The most vouchers of a level package one shift-click makes.
maxPerClick: 64

# false = a voucher never stacks.
allowStacking: true

# true = redeemed experience repairs Mending gear first, as orbs would.
applyMending: false

# Played when a voucher is made or redeemed, for example entity.player.levelup. '' = none.
sound: entity.player.levelup

# Around the player who redeems, for example HAPPY_VILLAGER. '' = none.
particle: HAPPY_VILLAGER

# No vouchers are made or redeemed in these worlds (arenas, events).
disabledWorlds: []

# Who made, got and redeemed what, in plugins/TulparXpVouchers/vouchers.log.
logFile: true

# The ready-made vouchers in the menu, at most 7. level = what that level is worth from nothing.
levelPackages:
  - level: 30
    icon: EXPERIENCE_BOTTLE
  - level: 50
    icon: ENCHANTED_BOOK
  - level: 100
    icon: NETHER_STAR

# The voucher item.
voucher:
  material: PLAYER_HEAD
  glowing: true
  customModelData: 0
  # For a player head: the base64 texture or a textures.minecraft.net URL, or else the name of a player.
  skullTexture: 'eyJ0ZXh0dXJlcy...'
  skullOwner: ''
  # Empty = the text of the language file. <xp> and <level> are filled in, MiniMessage colours work.
  name: ''
  lore: []
```

Every voucher made, given and redeemed is written to `plugins/TulparXpVouchers/vouchers.log` (`logFile`).

## Texts and languages

English and Turkish are in `lang/en.yml` and `lang/tr.yml`; `language:` in `config.yml` chooses one for the whole
server. For another language, copy a file, translate it and write its name there. Colours are
[MiniMessage](https://docs.advntr.dev/minimessage/format.html). An empty text switches a chat message off. A line that is
missing from your file comes from the jar.

A voucher keeps the text it was made with: changing the language or the lore does not rewrite vouchers that exist.

## Questions

**Can a player get experience for nothing?** Not through making and redeeming: a round trip always loses exactly the tax,
and nothing with a tax of 0. Keep an eye on who has `tulparxpvouchers.give` and creative mode.

**Does redeeming repair Mending gear?** Only with `applyMending: true`.

**A voucher says it has no amount.** Its data is broken (for example made by a wrong command). It is not taken.
