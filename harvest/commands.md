---
title: Commands
description: "Commands and permissions of Tulpar Harvest."
---

# Commands

| Command | Description | Permission |
|---|---|---|
| `/harvest` | The menu of your tool: enchants, sack, prestige, ranking | `tulparharvest.use` |
| `/harvest sell` | Sells everything in your sack | `tulparharvest.use` |
| `/harvest bag` | Opens your sack | `tulparharvest.use` |
| `/harvest prestige` | What a prestige costs and brings | `tulparharvest.use` |
| `/harvest top [farm\|mine]` | The ranking | `tulparharvest.use` |
| `/harvest zone wand` | The stick that marks two corners | `tulparharvest.admin` |
| `/harvest zone create <id> <farm\|mine>` | A farm or mine between the corners | `tulparharvest.admin` |
| `/harvest zone list` | All zones; `show <id>` draws the edges, `delete <id>` removes one | `tulparharvest.admin` |
| `/harvest give <player>` | Gives the tool | `tulparharvest.admin` |
| `/harvest admin info <player>` | What a player has; also `set` and `reset` | `tulparharvest.admin` |
| `/harvest reload` | Reads the files again | `tulparharvest.admin` |

`/harvest` also answers to `/hv`, `/harvest bag` to `/harvest sack`.

## Permissions

| Permission | Default | Purpose |
|---|---|---|
| `tulparharvest.use` | everyone | Working in the zones, the menu, selling and the ranking |
| `tulparharvest.autosell` | none | A full sack is sold by itself |
| `tulparharvest.admin` | op | Zones, giving the tool, progress of players, reload |
| `tulparharvest.sell.<percent>` | none | What a sale brings, 100 is the usual; the highest counts |

Names, aliases, permissions and the enabled switch of every command are in `plugins/TulparHarvest/commands.yml`.
