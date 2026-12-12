---
title: Languages
description: Turkish and English ship in the jar; how to change one text or add a language.
order: 5
---

# Languages

Turkish and English are included. Each player sees the language they chose with `/language`.

## Where the texts are

| Texts | File |
|---|---|
| Feedback messages | `messages.yml` (English under `lang/en/messages.yml`) |
| Chat tokens, share links, name hover | `config.yml` (English under `lang/en/config.yml`) |
| Menus | `menus/*.yml` (English under `lang/en/menus/`) |
| Option names and descriptions | `catalog/<slot>.yml` |

## Changing one line

Find the key in the file and edit its value. Keep every `{token}` (for example `{player}`, `{value}`) and every tag such
as `<click>` or `<icon>`. Colours are free to change.

## Adding a language

Create the same files under `lang/<code>/` and translate the values. `/language admin web` edits translations in the
browser.
