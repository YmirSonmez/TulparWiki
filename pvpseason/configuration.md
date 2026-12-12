---
title: Configuration
description: Every config file of Tulpar PvP Season, what it controls, and its main keys with their default values.
order: 3
---

# Configuration

Every file lives in `plugins/TulparPvpSeason/`. Run `/pvpadmin reload` after editing. A file with errors keeps its old
settings and the console tells you which key is wrong.

| File | What it controls |
|---|---|
| `config.yml` | Points, farm protection, combat tag, ghost state, death camera, sidebar, feedback, storage, season defaults, spawn glide, display |
| `modes.yml` | The modes: world, terrain, build limits, rules per mode |
| `kits.yml` | Server kits (edit in game with `/pvpadmin kits`) |
| `events.yml` | Automatic events, their timers and weights |
| `elo.yml` | ELO rating settings per mode |
| `pit.yml` | Pit mode: shop, upgrades, perks, streaks, prestige, island |
| `rooms.yml` | Private rooms and party duels |
| `community.yml` | Supporter and content creator roles, links |
| `commands.yml` | Names, switches, aliases and permissions of every command |
| `database.yml` | Database settings (uses the platform database) |
| `notifications.yml` | Staff and Discord notification channels |
| `messages.yml`, `messages-pit.yml`, `messages-rooms.yml` | Every player-facing text |
| `menus/` | Every menu, see [menus](./menus) |

## Important keys in config.yml

| Key | Default | Meaning |
|---|---|---|
| `points.kill` | 10 | Points for a kill |
| `points.assist` | 4 | Points for each other player who damaged the victim |
| `points.streakStep` | 5 | Every N kills in a row add `streakBonus` to each further kill |
| `points.streakBonus` | 3 | Bonus per step |
| `points.maxStreakBonus` | 15 | Upper limit of the streak bonus on one kill |
| `points.shutdownMinStreak` | 5 | Streak length that counts for a shutdown bonus |
| `points.randomKitMultiplier` | 1.1 | Points multiplier while using a random kit (1.0 = none, up to 3.0) |
| `farm.sameVictimMinutes` | 3 | Same killer, same victim: no points for this many minutes (0 = off) |
| `farm.blockSameIp` | true | Kills between players on one IP give nothing and alert staff |
| `combat.tagSeconds` | 12 | Seconds in combat after hitting or being hit |
| `combat.assistWindowSeconds` | 10 | Damage this long before a death counts as an assist |
| `combat.killOnCombatLog` | true | Logging out in combat counts as a death |
| `season.autoStartFirst` | true | Start season 1 by itself the first time the plugin runs |
| `season.defaultDays` | 0 | Length in days of a season started without days (0 = until ended by command) |
| `storage.flushSeconds` | 600 | Seconds between database writes of changed stats |
| `storage.leaderboardSize` | 100 | How many players the leaderboard keeps |
| `storage.leaderboardRefreshSeconds` | 3600 | How often the leaderboard reloads from the database |
| `spawn.glideHeight` | 14 | Blocks above the spawn point the player glides down from (0 = on the ground) |

## Events (events.yml)

Each event has `enabled`, `weight` (chance against the others) and `durationSeconds`. Minutes between events are a
random value between `minIntervalMinutes` and `maxIntervalMinutes`; `minPlayers` is how many players the mode needs
before an automatic event starts.

## Modes (modes.yml)

Each mode has a world name, a `terrain` block (type, seed, base height, surface and subsurface blocks), a border
size, a build height, a cleanup timer and a cap on changed blocks, plus its own rules. Changing a world's terrain after it
was created only affects new chunks: use `/pvpadmin regenerate <mode>` to build a new map.
