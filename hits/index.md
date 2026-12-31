---
title: Tulpar Hits
description: Free floating damage numbers for PvP servers, with criticals, combos, a totem counter and styles players choose.
---

# Tulpar Hits

![Tulpar Hits](/market/hits/banner.png)

Every hit shows its damage as a number that pops up beside the target. Criticals are bigger, hits in a row count as a combo, a
popped totem is announced over the enemy's head, and the health of the enemy stands above the hotbar.

![Damage numbers in the game](/market/hits/02-postcard.gif)

## Requirements

- Paper 1.21.4 or newer, up to 26.4, or a fork of it (played on 26.3; started on 1.21.4 and 1.21.8; built against 26.4). Spigot and Folia are not supported.
- Java 21 or newer
- Nothing else: one jar, no database, no TulparBootstrap

## Installation

1. Put `TulparHits-1.0.1.jar` into `plugins/`.
2. Restart the server. `plugins/TulparHits/` appears with `config.yml`, `styles.yml` and `lang/`.

## Commands

| Command | What it does | Permission |
|---|---|---|
| `/hits` (`/damagenumbers`) | Choose a style in the menu | `tulparhits.use` (everyone) |
| `/hits style <name>` | Choose a style without the menu | `tulparhits.use` (everyone) |
| `/hits toggle` | Your numbers off or on | `tulparhits.use` (everyone) |
| `/hits reload` | Read the files again | `tulparhits.admin` (op) |

## Styles

![Three of the styles](/market/hits/03-showcase.gif)

`classic`, `hearts`, `minimal`, `arcade` and `blood` are in the jar. Each is one entry of `styles.yml`: copy one, give it a
new name, change it, `/hits reload`.

```yaml
frost:
  name: "<#00C7DF>Frost"
  icon: SNOWBALL
  normal: "<#C2C8D1>❄ <damage>"
  critical: "<#00C7DF><b>❄ <damage>!"
  combo: " <#5C9EFF>x<combo>"
  kill: "<#00C7DF><b>frozen"
  totem: "<#B17EFF>totem <count>"
  size: 1.1
  criticalSize: 1.6
  background: false
```

With `permission: true` a style asks for `tulparhits.style.<name>`, for example as a perk of a rank.

## Configuration

```yaml
# Tulpar Hits - https://ymirsonmez.github.io/TulparWiki/hits/

# The file in lang/ that players read: en, tr, or a copy of your own.
language: en

# The style of a player who has not chosen one (a name from styles.yml).
defaultStyle: classic

# Players see numbers without turning them on first.
onByDefault: true

# HITS counts health points (a full player has 20), HEARTS counts hearts (10).
unit: HITS

# Who sees a number: ATTACKER (only the one who hit) or NEARBY (everyone within 24 blocks who has numbers on).
seenBy: ATTACKER

# Numbers over players and over mobs.
players: true
mobs: true

# How long a number stays, in ticks (20 = one second).
lifeTicks: 20

# How high it rises, in blocks.
rise: 0.9

combo:
  # A combo ends when the player does not hit the same target for this long.
  seconds: 3
  # From this many hits on, the number shows the combo.
  from: 3

# "TOTEM #2" over a player whose totem popped, for the one who popped it. The count starts again when they die.
totemCounter: true

# The health of what you hit, above the hotbar.
healthBar:
  enabled: true
  # Off for players if knowing the enemy's health is unfair on your server.
  players: true
  mobs: true
  length: 10

# Hits in these worlds show nothing.
disabledWorlds: []
```

## Texts and languages

English and Turkish are in `lang/en.yml` and `lang/tr.yml`; `language:` in `config.yml` chooses one for the whole
server. For another language, copy a file, translate it and write its name there. Colours are
[MiniMessage](https://docs.advntr.dev/minimessage/format.html). An empty text switches a chat message off. A line that is
missing from your file comes from the jar, so an update never leaves a gap.

## Questions

**Do the numbers cost performance?** Each one is a single text display that lives for about a second and is sent only to the
players who should see it. The game client draws the movement.

**Is the health bar unfair on my server?** Set `healthBar.players: false`, or `enabled: false`.
