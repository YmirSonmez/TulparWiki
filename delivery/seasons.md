---
title: Seasons and profiles
description: How a delivery season runs, how profiles define it, and how rewards are handed out.
order: 1
---

# Seasons and profiles

A **season** is one run of a **profile**. The profile file says how long the season lasts, which categories
players deliver to, which items each category takes and what the rewards are.

## Season states

| State | What happens |
|---|---|
| `IDLE` | No season yet. The first season always starts with `/delivery admin start` |
| `RUNNING` | Deliveries are accepted. Reminders before the end, standings at `standingsEvery` |
| `BREAK` | The season has ended and its rewards are handed out. Menus show its results. The next season starts after `breakBetween` (or at `startTime`) |

## Rotation

`config.yml` decides which profile runs next:

- `order: SEQUENCE` runs the `profiles` list in order, round and round.
- `order: RANDOM` picks any of them. It never picks the profile that just ran, when there are two or more.
- An empty `profiles` list means every file in `profiles/`, in alphabetical order.
- `autoStart: false` stops the rotation when a season ends. Start the next one with `/delivery admin start`.
- `startTime` (for example `"20:00"`, server time) makes a season start only at that time of day.

## Profile file

```yaml
name: Farming Week
icon: WHEAT
description: Everything from fields and pens counts.
duration: 7d
categories:
  - id: crops
    name: Crops
    icon: WHEAT
    items:
      WHEAT: 1
      PUMPKIN: 2
      MELON_SLICE: 0.25
      "#minecraft:wool": 1
    pick: 0
    tiers:
      - points: 500
        description: [ "<#989FA9>Bronze", "  <#F8FAFE>16 Iron ingots" ]
        rewards: [ { type: item, material: IRON_INGOT, amount: 16 } ]
        premiumRewards: [ { type: money, amount: 5000 } ]
    rankRewards:
      - { from: 1, to: 1, minPoints: 1, rewards: [ { type: money, amount: 250000 } ], message: "You finished first in Crops." }
overallRewards: []
```

| Key | Meaning |
|---|---|
| `name`, `description` | Shown to players in menus and the start announcement |
| `icon` | The material shown for the season |
| `duration` | Season length, for example `7d`, `3d12h`, `2h` |
| `categories` | One entry per category. Each has its own items, tiers and ranking. Category ids are a-z, 0-9 and `-`; `overall` is reserved |
| `items` | Material or item tag (`#minecraft:logs`) with the points one item is worth. `0.5` means two items per point |
| `pick` | `0` means every item counts. A number means each season picks that many items at random |
| `tiers` | Personal goals, smallest first. Players claim them from the category menu. `premiumRewards` go to players with `premiumPermission` as well |
| `rankRewards` | Rewards for the places of the category ranking when the season ends |
| `overallRewards` | Rewards for the places of the overall ranking (every category's points added up) |

Reward types are the TulparCore ones: `item`, `money` (with an economy such as `vault`) and `command`, where
`{player}` is the player's name.

Changes to a profile apply to a running season on `/delivery admin reload`. Items that a season already picked at
random stay picked.

If an item fits more than one category, it counts for the first category in the profile.

With `plainItemsOnly: true` (the default), items with a custom name, lore or model data are never taken.

## Rewards and offline players

- At the end, every category's ranking, the overall ranking and every tier not yet claimed are paid. A tier reached
  but not claimed is not lost. It is paid at the end of the season.
- Online players get their reward at once. Offline players get it from the database on their next login. After
  AuthMe login, if AuthMe is installed.
- A reward that does not fit in the inventory drops at the player's feet.
- The stored reward is a copy of the profile at the time of the season. Editing the profile later does not change it.
- The season's end is saved before rewards are handed out. If the server crashes during the payout, a reward can be
  missing, but no reward is paid twice.

## Points

Points of online players are written to the database every `progressFlushMinutes` (default 10). A player's points
are also written when they leave and at shutdown. Rankings are read from the database once a minute, so they can be
up to that many minutes behind. A player's own points in the menu are always current.
