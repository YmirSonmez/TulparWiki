---
title: Commands
description: Every command of Tulpar Upgradable Tools, its permission, and how to rename or disable it.
order: 2
---

# Commands

## Player commands

Players need one permission: `tulparupgradabletools.use`.

| Command | Aliases | What it does |
|---|---|---|
| `/mastery` | `/ut`, `/tools` | Opens the mastery menu of the tool in hand |
| `/mastery branches` | `/branch` | Chooses the branch of the current milestone |
| `/mastery guide` | `/abilities` | Shows every ability, its kind and where it can appear |

## Admin commands

Admin commands need `tulparupgradabletools.admin`. They act on the tool the player holds, unless the command takes a group.

| Command | Aliases | What it does |
|---|---|---|
| `/mastery admin reload` | `/rl` | Reads settings, groups, abilities and menus again |
| `/mastery admin give <player> <token> [amount]` | | Gives a mastery item (see `tokens.yml`) |
| `/mastery admin settier <player> <tier>` | | Sets the tier of the tool the player holds |
| `/mastery admin complete <player>` | | Completes the quests of the held tool and marks its materials as deposited |
| `/mastery admin boost <multiplier> <duration>` | | Server-wide quest speed; `1 0` ends it |
| `/mastery admin setperk <player> <key> <amount>` | | Writes a reward on the held tool, for example `ability:lifesteal 2`, `stat:critical_chance 10`; `0` removes it |
| `/mastery admin doquest <player> <event> [amount]` | | Counts a custom quest event |
| `/mastery admin reset <player>` | | Removes mastery from the held tool |
| `/mastery admin template <player> <template>` | | Gives a ready tool from `templates.yml` |
| `/mastery admin runtime <player>` | | Shows a player's ability state: statuses, charges, modifiers |
| `/mastery admin inspect <group>` | | Summary of a group file |
| `/mastery admin simulate <group> [tools]` | `sim` | Rolls tools through every tier and reports the balance |
| `/mastery admin doctor` | | Health check of the plugin |

## Permissions

| Permission | Default | Gives |
|---|---|---|
| `tulparupgradabletools.use` | all players | `/mastery`, `/mastery branches`, `/mastery guide` |
| `tulparupgradabletools.admin` | staff only | every `/mastery admin` command |

## Renaming and disabling commands

Command names, aliases, permission and on/off switch are in:

```
plugins/TulparUpgradableTools/commands.yml
```

Example, renaming `/mastery` to `/upgrade` and disabling `/mastery guide`:

```yaml
mastery:
  name: upgrade
  enabled: true
  aliases: [ut, tools]
  permission: tulparupgradabletools.use
guide:
  name: guide
  enabled: false
  aliases: [abilities]
  permission: tulparupgradabletools.use
```

Restart the server or run `/mastery admin reload` after editing. Check the console for command conflicts.
