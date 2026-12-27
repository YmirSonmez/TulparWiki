---
title: Tulpar Crumble
description: Free block decay for PvP zones. Blocks and liquids that players place crack and disappear, and the map stays as you built it.
---

# Tulpar Crumble

![Tulpar Crumble](/market/crumble/banner.png)

Players may build, trap and flood inside a zone, and everything they place cracks and disappears a few seconds later. The map
itself cannot be damaged, so an arena never needs a reset.

![A wall that cracks and disappears](/market/crumble/02-postcard.gif)

## Requirements

- Paper 1.21.4 or newer, up to 26.4, or a fork of it (played on 26.3; started on 1.21.4 and 1.21.8; built against 26.4). Spigot and Folia are not supported.
- Java 21 or newer
- Nothing else: one jar, no database, no TulparBootstrap

## Installation

1. Put `TulparCrumble-1.0.0.jar` into `plugins/`.
2. Restart the server. `plugins/TulparCrumble/` appears with `config.yml` and `lang/`.

## Your first zone

1. `/crumble wand`, then left-click one corner and right-click the other.
2. `/crumble create arena 8`: blocks in it last eight seconds.
3. `/crumble show arena` draws its edges.

For a whole PvP world: `/crumble world pvp 8`.

## What happens in a zone

- A placed block shows cracks that grow, then breaks with particles and gives no item back.
- Grass or flowers that a block replaced come back.
- Water and lava from a bucket disappear after `liquidSeconds`, with everything that flowed from them.
- Sand and gravel that fall are followed. A chest drops what was put into it.
- Players, explosions, fire and liquids do not change the map (`protectMap`). Placed blocks can always be broken.
- Staff with `tulparcrumble.bypass` **in creative mode** build for good.

Placed blocks are written to `placed.txt` every five seconds, so after a crash the next start removes what was left. A block
placed in the last seconds before a crash can remain.

## Commands

All of them need `tulparcrumble.admin` (op). `/blockdecay` works too.

| Command | What it does |
|---|---|
| `/crumble wand` | The tool for the two corners |
| `/crumble create <name> [seconds]` | A zone between the corners |
| `/crumble world <name> [seconds]` | The whole world you are in |
| `/crumble seconds <zone> <seconds>` | How long blocks last |
| `/crumble show <zone>` | Draw its edges |
| `/crumble clear [zone]` | Remove placed blocks now |
| `/crumble list` | Every zone |
| `/crumble delete <zone>` | Delete a zone |
| `/crumble reload` | Read the files again |

## Configuration

```yaml
# Tulpar Crumble - https://ymirsonmez.github.io/TulparWiki/crumble/
# Zones are made in the game: /crumble wand, then /crumble create <name>.

# The file in lang/ that players read: en, tr, or a copy of your own.
language: en

# How long a placed block stands in a new zone. Each zone has its own: /crumble seconds <zone> <seconds>
defaultSeconds: 10

# Water and lava from a bucket, in every zone. Cobweb and the rest follow the zone.
liquidSeconds: 5

# Players near a placed block see it crack while its time runs out.
cracks: true

# Particles and the break sound when a block disappears.
effects: true

# The map itself cannot be broken, blown up, burnt or flooded inside a zone. Placed blocks always can.
protectMap: true

# Blocks nobody may place inside a zone.
blockedBlocks:
  - BEDROCK
  - SPAWNER
```

## Texts and languages

English and Turkish are in `lang/en.yml` and `lang/tr.yml`; `language:` in `config.yml` chooses one for the whole
server. For another language, copy a file, translate it and write its name there. Colours are
[MiniMessage](https://docs.advntr.dev/minimessage/format.html). An empty text switches a chat message off. A line that is
missing from your file comes from the jar, so an update never leaves a gap.

## Questions

**Does it need WorldGuard?** No. If WorldGuard protects the same area, allow building there, or nobody can place a block.

**Do end crystals and boats disappear too?** No. Only blocks and liquids.
