---
title: Languages
description: Turkish and English included, how texts are stored, and how to override one line.
---

# Languages

Turkish and English ship in the jar. Turkish is the source language; English is in `lang/en/`.

## Where the texts are

| Path (inside the jar, and in the plugin folder after override) | Holds |
|---|---|
| `lang/en/modules/<module>/messages.yml` | Player messages of one module |
| `lang/en/modules/<module>/config.yml` | Texts of a module's config (for example shop) |
| `lang/en/menus/<feature>.yml` | Menu titles, names and lore |
| `lang/en/dialogs/<feature>.yml` | Dialog texts |

A key is a path inside that file. Keep every `{token}` and every `<click>`, `<hover>`, `<icon>`, `<lang>` tag; colours
are free to change.

## Override one line

Copy the line into your own file under the same path, change the text, and reload. A key you leave out shows the
default for the player's language.

## Changing language per player

Players choose their language with `/language`. Admins edit translations in the browser with `/language admin web`.

## Adding another language

Create one file per config under a new language folder, copying the structure of `lang/en/`. Translate the texts,
keep the tokens and tags, and reload.
