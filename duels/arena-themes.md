---
title: Arena themes
description: How generated arenas work, the 14 included themes, how to write a theme, and how to add your own WorldEdit arenas.
order: 4
---

# Arena themes

Duels does not paste schematics. An arena is generated from a **theme** and a **seed**: the theme describes the shape,
terrain, palette, structures and spawn points, and the seed decides the exact layout. The same seed always gives the
same arena. Arenas are built in the engine's void world (TulparArena), so Duels needs no world of its own.

A theme file is in `plugins/TulparDuels/modules/arenas/themes/`. The file name is the theme id (`sumo_ring.yml` is
`sumo_ring`). The 14 included themes are: `archer_pits`, `badlands_mesa`, `boxing_ring`, `build_flat`, `cherry_grove`,
`desert_temple`, `end_pillars`, `forest_clearing`, `frozen_lake`, `nether_ruins`, `plains_ruins`, `sky_islands`,
`spleef_arena` and `sumo_ring`.

## Pool of arenas

Each theme keeps a number of arenas ready (`ready`), up to a limit (`arenas`). When a match ends, its arena is cleared
and its place is given to another arena. Only the blocks that changed are restored, within the per-tick budget in
`modules/arenas/config.yml`.

## Theme keys

| Key | Meaning |
|---|---|
| `width`, `depth` (16 to 128), `height` (24 to 120) | Footprint in blocks. Ground, boundary and tallest structure must fit in `height` |
| `shape` | `RECT` or `CIRCLE`. For `CIRCLE`, `radiusMin` and `radiusMax` (3 to 64) are picked per arena |
| `edgeNoise` (0 to 1) | How ragged the edge of the shape is |
| `terrain` | `base` (8 to 80, ground and spawn height), `amplitude` (0 to 16), `scale` (4 to 64), `octaves` (1 to 5), `centerRelief` (0 to 1; 0 keeps the ground between the spawns flat), `padRadius` (1 to 10), `depth` (2 to 40) |
| `boundary` | `kind`: `NONE`, `WALL`, `CLIFF` or `VOID`, with `height`, `width` and `underside` |
| `palette` | Surface, subsurface and base blocks, the `pattern` (`NOISE` or `RINGS`), structure blocks, rock, trees and scattered blocks |
| `features` | Structures placed on the ground, in order: `type`, `min` and `max` (count), `sizeMin` and `sizeMax` (1 to 24), `spacing` (0 to 12) |
| `spawnDistance` (4 to 120), `spawnAngle` (0 to 179) | Distance between the two spawns and their direction (0 is along x, 90 along z) |
| `symmetry` | `ROT180` (the arena looks the same after a half turn, so neither side has an advantage) or `NONE` |
| `minWalkablePercent` (5 to 100) | If less of the ground is walkable from the spawns, the next seed is tried |
| `tags` | Matched by the `arenaTags` of a mode; at least one tag is needed |
| `arenas` (1 to 64), `ready` (0 to 64) | How many arenas may exist at once, and how many stay ready |

Material names are Bukkit material names. A wrong name stops the file from loading. Structure types are: `PILLAR`,
`RUIN_WALL`, `ARCH`, `TOWER`, `TREE`, `BOULDER`, `OBELISK`, `PYRAMID`, `TEMPLE`, `POND`, `BRIDGE_POND`, `ICE_POND`,
`LAVA_POND`, `PORTAL`, `END_PILLAR`, `RIFT`, `TRENCH` and `CAMP`. A new structure type needs code.

## Writing a theme

1. Copy the closest included theme to `modules/arenas/themes/<id>.yml`.
2. Check that it can be played: `/duel admin arena check <theme>` (optionally with a seed). It reports whether the
   plan is fair and walkable.
3. Try it: `/duel admin arena test <theme>` puts you in a test arena. Leave with `/duel admin arena stop`.
4. Add the theme's tag to a mode's `arenaTags`, or the theme is never used.

Raise `arenas` and `ready` only as far as the server can carry: each arena costs build time and memory.

## Your own WorldEdit arenas

Besides generated arenas, Duels uses the arena templates of TulparArena: a schematic you captured yourself.

1. Select the arena with WorldEdit and run `/arena create duels-<name> <width> <height> <depth>`, then
   `/arena capture duels-<name>`.
2. Run `/arena edit start <id>`, place two spawn points with `/arena edit spawn`, add the tag your mode looks for with
   `/arena edit tag` (for example `duel`), and finish with `/arena edit finish`.
3. Set how many copies stay ready with `/arena pool warm <template> <count>` and `/arena pool limit <template> <count|none>`.

A template named `duels-<name>` appears like a generated theme: players can choose `<name>` in a challenge, and
`/duel admin arena test <name>` tries it. Each copy looks the same (there is no seed and no rotation), and its size and
pool come from the template's own file. A template with another name is used by modes that carry its tag, but it is not
listed as a theme.

## Performance

- Arenas are restored block by block after each match, within `restoreBlocksPerTick` and `scanBlocksPerTick`.
- Below `slowBelowTps` (default 18), the budgets shrink, arena rotation stops and staff are told once (`tpsLow`).
  This is a sign of a busy server, not a fault.
- With FastAsyncWorldEdit installed, building and clearing arenas run off the server thread.
- `/duel admin perf` shows the TPS, the budgets in use, the last build, restore and rebuild times, and the state of every pool.
  A broken pool is repaired with `/duel admin arena info <arena>` and `/duel admin arena regen <arena>`.
- Keep the arena world small. The arena is at most 128 by 128 blocks; mob spawning should be off in that world.
