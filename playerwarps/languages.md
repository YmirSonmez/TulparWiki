---
title: Languages
description: Turkish and English ship in the jar. How to change one line or add a language.
order: 5
---

# Languages

Turkish and English are included. Players see the language they chose.

- Messages: `messages.yml`, English in `lang/en/messages.yml`.
- Menus: `menus/*.yml`, English in `lang/en/menus/`.
- Dialogs: `dialogs/*.yml`, English in `lang/en/dialogs/`.
- Config texts (category names): `config.yml`, English in `lang/en/config.yml`.

To override one line, edit the matching key in the file of your language. A key left out of a language file shows the
Turkish source text until it is translated.

Use `/language` to choose a language and `/language admin web` to edit translations in the browser.
