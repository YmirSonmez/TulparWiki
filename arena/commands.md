---
title: Commands
description: Every /arena command, its permission and how to rename or switch one off.
---

# Commands

Every command is under `/arena`. All of them use one permission, `tulpar.arena.admin` (default: op). Every command
tab-completes, and a wrong or missing argument shows that command's own usage line.

| Command | What it does |
|---|---|
| `/arena` | Shows the help for the command tree |
| `/arena create <id> <width> <height> <depth>` | Creates a blank template |
| `/arena capture <id>` | Your WorldEdit selection becomes the template's schematic |
| `/arena list` | Lists every template |
| `/arena info <template>` | Details of one template |
| `/arena status` | Templates and live instances in total |
| `/arena delete <template> [confirm]` | Deletes a template and its file; `confirm` closes its live instances too |
| `/arena reload` | Closes every instance and reads the templates again |
| `/arena generator <template> <builder\|none>` | Builds a template with a plugin's builder instead of its schematic |
| `/arena design` | Opens the design menu |
| `/arena build <city\|village\|castle\|land> <style> <size> (shape) (setting) [confirm\|seed]` | Builds a whole place where you stand. It asks first; a seed builds that exact place. Shapes: `sprawl` (no regular outline), `long`, `square`, `round`. Settings: `plain`, `river`, `coast`, `hill`, `valley`, `island`, `lake`, `gorge`, `mountain`, `cliffs`, `archipelago`, `sky`. Left out, every place chooses its own |
| `/arena undo` | Puts back what stood where the last place was built, until the server stops |
| `/arena sessions` | Lists the live sessions |
| `/arena end <match>` | Force-ends a live session |
| `/arena pool status <template>` | Instance counts per state |
| `/arena pool list <template>` | Live instances |
| `/arena pool create <template>` | Opens a test instance and takes you there |
| `/arena pool destroy <template> <instance>` | Removes an instance at once |
| `/arena pool release <template> <instance>` | Releases an instance the normal way, then removes it |
| `/arena pool reset <template> <instance>` | Removes an instance and makes a fresh one |
| `/arena pool tp <template> <instance>` | Teleports you to an instance (alias `teleport`) |
| `/arena pool limit <template> <count\|none>` | Most instances at once |
| `/arena pool warm <template> <count> [up-to]` | Instances kept built and ready |
| `/arena edit start <template>` | Opens a temporary instance to edit the template |
| `/arena edit finish` | Ends your edit; your inventory and position come back |
| `/arena edit pos1`, `pos2` | The two corners of a region |
| `/arena edit spawn <slot>` | A spawn slot, from 1 |
| `/arena edit point <id>` | A named point (tower, flag, ...) |
| `/arena edit tag <tag>` | A tag on the template |
| `/arena edit region create <id>` | A region between pos1 and pos2, or your WorldEdit selection |
| `/arena edit region remove <id>` (alias `rm`) | Removes a region |
| `/arena edit region tag <id> <tag>` / `untag` | Adds or removes a region tag |
| `/arena edit region list` / `info <id>` | Regions and their bounds |

## Renaming and disabling commands

Command names, aliases, enabled state and permission are in `plugins/TulparArena/commands.yml`. Each command has a
block like this:

```yaml
design:
  name: design
  enabled: true
  aliases: []
  permission: tulpar.arena.admin
```

Set `enabled: false` to remove a command. Restart the server after editing this file.
