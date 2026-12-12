---
title: Menus
description: The menus and dialogs Tulpar Rankup ships, what each one shows, and how to restyle them.
order: 4
---

# Menus

Tulpar Rankup ships two kinds of screen: the rank ladder, which is a chest menu, and the `/vip` dialog.

## Rank ladder (`/rankup`)

File: `plugins/TulparRankup/menus/rankup.yml`.

- Five rows. Ranks fill the middle three rows in ladder order, one slot per rank.
- Each rank shows its state: **owned** (done), **next** (the one `/rankup` buys, with a glow), or **locked**.
- The lore lists the requirements and rewards of the rank, and the perks its group unlocks.
- The **next rank** button in the top row buys the next rank. A failed rankup shows the reason in chat.
- When the player is at the top, the button says so. Staff use `/rankup editor` to change ranks.

## VIP dialog (`/vip`)

Files: `plugins/TulparRankup/dialogs/vip/vip.yml` and `dialogs/vip/vip_tier.yml`.

- The first page shows the player's package and the days left. Each package is one button.
- The tier page shows the package icon, its advantages, its gift, and a back button.
- Both pages close when the player clicks a button or presses Esc. They are information screens, not waiting screens.
- The "get VIP" button goes to the store in `modules/vip/config.yml`. The "see the kit" button runs the tier's `kitCommand` as the player, when one is set.

## Restyling

Every item, name, lore line and slot is in the file above. Lines that show ranks, rewards or perks come from
`modules/templates/config.yml`, so one change there updates the ladder and the VIP dialog together. Use
the platform's menu guide for the menu syntax.
