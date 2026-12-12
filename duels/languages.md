---
title: Languages
description: Turkish and English are included, which files hold Duels' texts, how to override one line, and how players choose their language.
order: 8
---

# Languages

Tulpar Duels ships with **English** and **Turkish**. Every text a player sees (messages, menus, dialogs, mode names,
kit descriptions, arena theme names, the HUD and the notices) can be translated. The Turkish texts are the source
text in the plugin's files; the English translation is in `lang/en/`.

## Players

Players choose their language with `/language` (short form `/lang`), which opens the language menu. `/language en`
or `/language tr` sets it directly, and `/language auto` follows the language of the player's game client. Duels uses
the player's own language for everything it sends them.

## Where the texts are

| Texts | File (server path) |
|---|---|
| Messages of a module | `plugins/TulparDuels/modules/<module>/messages.yml` (for example `modules/match/messages.yml`) |
| Match HUD, teams and loot texts | `modules/match/hud.yml`, `modules/match/teams.yml`, `modules/match/loot.yml` |
| Mode name and description | `modules/match/modes/<id>.yml` (`display`, `description`) |
| Kit name and description | `modules/match/kits/<id>.yml` (`display`, `description`) |
| Arena theme name | `modules/arenas/themes/<id>.yml` (`name`) |
| Menus | `menus/<group>/<menu>.yml` |
| Dialogs | `dialogs/<group>/<dialog>.yml` |

The English translation of each file is at the same path under `lang/en/`, for example
`lang/en/modules/match/messages.yml`.

## Overriding one line

The shipped English files are read-only: the plugin puts a copy in `plugins/TulparDuels/lang/_defaults/en/...` each
time it starts, so you can compare. To change a line, copy the file to `plugins/TulparDuels/lang/en/...` with the same
folder layout, delete the lines you do not change, and edit the rest. Your file is never overwritten by an update.
Run `/duel admin reload` after the change.

## Adding a language

1. Add the language to the language list of TulparBootstrap (`plugins/TulparBootstrap/modules/language/config.yml`,
   key `languages`): code, its name in that language, and an icon.
2. Create `plugins/TulparDuels/lang/<code>/` and copy the files you want to translate into it, keeping the paths above.
   Lines you do not copy keep the Turkish source text.
3. Run `/duel admin reload`.

Keep every `{token}` (for example `{mode}` or `{player}`) and the MiniMessage tags (`<#hex>`, `<b>`) in your translation.

## Language panel

`/language admin web` opens the language panel in the browser, where the translations can be edited.
