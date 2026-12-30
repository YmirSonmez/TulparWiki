---
title: Arenas
description: How a koth builds its arena, what the podium is, and how players are kept inside.
order: 5
---

# Arenas

A koth does not need a world or a schematic. When it starts, the architect engine of TulparArena builds a new arena for it. When the koth
ends, the arena is removed.

## What an arena looks like

- **Size:** between `minSize` and `maxSize` blocks wide (default 112 to 144).
- **Layout, terrain and edge:** picked by the engine within the lists in `koths.yml`. Empty lists allow anything. The default layouts keep the middle open
  (town, wilds, flanks, bases, hamlets). The default edges are walls, cliffs and mountains, so there is no void to fall into.
- **Open middle:** the land around the zone is kept clear (the zone radius plus 10 blocks), so no tree or building is in a fight's way.
- **Podium:** the zone stands on a raised round platform `podiumRise` blocks high, with steps all around. `podiumRise: 0` turns it off.

## Players inside

Players are kept inside the arena. A player cannot walk off its ground, and ender pearls or chorus fruit that would land outside are refused.
A player who falls into a gap is returned to the arena's spawn.

## Items in the arena

With `keepInventory: true` (default), a player who dies in the arena keeps their items, XP and level.

## Limits

- Only one koth runs at a time.
- The arena build must finish within `buildTimeoutSeconds`. If it does not, the koth is given up and nothing is paid.

## A fixed place on your map

A koth can also be played at a place of your own map, for example a tower in the middle of a PvP world. No arena is built, nobody is
teleported, and TulparArena is not needed for it. Players walk there; the boss bar shows an arrow and the distance.

```yaml
koths:
  tower:
    name: "Clock Tower"
    mode: CAPTURE
    captureSeconds: 180
    zoneRadius: 8
    fixed:
      world: world
      x: -194.5
      y: 68.0
      z: 0.5
      height: 5
      clansTogether: true
```

- `y` is the floor players stand on, `height` how many blocks above it still count as the zone.
- `clansTogether: true`: members of one clan hold the zone together instead of contesting each other.
- An empty `world` means the koth builds an arena as described above.
