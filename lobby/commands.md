---
title: Commands
description: Every Tulpar Lobby command, its permission, and how to rename or switch them off.
---

# Commands

## Players

| Command | What it does | Permission |
|---|---|---|
| `/server <id>` (`/join`) | Goes to a server listed in `list.yml`. Tab completes the servers you may join | `tulparlobby.use` |
| `/hub` (`/l`) | Goes to the least full lobby | `tulparlobby.use` |
| `/selector` (`/games`) | Opens the server selector | `tulparlobby.use` |

## Staff

| Command | What it does | Permission |
|---|---|---|
| `/lobbyadmin` (`/la`) | Shows the staff commands | `tulparlobby.admin` |
| `/lobbyadmin reload [module]` (`/la rl`) | Rereads the files and restarts the modules. A bad file keeps its last good values and the console shows the line | `tulparlobby.admin` |
| `/lobbyadmin servers` | Every server in `list.yml` with its state and player count | `tulparlobby.admin` |
| `/lobbyadmin npc <id>` | Places an Essentials NPC and hologram for that server where you stand | `tulparlobby.admin` |
| `/lobbyadmin npc <id> remove` | Removes the NPC and its hologram together | `tulparlobby.admin` |
| `/lobbyadmin chat lock` / `unlock` / `clear` | Closes or opens the lobby chat for players, or clears every screen | `tulparlobby.admin` |
| `/lobbyadmin build` | Toggles build mode in a protected lobby world | `tulparlobby.admin` and `tulparlobby.build` |

## Permissions

| Permission | Default | Meaning |
|---|---|---|
| `tulparlobby.use` | everyone | The server, hub and selector commands, and the hotbar |
| `tulparlobby.admin` | op | Every `/lobbyadmin` command |
| `tulparlobby.build` | op | Build in a protected lobby after `/lobbyadmin build` |
| `tulparlobby.bypass.full` | op | Join a full server |
| `tulparlobby.bypass.whitelist` | op | Be sent to a server in maintenance; its own whitelist still decides there |
| `tulparlobby.hide.exempt` | none | Stay visible when others hide players. Not granted by default, not even to operators |
| `tulparlobby.chat.bypass` | op | Write while the chat is locked or slowed |

## Renaming and disabling commands

Each command is set in its module's `commands.yml`, for example `plugins/TulparLobby/modules/servers/commands.yml`.
Every entry has a name, an enabled flag, aliases and a permission:

```yaml
server:
  name: server
  enabled: true
  aliases: [join]
  permission: tulparlobby.use
```

Set `enabled: false` to switch a command off; it then disappears from tab completion and help. Changes take effect
with `/lobbyadmin reload`.
