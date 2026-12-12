---
title: Commands
description: Every Tulpar Koth command, its permission, and how to rename or switch them off.
order: 2
---

# Commands

## Player commands

| Command | What it does | Permission |
|---|---|---|
| `/koth` | Teleports you to the running koth's arena. Shows the help when no koth runs. | `tulparkoth.use` |
| `/koth leave` | Leaves the arena and sends you back to where you came from. | `tulparkoth.use` |
| `/koth list` | Lists every koth, whether it runs, and when it starts next. | `tulparkoth.use` |
| `/koth top [koth]` | Shows who won the most, overall or in one koth. | `tulparkoth.use` |
| `/koth info` | Shows the running koth: time left, the holder, the zone and the player count. | `tulparkoth.use` |

## Admin commands

| Command | What it does | Permission |
|---|---|---|
| `/koth admin start <koth>` | Starts a koth now. The arena is built first. | `tulparkoth.admin` |
| `/koth admin stop` | Ends the running koth now and pays its prizes. | `tulparkoth.admin` |
| `/koth admin cancel` | Ends the running koth now without any prize. | `tulparkoth.admin` |
| `/koth admin reload` (alias `rl`) | Reads every file again. | `tulparkoth.admin` |

`/koth admin` on its own shows the admin help.

## Permissions

- `tulparkoth.use`: every player command. Default: everyone.
- `tulparkoth.admin`: every admin command. Default: op.

## Renaming and disabling commands

The commands file is `plugins/TulparKoth/commands.yml`. Each command has a name, an enabled switch, a permission, a description and aliases:

```yaml
koth:
  name: "koth"
  enabled: true
  permission: "tulparkoth.use"
  description: "Teleports you to the running koth's arena"
  aliases: []
```

Set `enabled: false` to turn a command off. Change `name` to rename it. Run `/koth admin reload` after editing.
