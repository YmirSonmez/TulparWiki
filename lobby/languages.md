---
title: Languages
description: Turkish and English are included. How the lobby texts are stored and how to change a line.
order: 5
---

# Languages

Turkish and English ship in the jar. Players see the messages in their own language, and `/language` lets them choose.
Staff can edit translations in the browser with `/language admin web`.

## Where the texts are

| Texts | File |
|---|---|
| Server selector and lobby menus | `lang/en/menus/selector.yml`, `lang/en/menus/lobbies.yml` |
| Hotbar items and the players toggle | `lang/en/modules/hotbar/config.yml`, `messages.yml` |
| Connect, refusal and staff messages | `lang/en/modules/servers/messages.yml` |
| Welcome title and lines | `lang/en/modules/welcome/messages.yml` |
| Chat, PvP, protection and other messages | `lang/en/modules/<module>/messages.yml` |

Each file mirrors the server file of the same name in `plugins/TulparLobby/`, so a key in the English file changes the
matching line in the server file.

## Changing one line

Edit the English file, or the matching line in `plugins/TulparLobby/modules/<module>/messages.yml`. Keep every
`{token}` and every tag such as `<click>` or `<icon:...>`. Then run `/lobbyadmin reload`.

Some texts are not yet translated and show in Turkish: among them the server descriptions in `list.yml` and the NPC
hologram lines. Write your own English there if your players need it.
