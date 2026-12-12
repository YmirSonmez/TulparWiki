---
title: Languages
description: Turkish and English ship in the Tulpar HUD jar. How to override a line or add another language.
---

# Languages

Turkish and English ship in the jar. Each viewer sees the HUD texts in their own language: sidebar, tab header and footer, boss bars, nameplates and custom placeholders.

## Where the texts are

| Path | Holds |
|---|---|
| `lang/en/scoreboard.yml` | English sidebar lines |
| `lang/en/tab.yml` | English tab header and footer |
| `lang/en/custom-placeholders.yml` | English tips and news text |
| `lang/en/messages.yml` | English command replies |

Turkish is the source language, written in the main config files (`scoreboard.yml`, `tab.yml`, and so on).

## Overriding one line

Copy the language file you want to change into `plugins/TulparHud/lang/en/` and edit it. Keep every `{token}` and every tag such as `<icon:...>`, `<head:...>` and `<click>`; a translation whose tokens do not match is not used, and a warning is logged.

If you change the default `scoreboard.yml` or `tab.yml`, write your own `lang/en/` file as well. The shipped English texts fit the default layout only.

## Adding a language

Create `lang/<code>/` with the same file names and translate them. Players whose client language is that code see it. Then run `/hud reload`.

## Editing in the browser

`/language admin web` opens the translation editor in your browser.
