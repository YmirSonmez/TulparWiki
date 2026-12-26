---
title: FAQ and troubleshooting
description: Common questions and the messages you may see in the console or in chat.
order: 6
---

# FAQ and troubleshooting

## Setup

**The plugin does not load.**
Check that TulparBootstrap is in `plugins/` too. It is required.

**My tool has no mastery.**
Only groups in the list can gain mastery (pickaxes, axes, shovels, hoes, shears, swords, spears, maces, bows, crossbows, tridents and armour). Fishing rods belong to another plugin. If `autoStart` is `false`, start the mastery with `/mastery` while holding the tool.

**The console says a group or an ability could not be loaded.**
The error names the file and the line (for example `abilities/combat.yml lifesteal.rules[0].effects[1]`). That ability is left out until the file is fixed. Run `/mastery admin doctor` to see the count of problems.

**Lore is missing on items.**
With PacketEvents, lore is drawn into packets. Without it, lore is written into the item when progress changes. Creative mode and spectator mode do not show packet lore.

## Gameplay

**My quest did not count.**
Quests do not count: blocks you placed, spawner mobs (unless `countSpawnerMobs` is on), creative and spectator play, worlds in `disabledWorlds`, and damage above the target's remaining health. Check the region too: a WorldGuard flag can refuse mastery items.

**I cannot upgrade.**
Finish every quest of the tier and deposit every material. The menu shows what is missing. Some tiers also need a branch choice first, and TulparSkills tier gates need a skill level.

**I cannot use my tool at an anvil or workstation.**
Mastery tools follow the `itemRules` in `config.yml`. The chat message names the rule that refused the action. A locked tool cannot be used at workstations.

**The tool lost its progress after a shulker or bundle.**
Progress is saved on the tool when it changes or leaves your hand. A tool inside a shulker or bundle may lose the quest count since its last save.

**Old items from a previous version do not have progress.**
Old item data is not carried over. The old items become ordinary items.

## Administration

**How do I test a change to a group?**
Run `/mastery admin simulate <group>` before and after the change. The report shows quests per tier, reward pressure and the most common rewards.

**How do I give a tool to a player?**
Use `/mastery admin template <player> <template>` for a ready tool, or `/mastery admin give <player> <token>` for a mastery item.

**How do I speed up quests for an event?**
Run `/mastery admin boost 2 1h`. The multiplier is capped by `maxBoost`. End it with `/mastery admin boost 1 0`.

**Reload did not apply my change.**
Run `/mastery admin reload`. If a file has an error, the console names it and the old value stays in use.
