---
title: World file
description: Every key of a Tulpar Verse world file, with its default and meaning.
order: 1
---

# World file

Each managed world is `plugins/TulparVerse/worlds/<name>.yml`. The file name is the world name: lower-case letters,
digits, `_` and `-`, up to 32 characters. Names like `Lobby` cannot be managed; rename the folder instead.

```yaml
environment: NORMAL        # NORMAL, NETHER, THE_END; fixed at creation
terrain: NORMAL            # NORMAL, FLAT, LARGE_BIOMES, AMPLIFIED, VOID
generator: ''              # 'Plugin' or 'Plugin:id'; overrides terrain when set
seed: 8123771920137        # empty: random, written on first load
structures: true
autoLoad: true
difficulty: NORMAL
pvp: true
spawn:                     # set with /verse setspawn; empty: the world's own spawn
hardcore: false
border: { centerX: 0.0, centerZ: 0.0, size: 59999968.0, damageAmount: 0.2, damageBuffer: 5.0, warningDistance: 5, warningTime: 15 }
fixedTime: 6000            # empty: time runs; 0-23999: held at that hour
weather: DYNAMIC           # DYNAMIC, CLEAR, RAIN, THUNDER
distances: { view: 10 }
voidDamage: { enabled: true, amount: 4.0, minBuildHeightOffset: -64.0 }
spawning: {}               # per category, see below
players:
  gameMode: ADVENTURE      # empty: not changed
  permission: ''           # empty: everyone may enter
  respawnWorld: ''
gameRules:
  mob_griefing: 'false'    # minecraft: prefix is not written
```

## Keys

| Key | Default | Meaning |
|---|---|---|
| `environment` | `NORMAL` | World type. Set at creation and regeneration only. |
| `terrain` | `NORMAL` | Terrain at creation or regeneration. `VOID` uses the platform's void generator. |
| `generator` | empty | Name of a generator plugin. Used instead of `terrain` when set. If the plugin is missing, the world is not created. |
| `seed` | random | The seed. Regeneration writes the new seed here. |
| `structures` | `true` | Villages, strongholds and other structures at creation. |
| `autoLoad` | `true` | Load the world when the server starts. |
| `difficulty` | `NORMAL` | Difficulty, enforced on every change. |
| `pvp` | `true` | PvP, enforced; overrides `pvp` in `gameRules`. |
| `spawn` | empty | Spawn point. Empty: the world's own. |
| `hardcore` | `false` | Players who die become spectators. |
| `border` | size 59999968 | World border. The size is the effective "no border". |
| `fixedTime` | empty | Holds the time of day, 0 to 23999. Ignored in worlds without a clock. |
| `weather` | `DYNAMIC` | Any value other than `DYNAMIC` holds the weather. |
| `distances` | server default | View, simulation and send distance, 2 to 32 chunks. |
| `voidDamage` | Paper default | Damage from falling into the void. |
| `players.gameMode` | empty | Game mode on entry. |
| `players.permission` | empty | Permission needed to enter. `tulparverse.bypass` skips it. |
| `players.respawnWorld` | empty | World players respawn in after death. |
| `gameRules` | empty | Game rules by name, without `minecraft:`. Unknown rules are skipped. |

## Mob spawning

`spawning` has one block per category: `monster`, `animal`, `waterAnimal`, `waterAmbient`,
`waterUndergroundCreature`, `ambient`, `axolotl`, `misc`.

| Key | Meaning |
|---|---|
| `spawn` | Whether the category spawns naturally. |
| `tickRate` | Ticks between spawn attempts (20 is one second). `-1`: the server's value. |
| `spawnLimit` | Most mobs of the category at once. `-1`: the server's value. `0`: none. |
| `exceptions` | Mob types that do the opposite of the category switch. |

`misc` has no limit or tick rate; only `spawn` and `exceptions` apply. Only natural spawning is filtered; eggs,
spawners, breeding and commands are not.

## Locked settings

The file decides the settings it lists. A game rule (`gameRules`, `pvp`), a fixed time, a fixed weather or the
difficulty that is changed elsewhere is set back, and the person who changed it is told. Other game rules are free.
Border changes are not undone; they are written to the file.
