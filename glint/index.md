---
title: Tulpar Glint
description: Free bonus ore for mines. While players mine, a block nearby glows; break it in time for extra drops and a boost.
---

# Tulpar Glint

![Tulpar Glint](/market/glint/banner.png)

While a player mines, a block nearby may start to glow. Whoever breaks it before its time runs out gets many times the
normal drops, and more from every block for a short while.

![A Royal Glint is caught](/market/glint/02-postcard.gif)

## Requirements

- Paper 1.21.4 or newer, up to 26.4, or a fork of it (played on 26.3; started on 1.21.4 and 1.21.8; built against 26.4). Spigot and Folia are not supported.
- Java 21 or newer
- Nothing else: one jar, no resource pack, no database, no TulparBootstrap

## Installation

1. Put `TulparGlint-1.0.0.jar` into `plugins/`.
2. Restart the server. `plugins/TulparGlint/` appears with `config.yml` and `lang/`.
3. Go to a mine in survival mode and try it: `/glint spawn small`.

## The three tiers

| Tier | Who sees it | Drops | Boost |
|---|---|---|---|
| Small Glint | its finder | 5x | 2x for 15 seconds |
| Grand Glint | its finder | 10x | 2x for 30 seconds |
| Royal Glint | everybody | 25x | 3x for 45 seconds |

![The three tiers](/market/glint/03-postcard.png)

A Royal Glint is told in chat to players within 60 blocks, with its place, and the first to break it wins.

- Every glint caught in a row gives 10% more drops, up to ten in a row. Letting one fade starts over.
- Drops are those of the tool in hand, so Fortune and Silk Touch count.
- Blocks that players placed never start a glint, never glow and get no boost.

## Commands

| Command | What it does | Permission |
|---|---|---|
| `/glint` | Your streak | `tulparglint.use` (everybody) |
| `/glint toggle` | Glints on or off for you | `tulparglint.use` |
| `/glint spawn <tier> [player]` | Make a block glow now | `tulparglint.admin` (op) |
| `/glint tiers` | Every tier and what it gives | `tulparglint.admin` |
| `/glint reload` | Read the files again | `tulparglint.admin` |

## Configuration

```yaml
# Tulpar Glint - https://ymirsonmez.github.io/TulparWiki/glint/
# Try it in a mine, in survival mode: /glint spawn small

# The file in lang/ that players read: en, tr, or a copy of your own.
language: en

# Worlds where blocks can glint. Empty: every world.
worlds: []

# Blocks that start a glint, that can glow, and that a boost gives more of.
# A block name, or a block tag with # in front. Leave out what the walls of your mine are made of:
# a wall that nobody may break could glow too.
# Blocks placed by players never count, so placing and breaking ore again gives nothing.
blocks:
  - "#minecraft:coal_ores"
  - "#minecraft:copper_ores"
  - "#minecraft:iron_ores"
  - "#minecraft:gold_ores"
  - "#minecraft:redstone_ores"
  - "#minecraft:lapis_ores"
  - "#minecraft:diamond_ores"
  - "#minecraft:emerald_ores"
  - NETHER_QUARTZ_ORE
  - ANCIENT_DEBRIS
  - COAL_BLOCK
  - RAW_COPPER_BLOCK
  - RAW_IRON_BLOCK
  - RAW_GOLD_BLOCK
  - COPPER_BLOCK
  - IRON_BLOCK
  - GOLD_BLOCK
  - REDSTONE_BLOCK
  - LAPIS_BLOCK
  - DIAMOND_BLOCK
  - EMERALD_BLOCK
  - NETHERITE_BLOCK
  - STONE
  - DEEPSLATE
  - GRANITE
  - DIORITE
  - ANDESITE
  - TUFF
  - NETHERRACK
  - BLACKSTONE
  - END_STONE

# Percent chance that a broken block starts a glint.
chance: 1.5

# After a glint is caught or gone, its player gets no new one for this long.
pauseSeconds: 90

# How far from the player a block may glow, in blocks (2 to 12).
radius: 6

# Players this near read in chat where a shared glint is, and who took it.
announceRadius: 60

# The most items one caught glint can give.
maxDrops: 640

# Every glint caught in a row gives this much more drops. Letting one run out starts over, and so does leaving.
streak:
  dropsPercent: 10
  # From here on the bonus stays the same.
  max: 10

# weight      how often it comes, next to the other tiers. 0: only by command
# color       of the outline and the name
# shared      false: only the player who found it sees it. true: everybody does, and the first to break it wins
# seconds     how long it glows
# drops       so many times the normal drops of the block, with the tool in hand
# experience  points, not levels
# boost       for so many seconds the listed blocks drop so many times as much
# commands    run by the console. {player}, {tier} and {streak} are filled in, chance is in percent
#
# The name players see is in lang/, under tiers. A tier of your own shows the name it has here until you add it there.
tiers:
  small:
    weight: 75
    color: "#FFD75E"
    shared: false
    seconds: 20
    drops: 5
    experience: 10
    boost:
      multiplier: 2
      seconds: 15
    commands: []
  grand:
    weight: 20
    color: "#B57BFF"
    shared: false
    seconds: 20
    drops: 10
    experience: 40
    boost:
      multiplier: 2
      seconds: 30
    commands: []
  royal:
    weight: 5
    color: "#FF635F"
    shared: true
    seconds: 30
    drops: 25
    experience: 150
    boost:
      multiplier: 3
      seconds: 45
    commands: []
    # commands:
    #   - "eco give {player} 500"
    #   - run: "crate key give {player} mine 1"
    #     chance: 25
```

## Texts and languages

English and Turkish are in `lang/en.yml` and `lang/tr.yml`; `language:` in `config.yml` chooses one for the whole
server. For another language, copy a file, translate it and write its name there. Colours are
[MiniMessage](https://docs.advntr.dev/minimessage/format.html). An empty text switches a chat message off. A line that is
missing from your file comes from the jar, so an update never leaves a gap.

## Questions

**Can it glow where nobody may mine?** It only picks blocks from your list. Leave out what the walls of your mine are made of.

**Can I give money or a crate key?** Yes, with `commands` of a tier.
