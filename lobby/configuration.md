---
title: Configuration
description: Every Tulpar Lobby config file, what it controls, and its important keys with their default values.
order: 3
---

# Configuration

All files are in `plugins/TulparLobby/`. Run `/lobbyadmin reload` after an edit; a bad value keeps the last good
one and the console shows the line.

| File | Controls |
|---|---|
| `config.yml` | Which modules are on. On a game server only `servers` stays on |
| `modules/servers/list.yml` | The servers the selector shows |
| `modules/servers/config.yml` | The lobby group for `/hub`, the wait between server changes |
| `modules/servers/messages.yml` | Connect, refusal and staff texts, state names, the NPC hologram |
| `modules/servers/commands.yml` | `/server`, `/hub`, `/selector`, `/lobbyadmin` |
| `modules/hotbar/config.yml` | The hotbar items and what each click does |
| `modules/protection/config.yml` | The protected world and the fixed time |
| `modules/movement/config.yml` | Double jump, launch pads, permanent effects |
| `modules/pvp/config.yml` | The PvP sword |
| `modules/chat/config.yml` | Chat closed or open, slow mode |
| `modules/lean/config.yml` | The lean world |
| `modules/welcome/config.yml` | Title times and sounds on join |
| `modules/hud/config.yml` | Sidebar and tab text (needs TulparHud) |
| `menus/selector.yml`, `menus/lobbies.yml` | The two server menus |

## Servers: `modules/servers/list.yml`

| Key | Default | Meaning |
|---|---|---|
| `servers.<id>.proxyName` | empty (the id) | The name Velocity uses, if different |
| `servers.<id>.group` | `games` | `games` for `/selector`, `lobbies` for the lobby list |
| `servers.<id>.name` | (the id) | Name shown in the menu (MiniMessage) |
| `servers.<id>.icon` | a material | The item in the menu |
| `servers.<id>.description` | empty | Lines under the name |
| `servers.<id>.permission` | empty (everyone) | Permission needed to go there |

The default list has `survival`, `skyblock`, `duels` (group `games`) and `lobby-1`, `lobby-2` (group `lobbies`).
The `<id>` must match the `serverId` in that server's `network.yml`.

## Servers: `modules/servers/config.yml`

| Key | Default | Meaning |
|---|---|---|
| `lobbyGroup` | `lobbies` | The group `/hub` picks from |
| `connectCooldown` | 2 seconds | Wait between two server changes |

## Hotbar: `modules/hotbar/config.yml`

Slots 0 (server selector), 1 (settings), 2 (PvP sword), 4 (cosmetics), 7 (players toggle) and 8 (lobbies) are set by
default. Each slot has an `item` (material, name, lore), an optional `requires` (the item is only given when that
plugin runs), an optional `preference` (a setting that the click flips), and `click` actions.

## Movement: `modules/movement/config.yml`

| Key | Default | Meaning |
|---|---|---|
| `doubleJump.enabled` | true | Air jump on the second jump press |
| `doubleJump.forward` | 1.1 | Forward push, 0 to 5 |
| `doubleJump.upward` | 0.95 | Height, 0 to 5 |
| `doubleJump.cooldown` | 1 second | Wait before the next double jump |
| `launchPad.plate` | `LIGHT_WEIGHTED_PRESSURE_PLATE` | The plate that launches |
| `launchPad.below` | `REDSTONE_BLOCK` | The block it must stand on |
| `launchPad.forward` | 2.6 | Forward push |
| `launchPad.upward` | 1.0 | Upward push |
| `effects` | speed, level 2 | Permanent effects given after login, no particles |

## PvP: `modules/pvp/config.yml`

| Key | Default | Meaning |
|---|---|---|
| `armor` | chainmail helmet, chestplate, leggings, boots | Worn while PvP is on; taken off when it ends. Empty for none |
| `leaveSeconds` | 5 | Countdown after the sword is put away |
| `healOnKill` | 6 | Health points the killer gets (2 is one heart) |

The sword's click behaviour is set on its hotbar slot (`modules/hotbar/config.yml`, slot 2): `rightClickToggle: true`
means a right-click turns PvP on and a left-click does nothing.

## Chat: `modules/chat/config.yml`

| Key | Default | Meaning |
|---|---|---|
| `closed` | true | Chat is closed to players from the start, and stays closed after a restart |
| `slowSeconds` | 3 | Wait between two messages when open; 0 turns it off |

## Lean world: `modules/lean/config.yml`

| Key | Default | Meaning |
|---|---|---|
| `world` | empty (the main world) | The one world the lobby keeps |
| `unloadOtherWorlds` | true | Unloads other worlds while nobody is in them; cancels portals |
| `viewDistance` / `simulationDistance` | 6 / 2 | Chunks sent / ticked |
| `noMobs` | true | No mob spawns of any kind; existing ones are removed. Commands and plugins still spawn |
| `sweepMinutes` | 5 | How often mobs, dropped items and XP orbs are swept; 0 only at start |
| `quietRules` | true | Random tick speed 0, no fire spread, no mob griefing, no spawner ticks |

## Protection: `modules/protection/config.yml`

`worlds: []` protects every world; list names to protect only those. Each rule is a separate switch: `blocks`,
`damage`, `hunger`, `items` (drop and pickup), `interactions`, `trampling`, `decay`, `weather`, `mobSpawning`.
`fixedTime` is `6000` (noon); `-1` leaves the day cycle alone. Turning `weather`, `mobSpawning` or `fixedTime` off
does not turn the game rule back on; use `/gamerule` for that.
