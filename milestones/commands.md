---
title: Commands
description: Every Milestones command, its permission, and how to rename or switch commands off.
order: 2
---

# Commands

## Player commands

| Command | What it does | Permission |
|---|---|---|
| `/milestone` | Opens the goals menu. In the console, shows the help | `tulparmilestones.use` |
| `/milestones`, `/goals` | Aliases of `/milestone` | `tulparmilestones.use` |

## Admin commands

| Command | What it does | Permission |
|---|---|---|
| `/milestone admin` | Opens the management menu | `tulparmilestones.admin` |
| `/milestone admin reload` (`rl`) | Reads config, messages, chain files and menus again | `tulparmilestones.admin` |
| `/milestone admin contribute <chain> <objective> <amount>` | Adds progress nobody is credited for. A negative amount takes progress away | `tulparmilestones.admin` |
| `/milestone admin forcecomplete <chain>` | Completes the running stage now | `tulparmilestones.admin` |
| `/milestone admin resettime <chain> <duration>` | Sets the time left to a pending world reset, e.g. `30m`, `2h`, `1d` | `tulparmilestones.admin` |
| `/milestone admin applyreset <chain>` | Runs a pending world reset now | `tulparmilestones.admin` |
| `/milestone admin cancelreset <chain>` | Cancels a pending world reset; the chain moves on | `tulparmilestones.admin` |

## Permissions

| Permission | Default | Meaning |
|---|---|---|
| `tulparmilestones.use` | everyone | Goals menu, leaderboard |
| `tulparmilestones.admin` | op | Admin menu and every admin command |
| `tulparmilestones.bypass.gate` | op | Enter a locked world |

## Renaming and disabling commands

Commands are set in `plugins/TulparMilestones/commands.yml`. Each command has a name, an `enabled` switch, aliases and a
permission:

```yaml
milestone:
  name: milestone
  enabled: true
  aliases: [milestones, goals]
  permission: tulparmilestones.use
```

Change `name` to rename a command, set `enabled: false` to switch it off, and run `/milestone admin reload`.
