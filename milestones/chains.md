---
title: Chains and objectives
description: How to write a goal chain, its stages, objectives, actions and rewards.
order: 4
---

# Chains and objectives

A chain is a file in `chains/`. Stages run in order: a stage starts when the one before it is complete and its actions
have run.

```yaml
displayName: Nether Path
icon: NETHERRACK
onExpire: KEEP_PROGRESS
stages:
  - id: open
    displayName: Open the Nether
    requiredObjectives: 0
    objectives:
      - { id: donation, displayName: Donation, icon: GOLD_INGOT, type: DONATE, amount: 10000000, economy: vault, station: true }
      - { id: netherrack, displayName: Netherrack, icon: NETHERRACK, type: BREAK_BLOCK, amount: 50000, materials: [NETHERRACK] }
    onComplete:
      - { type: WORLD_UNLOCK, world: world_nether }
      - { type: BROADCAST, message: "<#FB55B1>The Nether is open!" }
    contributionRewards:
      - topRanks: 3
        minSharePercent: 0
        rewards: [ { type: money, amount: 250000, economy: vault } ]
        message: "You were #{rank} in the {stage} stage."
```

## Objective types

| Type | Counts | Needs |
|---|---|---|
| `DONATE` | Money a player chooses to give in the contribution menu | `economy` |
| `DELIVER_ITEM` | Items a player hands in; renamed or re-loreed items are refused | `materials` |
| `BREAK_BLOCK` | Blocks broken by a player; a block the player placed does not count | `materials` |
| `PLACE_BLOCK` | Blocks placed by a player | `materials` |
| `CRAFT` | Items crafted (shift-click counts correctly) | `materials` |
| `SMELT` | Items taken out of a furnace | `materials` |
| `FISH` | Catches | `materials` (empty = any catch) |
| `KILL` | Mobs killed by a player | `entities`, e.g. `[ZOMBIE, SKELETON]` |
| `PLAYTIME` | One unit per minute of non-AFK online play | |
| `VOTE` | A vote received through Votifier, credited to the voter | Votifier installed |
| `EXTERNAL` | Moves only with `/milestone admin contribute` | |

`materials` takes material names or tags: `[OAK_LOG, "#logs", "#minecraft:wool"]`. `world` limits progress to one world.
`station: true` shows a DONATE or DELIVER_ITEM objective in the contribution menu.

## Actions

| Type | What it does |
|---|---|
| `WORLD_UNLOCK` | Opens `world`, which is in `lockedWorlds`, for as long as the stage stays complete |
| `WORLD_RESET` | After `resetCountdown`, regenerates `world` with a new seed. Players inside are moved to `safeHubWorld` `evacuateBefore` the reset |
| `BROADCAST` | Announces `message` to the whole server (`{chain}`, `{stage}`) |
| `COMMAND_LIST` | Runs `commands` from the console, in order (`{chain}`, `{stage}`) |
| `PERMISSION_GRANT` | Gives `permission` to everyone |

If the world is managed by TulparVerse, the reset is done by Verse and the seed and spawn stay correct.

## Rewards

`contributionRewards` ranks the contributors of a stage. `topRanks: 0` means every rank; `minSharePercent` filters by share
of the stage. Rewards are `item` (`material`, `amount`), `money` (`amount`, `economy`) and `command` (`command`, `asConsole`,
with `{player}`). An offline player's reward waits in the database and is given on their next join.
