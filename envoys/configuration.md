---
title: Configuration
order: 3
---

# Configuration

## Files

| File on the server | What it controls |
|---|---|
| `plugins/TulparEnvoys/modules/envoy/config.yml` | Waves: timings, drop spots, drop counts, crate tiers and their prizes |
| `plugins/TulparEnvoys/modules/envoy/messages.yml` | Every message the envoy module sends |
| `plugins/TulparEnvoys/modules/envoy/commands.yml` | `/envoy` and its subcommands: name, enabled, aliases |
| `plugins/TulparEnvoys/modules/flare/config.yml` | The signal flare item, its cooldown and minimum player count |
| `plugins/TulparEnvoys/modules/flare/commands.yml` | `/envoyflare`: name, enabled, aliases |
| `plugins/TulparEnvoys/menus/envoy_admin.yml` | The admin menu layout |
| `plugins/TulparEnvoys/menus/envoy_reveal.yml` | The reveal menu shown after a crate opens |

Run `/envoy admin reload` after you change a file.

## Wave settings (`modules/envoy/config.yml`)

| Key | Default | Meaning |
|---|---|---|
| `runTimeSeconds` | 300 | How long a wave lasts before unopened crates are removed |
| `cooldownSeconds` | 3600 | Time between the end of one wave and the next |
| `scaleCooldownWithPlayerCount` | false | Shorten the cooldown when more players are online |
| `minCooldownSeconds` | 300 | Lowest cooldown when scaling is on |
| `minimumPlayersToggle` | false | Require a minimum number of players before a wave starts |
| `minimumPlayersAmount` | 1 | The minimum, when the toggle is on |
| `ignoreEmptyServer` | true | Freeze the countdown while nobody is online |

## Drop spots and drop count

| Key | Default | Meaning |
|---|---|---|
| `randomLocations` | true | `true` scatters crates in a ring; `false` uses the saved `fixedLocations` |
| `centerWorld`, `centerX`, `centerZ` | world, 0, 0 | The centre of the ring |
| `minRadius`, `maxRadius` | 20, 300 | The ring's inner and outer radius |
| `maxDropsToggle`, `maxDrops` | false, 20 | Always drop exactly `maxDrops` crates |
| `randomDrops`, `minDrops` | true, 7 | Drop a random count between `minDrops` and `maxDrops` |

## Falling crates and claiming

| Key | Default | Meaning |
|---|---|---|
| `fallingBlockToggle` | true | Crates fall in when a player is within 48 blocks |
| `fallingBlockMaterial` | `minecraft:beacon` | The block drawn while a crate falls |
| `fallingHeight` | 15 | How high a crate starts above its spot |
| `gracePeriodToggle`, `gracePeriodSeconds` | false, 120 | Crates cannot be opened for this long after the wave starts |
| `grabCooldownToggle`, `grabCooldownSeconds` | false, 15 | Per-player wait between two crates in one wave |
| `announcePlayerPickup` | true | Broadcast how many crates are left after each open |
| `resultPlayers` | 3 | When a wave ends, name this many players who opened the most crates; 0 turns it off |
| `topRewards` | empty | Rewards by place: the first entry goes to the first place. Players who have left get nothing |

## Tiers (`modules/envoy/config.yml`, under `tiers`)

Each tier is one crate type. The file ships with one tier named `basic`. Add more under `tiers` to get several.

| Key | Default | Meaning |
|---|---|---|
| `spawnChance` | 30.0 | Relative weight when a dropped crate picks its tier |
| `claimPermissionToggle`, `claimPermission` | false, empty | Require a permission to open this tier |
| `placedBlockData` | `minecraft:chest` | The block look of the landed crate |
| `hologramToggle`, `hologramLines`, `hologramHeight` | true, the tier name, 1.5 | The hologram above a landed crate |
| `fireworkToggle`, `fireworkColors` | true, gray, black, orange | Firework when a crate opens |
| `signalFlareToggle`, `signalFlareIntervalSeconds` | true, 40 | Locator firework interval while the crate is live |
| `bulkToggle`, `bulkRandom`, `bulkMax` | false, true, 1 | Grant several prizes per open |
| `useChance` | true | `true` uses each prize's weight; `false` gives every prize equal odds |
| `prizes` | empty | The prize pool (see below) |

## Prizes

Each prize in `prizes` has an `id`, a `displayName`, a `weight` and a `reward`. The reward type is `item`, `money` or
`command`, so one pool can mix them. Give each prize a stable `id`: translations follow the id, not the list position.

## Signal flare (`modules/flare/config.yml`)

| Key | Default | Meaning |
|---|---|---|
| `enabled` | true | Turns the flare item on or off |
| `material` | redstone torch | The item material |
| `name`, `lore` | Signal Flare | How the item looks |
| `cooldownSeconds` | 300 | Wait between two flares from one player |
| `minimumPlayersToggle`, `minimumPlayersAmount` | false, 6 | Require a minimum number of players online |
