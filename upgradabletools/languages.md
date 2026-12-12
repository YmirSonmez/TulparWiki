---
title: Languages
description: Turkish and English are included. How to change any text of Tulpar Upgradable Tools.
order: 5
---

# Languages

Turkish and English are included in the jar.

| Texts | Where |
|---|---|
| Chat messages, action bar, titles | `messages.yml` and `lang/en/messages.yml` |
| Menus | `menus/*.yml` and `lang/en/menus/*.yml` |
| Stat names | `stats.yml` and `lang/en/stats.yml` |
| Token (mastery item) names | `tokens.yml` and `lang/en/tokens.yml` |

Lines in `lang/en/` replace the Turkish ones for players whose client is English. A line you do not translate stays Turkish.

To change one line, edit the English file and run `/mastery admin reload`. To use another language, copy the English file and translate it.

Use `/language` in game to pick a language, and `/language admin web` to edit translations in the browser.

Note: group names, ability names and descriptions and kill effect names are in Turkish in this version (see `groups/*.yml` and `abilities/*.yml`).
