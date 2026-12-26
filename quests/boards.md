---
title: Boards and quests
description: "Boards and quests of Tulpar Quests."
order: 60
---

# Boards and quests

## Board kinds

| `kind` | Behaviour |
|---|---|
| `GUIDE` | Chapters in order, once per player. `optional: true` quests do not hold up the next chapter |
| `DAILY`, `WEEKLY`, `MONTHLY` | A new set per player: `draw` per group, `noRepeat` sets without the same quest |
| `SEASON` | Open between `from` and `until`: `MM-dd` every year, `yyyy-MM-dd` once |

`opens: guide/home` keeps a board locked until that chapter is done. Nothing counts while it is locked.

## Quest fields

`id`, `group`, `theme`, `weight`, `name`, `text`, `icon`, `plugins`, `after`, `day`, `go`, `target`, `optional`, `points`, `tasks`, `rewards`.
Never change the `id` of a live quest: progress is stored by it.

`target` with `world`, `x`, `y`, `z` and `travel` shows an arrow and the distance while the quest is tracked.

## Tasks

A task has `type`, `of` (materials, mobs or ids, `*` allowed), `amount`, `spread`, `worlds` and `text`.

- Vanilla: `BREAK_BLOCK`, `PLACE_BLOCK`, `HARVEST`, `KILL`, `CRAFT`, `SMELT`, `FISH`, `ENCHANT`, `BREED`, `TAME`, `SHEAR`, `EAT`, `BREW`,
  `VILLAGER_TRADE`, `ADVANCEMENT`, `COMMAND`, `PVP_KILL`
- Measured: `TRAVEL`, `PLAY_TIME`, `BIOME`, `WORLD`, `XP_LEVEL`, `SKILL_LEVEL`, `PLACEHOLDER`
- By hand: `DELIVER`, `CUSTOM`
- Other Tulpar plugins: `DUEL_WIN`, `CRATE_OPEN`, `SHOP_SELL`, `CLAN_JOIN`, `KOTH_WIN` and more
