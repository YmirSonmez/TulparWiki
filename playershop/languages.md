---
title: Languages
description: Turkish and English are included; how to change any line of Player Shop's text.
order: 5
---

# Languages

Turkish and English ship in the jar. Players choose their language with `/language`, and each player sees the text in
that language.

## Where the texts are

- `messages.yml`: every chat message (purchases, refusals, auction results, notices).
- `menus/` and `dialogs/`: menu and form texts (the Turkish source).
- `lang/en/`: the English texts, in the same paths as the source: `lang/en/messages.yml`, `lang/en/menus/shop_view.yml` and so on.

## Overriding one line

Edit the matching key in `lang/en/messages.yml`, keeping every `{token}`, for example `{amount}`, `{item}` and `{price}`.
A key left out shows in Turkish. Reload with `/pshop admin reload`.

## Admin web editor

`/language admin web` opens the translation editor in a browser, where you can edit every language file without touching the
server files.

Any other language is one file per config: copy the English folder to a new language code and translate it.
