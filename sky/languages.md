---
title: Languages
description: Turkish and English texts in Tulpar Sky, and how to change them.
---

# Languages

Turkish and English ship in the jar. The server language decides which one players see; a player's own language is used
where the platform supports it.

## Where the texts are

| Texts | Turkish (source) | English |
|---|---|---|
| Plugin messages | `messages.yml` | `lang/en/messages.yml` |
| Fly | `modules/fly/config.yml` | `lang/en/modules/fly/config.yml` |
| Fly coupons | `modules/fly/coupons.yml` | `lang/en/modules/fly/coupons.yml` |
| Ads | `modules/ad/messages.yml` | `lang/en/modules/ad/messages.yml` |
| Ad packages | `modules/ad/packages.yml` | `lang/en/modules/ad/packages.yml` |
| Reveal | `modules/reveal/config.yml` | `lang/en/modules/reveal/config.yml` |
| Lava | `modules/lava/config.yml` | `lang/en/modules/lava/config.yml` |
| Menus | `menus/...` | `lang/en/menus/...` |

## Overriding one line

Open the English file, find the key and change its text. Keep every `{token}` (for example `{player}`) and every
MiniMessage tag. Run `/tulparsky reload` afterwards.

## Other languages

Copy a language folder to a new code, translate its files, and point the server language at it. `/language admin web`
edits translations in the browser.
