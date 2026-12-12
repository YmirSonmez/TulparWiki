---
title: Renaming and disabling commands
description: Rename, switch off or give aliases to the platform's commands in their commands.yml files.
order: 5
---

# Renaming and disabling commands

Every platform command has its own entry in a commands file. Change the name, the aliases or the enabled switch there,
then reload.

## Files

| Commands | File |
|---|---|
| `/tulparcore`, `/perf`, `/links` | `plugins/TulparBootstrap/modules/core/commands.yml` |
| `/language` and its admin subcommands | `plugins/TulparBootstrap/modules/language/commands.yml` |
| `/tulparmenu` | `plugins/TulparBootstrap/modules/menus/commands.yml` |
| `/notify`, `/notify history` | `plugins/TulparBootstrap/modules/notifications/commands.yml` |
| `/tpcore` | `plugins/TulparBootstrap/modules/teleport/commands.yml` |

## Example

```yaml
language:
  name: language
  enabled: true
  aliases:
    - lang
  permission: tulpar.language.use
```

- `name`: the word players type.
- `enabled`: `false` removes the command from the server and from tab completion.
- `aliases`: extra names that work the same way.
- `permission`: the node needed to use the command.

## Notes

- The platform keeps one permission node per command tree, so players need only one permission to use a whole group.
- Disabled subcommands disappear from tab completion and from the help output.
- Restart the server after changing a command name, so the server registers it again.
