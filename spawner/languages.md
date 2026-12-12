---
title: Languages
description: Turkish and English are included. How to change a line or add a language.
order: 5
---

# Languages

Turkish and English ship in the jar. Each player sees messages and menus in their own client language, and mob names
appear in the language of the player's game client.

## Which files hold the texts

| File | Texts |
|---|---|
| `messages.yml` | Every message the plugin sends (Turkish source) |
| `menus/spawner.yml` | The spawner menu (Turkish source) |
| `config.yml` | Item name and lore of the spawner item |
| `lang/en/messages.yml`, `lang/en/menus/spawner.yml` | English translations |

## Overriding one line

Edit the line in `messages.yml` or in the menu file. The change applies after `/spawner reload`. Keep every `{token}`
and tag in place (for example `{type}` or `<#F8FAFE>`).

## Other languages

Use `/language` in game to pick a language. Staff can edit translations in the browser with `/language admin web`.
A new language is one file per config, in the same layout as `lang/en/`.
