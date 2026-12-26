---
title: Commands
description: "Commands and permissions of Tulpar Quests."
---

# Commands

| Command | Description | Permission |
|---|---|---|
| `/quests` | Your boards and the tracked quest | `tulparquests.use` |
| `/quests <board>` | Opens one board | `tulparquests.use` |
| `/quests claim` | Takes the rewards that wait | `tulparquests.use` |
| `/quests admin` | Players, boards and the problem list | `tulparquests.admin` |
| `/quests admin complete` | Counts a quest as done | `tulparquests.admin` |
| `/quests admin progress` | Adds progress to a custom task | `tulparquests.admin` |
| `/quests admin reset` | Starts a board again | `tulparquests.admin` |
| `/quests admin reload` | Reads the files again and lists errors | `tulparquests.admin` |

Type a command without arguments, or with `help`, to see everything you may use.

## Permissions

| Permission | Default | Purpose |
|---|---|---|
| `tulparquests.use` | everyone | Menus and claiming |
| `tulparquests.admin` | op | Staff menu and commands |

## Placeholders

PlaceholderAPI is needed.

`%tulparquests_tracked%`, `%tulparquests_tracked_task%`, `%tulparquests_tracked_progress%`, `%tulparquests_tracked_arrow%`, `%tulparquests_total%`,
`%tulparquests_streak%`, `%tulparquests_waiting%`, `%tulparquests_<board>_done%`, `%tulparquests_<board>_size%`, `%tulparquests_<board>_points%`

## Renaming and disabling commands

The `commands.yml` files of the plugin set the name, the aliases, the permission and `enabled: false` for every command. Restart the server after a change.
