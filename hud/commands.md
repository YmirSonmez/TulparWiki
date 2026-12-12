---
title: Commands
description: Every Tulpar HUD command, its permission, and how to rename or switch commands off.
---

# Commands

| Command | What it does | Permission |
|---|---|---|
| `/hud` | Shows the admin commands you have access to | `tulparhud.admin` |
| `/hud reload` (`/hud rl`) | Reads every file again and redraws the HUD | `tulparhud.admin` |
| `/hud preview nameplate` | Shows your own nameplate for 10 seconds (press F5 to see it) | `tulparhud.admin` |
| `/hud preview sidebar <id>` | Shows a sidebar from `scoreboard.yml` for 10 seconds | `tulparhud.admin` |
| `/hud debug` | Layers and packets per part, and the costliest live texts | `tulparhud.admin` |
| `/scoreboard` (`/sb`) | Turns your own sidebar on or off (same as `/preferences`) | `tulparhud.use` |
| `/bossbar` | Turns the fixed boss bars of `bossbars.yml` on or off for you | `tulparhud.use` |

## Permissions

| Permission | Default | Used by |
|---|---|---|
| `tulparhud.admin` | op | every `/hud` subcommand |
| `tulparhud.use` | everyone | `/scoreboard`, `/bossbar` |

Rule permissions such as `tulparhud.name.staff` or `tulparhud.tag.*` appear only in the default files as examples. You define your own.

## Renaming and disabling commands

Command names, aliases and enabled flags are in `plugins/TulparHud/commands.yml`:

```yaml
reload:
  name: "reload"
  enabled: true
  aliases: ["rl"]
  permission: "tulparhud.admin"
```

Set `enabled: false` to remove a subcommand from tab completion and help. Changes take effect after `/hud reload`.
