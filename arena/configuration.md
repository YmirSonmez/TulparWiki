---
title: Configuration
description: The config files of Tulpar Arena and their important keys.
---

# Configuration

Files are in `plugins/TulparArena/`.

| File | Controls |
|---|---|
| `config.yml` | The arena world, schematic folder, clearing budget, build concurrency, bypass permission |
| `commands.yml` | Name, enabled state, aliases and permission of each command |
| `messages.yml` | Every message of the `/arena` commands and the edit tools |
| `messages-design.yml` | Messages of the design menu |
| `styles/*.yml` | Design styles: materials per role, proportions, motifs, ageing, plants, light |
| `designs/*.yml` | Saved designs (settings and seed) |
| `templates/*.yml` | Templates (created by the commands) |
| `schematics/` | Captured WorldEdit schematics |

## Key settings in config.yml

| Key | Default | Meaning |
|---|---|---|
| `arenaWorldEnabled` | `true` | The engine provides its own void arena world |
| `arenaWorldName` | `tulpar_arena` | Name of the arena world |
| `arenaWorldDefaultX` / `Y` / `Z` | `0.0` / `100.0` / `0.0` | Where arenas start, and the height they are built at |
| `schematicFolder` | `schematics` | Folder of captured schematics |
| `clearBlocksPerTick` | `20000` | Blocks cleared per tick for a footprint without WorldEdit |
| `maxConcurrentBuilds` | `2` | Arenas built at once, from 1 to 64 |
| `bypassPermission` | `tulpar.arena.bypass` | Holders may walk into the arena world freely |

Run `/arena reload` to read template files again; it closes every live instance first.
