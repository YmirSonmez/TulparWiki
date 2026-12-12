---
title: Configuration
description: Every Tulpar Koth config file, what it controls, and its important keys with their defaults.
order: 3
---

# Configuration

All files are in `plugins/TulparKoth/`.

| File | What it controls |
|---|---|
| `koths.yml` | Every koth: mode, times, zone, arena and prizes, and the start slots |
| `config.yml` | How a running koth behaves: announcements, zone height, glow, particles, build timeout, database flush |
| `messages.yml` | Every player-facing text |
| `commands.yml` | Command names, permissions and aliases |
| `notifications.yml` | Discord and staff notifications |
| `database.yml` | Database for the win board and pending prizes |
| `data/state.yml` | Written by the plugin: the last start of each koth, so a slot never runs twice |

## koths.yml

Top level:

| Key | Default | Meaning |
|---|---|---|
| `zone` | `Europe/Istanbul` | Time zone of every start time. Empty uses the server's. |
| `koths` | `kap`, `puan` | Map of koth id to koth. The id is what commands and placeholders use. |

Each koth:

| Key | Default (`kap` / `puan`) | Range | Meaning |
|---|---|---|---|
| `name` | `Koth KAP` / `Koth PUAN` | text | Display name |
| `mode` | `CAPTURE` / `SCORE` | CAPTURE or SCORE | How the koth is won, see [modes](./modes) |
| `captureSeconds` | 120 / 0 | 0 to 86400 | CAPTURE: seconds to hold. SCORE: points that win at once (0: only time decides) |
| `maxSeconds` | 1200 / 1200 | 0 to 86400 | Length of the koth. 0: runs until someone wins |
| `minPlayers` | 5 / 5 | 1 to 200 | Players online needed to start |
| `zoneRadius` | 4 / 4 | 2 to 30 | Zone radius in blocks |
| `resetOnLeave` | true / true | yes or no | CAPTURE: the count starts over when the holder leaves |
| `contestedPauses` | true / true | yes or no | Two or more players in the zone: nobody progresses |
| `timeoutRewards` | true / false | yes or no | CAPTURE: at the time limit the holder wins |
| `keepInventory` | true / true | yes or no | Players keep their items, XP and level when they die in the arena |
| `minSize`, `maxSize` | 112, 144 | 48 to 400 | Arena size in blocks |
| `layouts` | town, wilds, flanks, bases, hamlets | list | Allowed layouts. Empty: any. |
| `terrains` | empty | list | Allowed terrains. Empty: any. |
| `edges` | walls, cliffs, mountains | list | Allowed arena borders. Empty: any. |
| `podiumRise` | 3 | 0 to 8 | Podium height. 0: no podium, the zone is on the ground. |
| `podiumBlock`, `podiumStairs` | stone bricks, stone brick stairs | material | Podium blocks and steps |
| `slots` | `FRIDAY 20:00` / `WEDNESDAY 20:00` | `HH:MM` | Start times. Empty days means every day. |
| `prizes` | see [prizes](./prizes) | | Winner, second, third, participation |

Example:

```yaml
koths:
  kap:
    name: Koth KAP
    mode: CAPTURE
    captureSeconds: 120
    maxSeconds: 1200
    minPlayers: 5
    zoneRadius: 4
    minSize: 112
    maxSize: 144
    keepInventory: true
```

## config.yml

| Key | Default | Range | Meaning |
|---|---|---|---|
| `announceEverySeconds` | 15 | 0 to 600 | How often the chat reports the capture. 0: never. |
| `zoneHeight` | 6 | 1 to 50 | Blocks above or below the zone's middle that still count as inside |
| `capturerGlow` | true | yes or no | The holder glows |
| `zoneParticles` | true | yes or no | Particles draw the zone's edge |
| `buildTimeoutSeconds` | 120 | 10 to 600 | How long the arena build may take before the koth is given up |
| `flushMinutes` | 10 | 1 to 60 | Minutes between database writes of the wins. The rest is written on shutdown. |

## Reloading

`/koth admin reload` reads every file again. A koth that is already running keeps the settings it started with.
