---
title: Modes
description: The 13 included duel modes, their win conditions and rules, and how to write a new mode as a yml file.
order: 2
---

# Modes

A mode is data, not code. Each file in `plugins/TulparDuels/modules/match/modes/` describes one mode: its kit, its
rules, how a winner is decided and where the fight is held. The file name is the mode id (`sumo.yml` is `sumo`). The
listeners read these flags, so a new mode needs no Java code, only a yml file. A change needs `/duel admin reload`.

## The 13 included modes

| Id | Fight | Loadout | Ranked | Win condition |
|---|---|---|---|---|
| `classic` | Current-version rules: shield, ender pearls, sweep attack | Server kit (`classic`, `iron`) | Yes | Last player standing |
| `legacy18` | 1.8-style PvP with the legacy knockback profile | Server kit (`legacy`) | Yes | Last player standing |
| `strength` | Strength potions, 1.3 times the damage | Server kit (`strength`) | Yes | Last player standing |
| `nodebuff` | Potions and totems, no hunger, no natural regeneration | Server kit (`nodebuff`) | Yes | Last player standing |
| `pot` | Potions, no totems, legacy knockback | Server kit (`pot`) | Yes | Last player standing |
| `combo` | No attack cooldown, no damage pause between hits, a stronger horizontal knockback | Server kit (`combo`) | Yes | Last player standing |
| `mace` | Attack cooldown and shield on, no potions | Server kit (`mace`) | Yes | Last player standing |
| `archer` | Bows and arrows; ender pearls off | Server kit (`archer`) | Yes | Last player standing, or the player with more health at the time limit |
| `boxing` | Hits only: no damage, every hit counts | Server kit (`boxing`) | Yes | First to 100 hits, or the most hits at the time limit |
| `sumo` | Push the other player off the ring | Server kit (`sumo`) | Yes | Push the opponent out of the ring (`SUMO_OUT`) |
| `spleef` | Break the floor under the opponent | Server kit (`spleef`) | Yes | The opponent falls off the platform (`SPLEEF_FALL`) |
| `builduhc` | Place and break blocks; a block blacklist (no chests, TNT, pistons ...) | Server kit (`builduhc`) | Yes | Last player standing |
| `ownitems` | Fight with your own inventory; the loser's items may drop | Players choose at the invitation (`OWN_ASK`) | No | Last player standing; single round |

Every mode is best of 1, 3 or 5 rounds, except `ownitems`, which is a single round because the inventory cannot be
renewed between rounds. Team sizes are set per mode (`teamSizes`), and the shipped modes allow 1, 2 and 3 players per side.

## Main keys

| Key | Meaning |
|---|---|
| `display`, `icon`, `description` | The name in the menu (MiniMessage), the icon material and the description lines |
| `enabled`, `order` | `enabled: false` hides the mode and it cannot be played. `order` sets the list position, smallest first |
| `ranked` | `true`: fights change the ELO rating. Ranked needs `loadout: KIT` |
| `loadout` | `KIT`: the server kit. `OWN_KEEP`: the player's own inventory, always given back. `OWN_DROP`: their own inventory, and the loser's items become the winner's loot. `OWN_ASK`: the inviting player chooses |
| `kits` | The kits players may choose; the first is the default. Must not be empty for `KIT` |
| `teamSizes` | Sizes a party fight can have. `1` is a free-for-all; `2` is 2v2 and so on. A 1v1 is always allowed |
| `formats` | Round counts: odd numbers (`1`, `3`, `5`) |
| `teams.friendlyFire` | Whether teammates can hurt each other |
| `arenaTags` | Arena tags the mode looks for, in order; the first one a theme carries is used |
| `win.condition` | `LAST_STANDING`, `FIRST_TO_HITS`, `FIRST_TO_KILLS`, `SUMO_OUT`, `SPLEEF_FALL` or `TIME_HP` |
| `win.target` | The number of hits or kills for `FIRST_TO_*` (at least 1) |
| `win.timeLimitSeconds` | Time limit, 10 to 7200 seconds |
| `win.timeoutResult` | At the time limit: `DRAW`, `MOST_HEALTH` or `MOST_HITS` (`TIME_HP` needs `MOST_HEALTH`) |
| `timing` | `countdownSeconds`, `endSeconds`, `spawnProtectionSeconds`, `roundEndSeconds` (each 0 to 30) |

### Rules

The `rules` section sets what is allowed in the fight:

| Group | Keys |
|---|---|
| `combat` | `attackCooldown`, `sweeping`, `shieldBlocking`, `damageMultiplier` (0 means push only), `noDamageTicks` (0 to 20), `knockback` (`VANILLA` or `LEGACY`) |
| `survival` | `health` (in half hearts, 1 to 40), `hunger`, `naturalRegen`, `fallDamage`, `saturationFixed` (`-1` keeps the value) |
| `items` | `enderpearl` and `goldenApple` (`allowed`, `cooldownSeconds`), `potions`, `totem`, `drop`, `pickup` |
| `build` | `place`, `breakTerrain`, `blacklist` (blocks that cannot be placed), `shulkers` (only with `place: true`) |
| `world` | `timeOfDay` (`DAY`, `NOON`, `NIGHT`, `MIDNIGHT`), `weather` (`CLEAR`, `RAIN`), `border` (`ARENA` or `NONE`), `voidKill` |

The file is checked when it loads, and a violation stops it from loading: a `KIT` mode without kits, a mode with the
players' own inventory that is ranked or carries kits, `shulkers` without `place`, a `FIRST_TO_*` condition with
`target` below 1, `TIME_HP` without `timeoutResult: MOST_HEALTH`. `SUMO_OUT` and `SPLEEF_FALL` with `voidKill: false`
only give a warning. A new kind of rule (not one of the keys above) needs code.

## Writing a new mode

1. Copy the closest file, for example `classic.yml`, to `modules/match/modes/<new-id>.yml`.
2. Set `display`, `icon` and `description`. Give it a `kits` entry that exists (see [Kits](./kits)), or set
   `loadout: OWN_KEEP` or `OWN_DROP` with `kits: []`.
3. Set `arenaTags` to a tag that a theme carries, or the mode cannot find an arena. See [Arena themes](./arena-themes).
4. Run `/duel admin reload`. A broken file names the bad key in the console.
5. Try it with `/duel challenge <your second account> <new-id>`.

To show the mode's name and description in another language, translate them in
`lang/<code>/modules/match/modes/<new-id>.yml` (see [Languages](./languages)).
