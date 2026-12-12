---
title: Languages
description: Turkish and English are included. Where each Tulpar Rankup text lives and how to change one line or add a language.
order: 6
---

# Languages

Tulpar Rankup ships Turkish and English in the jar. Players pick their language with `/language`, or it follows their game client.

## Where the texts are

Every text is a file, under `plugins/TulparRankup/`:

- `modules/rankup/messages.yml`: rank menu and `/rankup` messages
- `modules/rankup/config.yml`: requirement names and the rank names and messages
- `modules/vip/messages.yml`: coupon, purchase and VIP messages
- `modules/vip/config.yml`: tier names
- `modules/templates/config.yml`: reward and perk lines
- `menus/rankup.yml` and `dialogs/vip/*.yml`: menu and dialog texts

## Changing one line

Find the key in the file and change its value. Keep every `{token}` (for example `{quantity}` or `{tier}`) and every tag
such as `<click>`, `<hover>` or `<sprite:...>`. Colours can be changed freely. Run `/rankup reload` to apply it.

## Adding a language

Add one file per config under the language folder for that language, with the same path. Only the lines you change need to be
there; any line you leave out shows in Turkish. `/language admin web` edits every translation in the browser.
