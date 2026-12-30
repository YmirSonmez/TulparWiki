---
title: Commands
description: Every Tulpar Rankup command, its permission, and how to rename or switch them off.
order: 2
---

# Commands

## Player commands

| Command | What it does | Permission |
|---|---|---|
| `/rankup` (aliases `ranks`, `rank`) | Opens the rank ladder. | `tulparrankup.command.rankup` |
| `/rankup max` | Takes every rank you can afford, one after another. Shift-clicking the next rank in the menu does the same. | `tulparrankup.command.rankup` |
| `/vip` | Opens the VIP dialog: your package and days left, and every tier's perks and gift. | `tulparrankup.vip.use` |

## Admin commands

| Command | What it does | Permission |
|---|---|---|
| `/rankup reload` (alias `rl`) | Reloads the templates, the rank and VIP modules and the editors. | `tulparrankup.command.reload` |
| `/rankup editor` | Opens the in-game rank editor (ladder, requirement and reward templates). | `tulparrankup.command.editor` |
| `/vip give <tier> <days> <gift: true/false> <player>` | Gives a VIP coupon to an online player. `gift` adds the tier's gift to the coupon. | `tulparrankup.vip.give` |
| `/vip editor` | Opens the in-game VIP package editor. | `tulparrankup.vip.editor` |

## Permissions

- `tulparrankup.command.rankup`: open the rank ladder. Grant it to your players through your permission plugin.
- `tulparrankup.vip.use`: open `/vip`. Grant it to your players through your permission plugin.
- `tulparrankup.command.reload`, `tulparrankup.command.editor`, `tulparrankup.vip.give`, `tulparrankup.vip.editor`: staff only.

## Renaming and disabling commands

Each command set has its own file: `plugins/TulparRankup/modules/rankup/commands.yml` for `/rankup`, and
`plugins/TulparRankup/modules/vip/commands.yml` for `/vip`. Each command has a name, an enabled switch, a permission, a
description and aliases. A switched-off command is gone from tab completion and help.

```yaml
rankup:
  name: "rankup"
  enabled: true
  permission: "tulparrankup.command.rankup"
  description: "Opens the rank ladder"
  aliases: ["ranks", "rank"]

editor:
  name: "editor"
  enabled: false
```

After you edit a file, run `/rankup reload`.
