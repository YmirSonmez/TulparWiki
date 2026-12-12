---
title: Menus
description: The menus Tulpar Lobby ships, what each does, and how to restyle them.
order: 4
---

# Menus

Tulpar Lobby ships two menus, both in `plugins/TulparLobby/menus/`:

| Menu | Opened by | What it shows |
|---|---|---|
| `selector.yml` (`tulparlobby:selector`) | the compass, `/selector` | Every server of group `games`, with its live player count and state |
| `lobbies.yml` (`tulparlobby:lobbies`) | the nether star in the hotbar | Every server of group `lobbies` |

## Server rows

Each server in `modules/servers/list.yml` becomes one row. The row shows the name, the description, the players
online and the maximum, and the state:

- **Open**: click to connect
- **Full**: click to try anyway (the proxy and the `tulparlobby.bypass.full` permission decide)
- **Maintenance**: shows the maintenance text; no click
- **Closed**: shows a grey dye; no click
- **Your server**: shown with a glow and no click

The row template supports these tokens: `{row.id}`, `{row.name}`, `{row.icon}`, `{row.description}`,
`{row.online}`, `{row.max}`, `{row.state}`, `{row.status}`, `{row.here}`.

## Restyling

Menus follow the platform menu format; see the platform menu guide at `/platform/menus`. Change a material, a name or
the lore in `selector.yml`, then run `/tulparmenu reload tulparlobby`. The layout is a grid of characters: `#` is the
filler, `P` the header, `s` the server rows and `X` the close button. Add or remove a server in `list.yml`, not in the
menu file.
