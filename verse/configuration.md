---
title: Configuration
description: The files of Tulpar Verse, what each controls and its most important keys.
order: 3
---

# Configuration

All files are in `plugins/TulparVerse/`.

| File | Controls |
|---|---|
| `config.yml` | Plugin behaviour: the hub world players are moved to, and the warm-up and cooldown of `/verse tp` |
| `messages.yml` | Every message the player reads, including the reason text of each failed action |
| `commands.yml` | Names, aliases, enabled switches and permissions of every command; the confirm and keep words; the names accepted by `/verse edit` |
| `notifications.yml` | Staff notices for created, imported, deleted and regenerated worlds, and real failures |
| `worlds/<name>.yml` | One world each. See [world file](./world-file) |
| `templates/<name>.yml` | Templates for new worlds, same format as a world file |
| `menus/`, `dialogs/` | The menus and forms; `_defaults/` is rewritten by each version |

## config.yml

| Key | Default | Meaning |
|---|---|---|
| `hubWorld` | empty | Name of a loaded world players are moved to before a world is unloaded, regenerated or deleted. Empty, or a world that is not loaded: the main world. |
| `teleport` | warm-up 0, cooldown 0, safety on | Teleport profile of `/verse tp` (the Teleport module); staff who send others skip the wait |

A broken world file is reported in the console with its file and line. On first start that world is skipped; after a
`/verse reload` the last good version keeps running, and commands do not write to the world until the file is fixed.

## Files written by commands

`/verse edit`, `/verse gamerule`, `/verse exception`, `/verse setspawn` and the menus write the world file. The file is
read again on reload and on every setting change.
