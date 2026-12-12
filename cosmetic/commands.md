---
title: Commands
description: Every Tulpar Cosmetic command, its permission, and how to rename or switch commands off.
order: 2
---

# Commands

Players get one permission, `tulparcosmetic.use`. Staff get `tulparcosmetic.admin`. Every command tab-completes its
arguments and shows its own usage when typed wrong.

## Player commands

| Command | What it does | Permission |
|---|---|---|
| `/cosmetic` | Opens the cosmetic menu (help in the console) | `tulparcosmetic.use` |
| `/cosmetic help` | Lists the commands you may use | `tulparcosmetic.use` |
| `/cosmetic open [slot]` | The catalog, or one slot's options | `tulparcosmetic.use` |
| `/cosmetic list <slot>` | Options available in a slot | `tulparcosmetic.use` |
| `/cosmetic owned [player]` | Cosmetics owned | `tulparcosmetic.use` |
| `/cosmetic status [player]` | Selection and shown value of each slot | `tulparcosmetic.use` |
| `/cosmetic select [player] <slot> <id\|none>` | Pick a cosmetic (another player needs the admin permission) | `tulparcosmetic.use` |
| `/cosmetic buy <id>` | Buy a priced cosmetic with Vault money | `tulparcosmetic.use` |
| `/cosmetic custom [player] <slot> <value\|none>` | Set a custom value (needs `tulparcosmetic.custom.<slot>`) | `tulparcosmetic.use` |
| `/cosmetic mention toggle` | Mention alerts on or off | `tulparcosmetic.use` |
| `/cosmetic viewshare <id>` | Opens a shared inventory; opened by the chat link | `tulparcosmetic.use` |

## Staff commands

| Command | What it does | Permission |
|---|---|---|
| `/cosmetic placeholders [player]` | Every placeholder value | `tulparcosmetic.admin` |
| `/cosmetic placeholder <player> <key>` | One placeholder value | `tulparcosmetic.admin` |
| `/cosmetic grant <player> <id> [note]` | Give a cosmetic | `tulparcosmetic.admin` |
| `/cosmetic revoke <player> <id>` | Take a cosmetic back | `tulparcosmetic.admin` |
| `/cosmetic clear <player> <slot>` | Remove a slot's selection | `tulparcosmetic.admin` |
| `/cosmetic value set <player> <id> <number>` | Set a numeric value | `tulparcosmetic.admin` |
| `/cosmetic value add <player> <id> <number>` | Add to a numeric value (negative numbers subtract) | `tulparcosmetic.admin` |
| `/cosmetic season status` | Active season | `tulparcosmetic.admin` |
| `/cosmetic season set <id>` | Change the active season | `tulparcosmetic.admin` |
| `/cosmetic chat status` | Chat formatting status | `tulparcosmetic.admin` |
| `/cosmetic chat dump <player>` | Dump a player's chat look | `tulparcosmetic.admin` |
| `/cosmetic chat refresh [player\|*]` | Refresh chat looks | `tulparcosmetic.admin` |
| `/cosmetic reload` | Read the settings again | `tulparcosmetic.admin` |

## Permissions

| Node | Default | Meaning |
|---|---|---|
| `tulparcosmetic.use` | everyone | Every player command |
| `tulparcosmetic.admin` | op | Every staff command |
| `tulparcosmetic.custom.<slot>` | none | Custom values in one slot (for example `tulparcosmetic.custom.tag`) |
| `tulparcosmetic.custom.*` | none | Custom values in every slot |
| `tulparcosmetic.chat.staff` | none | Staff chat formatting |

Options also check their own nodes, such as `tulparcosmetic.tag.founder` or `tulparcosmetic.glow.aqua`. Set them in the
option's catalog file (`access.permission`).

## Renaming and disabling commands

The command names, aliases, permissions and on/off switches are in the commands file:
`plugins/TulparCosmetic/commands.yml`. Example:

```yaml
name: tulparcosmetic
enabled: true
aliases:
  - cosmetic
permission: tulparcosmetic.use
```

Each subcommand has the same fields (`name`, `enabled`, `aliases`, `permission`). Set `enabled: false` to remove a
subcommand, or change `name` to use another word. Restart or run `/cosmetic reload` after editing.
