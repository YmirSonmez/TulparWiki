---
title: Commands
description: "Commands and permissions of Tulpar Skills."
---

# Commands

| Command | Description | Permission |
|---|---|---|
| `/skills` | Your skills, goal and skill of the day | `tulparskills.use` |
| `/skills stats` | What each stat does and where it comes from | `tulparskills.use` |
| `/skills top [skill]` | The rankings | `tulparskills.use` |
| `/skills inspect <player>` | Compares your skills with an online player | `tulparskills.use` |
| `/skills cast <skill>` | Uses a mana ability | `tulparskills.use` |
| `/mana` | Shows your mana | `tulparskills.use` |
| `/skills admin` | Players, XP per hour and the pace menu | `tulparskills.admin` |
| `/skills admin multiplier` | More XP for everyone for some time | `tulparskills.admin` |

Type a command without arguments, or with `help`, to see everything you may use.

## Permissions

| Permission | Default | Purpose |
|---|---|---|
| `tulparskills.use` | everyone | Menus, rankings, mana abilities |
| `tulparskills.admin` | op | Staff menu and commands |
| `tulparskills.multiplier.<n>` | none | n percent more XP; the highest counts |

## Placeholders

PlaceholderAPI is needed.

`%tulparskills_total%`, `%tulparskills_average%`, `%tulparskills_average_int%`, `%tulparskills_rank%`, `%tulparskills_mana%`, `%tulparskills_mana_max%`,
`%tulparskills_<skill>%`, `%tulparskills_<skill>_xp%`, `%tulparskills_<skill>_progress%`, `%tulparskills_<skill>_rank%`, `%tulparskills_goal%`,
`%tulparskills_goal_level%`, `%tulparskills_goal_progress%`

## Renaming and disabling commands

The `commands.yml` files of the plugin set the name, the aliases, the permission and `enabled: false` for every command. Restart the server after a change.
