---
title: Languages
description: Turkish and English are included. How the texts are stored and how to change one line or add a language.
order: 5
---

# Languages

Turkish and English ship in the plugin's jar. Each player sees the texts in their own language when the client
language is supported; the console uses the server language.

## Where the texts are

| Texts | File (English in `lang/en/`, source Turkish in the jar) |
|---|---|
| Command and admin messages | `messages.yml` |
| Shared bet, duel and ignore messages | `shared-messages.yml` |
| Menus | `menus/*.yml` |
| Chat games | `modules/chat/config.yml` |
| Math and objective games | `modules/math/config.yml`, `modules/objective/config.yml` |
| Coin flip, dice duel, jackpot, slots | `modules/<game>/messages.yml` and `gui.yml` |

## Changing one line

Open the English file, find the key and edit the text. Keep the `{placeholders}` and the MiniMessage tags as they are.
Each line has a source guard below it; keep it when you edit the text.

## Adding a language

Add a folder under `lang/` with the language code and copy the files into it. Use `/language admin web` to edit
translations in the browser.
