---
title: Languages
description: Turkish and English ship in the jar. How to override one line, add a language, or edit translations in the browser.
order: 5
---

# Languages

Turkish and English ship in the jar. Players choose their language with `/language`, and the server uses each player's
language for every message, menu and dialog.

## Where the texts are

| Files | Content |
|---|---|
| `messages.yml`, `messages-pit.yml`, `messages-rooms.yml` | Chat messages, feed and event texts |
| `config.yml` | Hotbar item names and lore in the ghost state |
| `menus/*.yml` | Menu titles, item names and lore |

Each Turkish file has an English twin under `lang/en/` in the jar. Other languages use the same paths.

## Overriding one line

Edit the file in `plugins/TulparPvpSeason/` and run `/pvpadmin reload`. Keep the `{placeholders}` inside the text as
they are, for example `{mode}` or `{kit}`.

## Browser editor

`/language admin web` opens a web page where you can edit the translations of every plugin on the server.
