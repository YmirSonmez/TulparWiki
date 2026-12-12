---
title: Languages
description: Turkish and English are included. How the texts are stored and how to change one line.
order: 7
---

# Languages

Turkish and English are included in the jar. Each player sees the texts in the language their Minecraft client uses, or the one they
pick with `/language`.

## Where the texts are

- `plugins/TulparKoth/messages.yml`: every player-facing text (the source, Turkish).
- Built-in English: `lang/en/messages.yml` inside the jar.

## Changing one line

Open `messages.yml` and change the text. Keep every `{token}` (for example `{name}`, `{player}`) and every tag like `<click>` or `<hover>`.
Colours are free. A line you change becomes its own translation; the other lines keep theirs.

## Other languages and admin web

- Any other language is one file per config, under `lang/<code>/`.
- `/language admin web` opens a browser editor for the translations.
