---
title: Commands
description: "Commands and permissions of Tulpar Crates."
---

# Commands

| Command | Description | Permission |
|---|---|---|
| `/crate` | Crates, how often you can open them, and where they are | `tulparcrates.use` |
| `/keys` | What each key opens and where it comes from | `tulparcrates.use` |
| `/crate preview <crate>` | Rewards with their chances | `tulparcrates.use` |
| `/crate history` | Your last openings | `tulparcrates.use` |
| `/crate editor` | Create and change everything in the game | `tulparcrates.admin` |
| `/crate simulate <crate> <amount>` | Tries the chances, up to 1,000,000 openings | `tulparcrates.admin` |
| `/cratekey give <player> <key>` | Gives keys, offline players too | `tulparcrates.admin` |
| `/crate reload` | Reads the files again | `tulparcrates.admin` |

Type a command without arguments, or with `help`, to see everything you may use.

## Permissions

| Permission | Default | Purpose |
|---|---|---|
| `tulparcrates.use` | everyone | Open crates, previews, keys and your history |
| `tulparcrates.admin` | op | Editor, giving, simulating, reloading |
| `tulparcrates.bypass.cooldown` | op | Ignore the cooldown of a crate |
| `tulparcrates.rerolls.<n>` | none | More rerolls per opening |

## Renaming and disabling commands

The `commands.yml` files of the plugin set the name, the aliases, the permission and `enabled: false` for every command. Restart the server after a change.
