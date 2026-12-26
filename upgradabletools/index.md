---
title: Tulpar Upgradable Tools
description: Tool mastery for Paper 26.3 – 26.4 - tools, weapons and armour climb tiers through quests, materials and branch choices.
order: 1
---

# Tulpar Upgradable Tools

![Tulpar Upgradable Tools](/market/upgradabletools/banner.png)

Tulpar Upgradable Tools gives every pickaxe, axe, shovel, hoe, shears, sword, spear, mace, bow, crossbow, trident and piece of armour a **mastery path**. Start using an item and its mastery begins. Each tier asks for a few **quests** (picked from the tool's group) and some **materials**. When both are done, you upgrade the tool and it earns **rewards**: enchantments past the vanilla limit, stats, abilities and kill effects.

Progress is stored on the item itself. There is no database table to set up.

## Requirements

- Paper 26.3 – 26.4 (Folia supported, `folia-supported: true`)
- Java 25
- TulparBootstrap (required; included in the download)
- Optional: TulparSkills (tier gates by skill level, skill XP rewards), PacketEvents (progress lines drawn into item packets), WorldGuard (region flags)

## Installation

1. Download Tulpar Upgradable Tools and put every jar from the download into `plugins/` (TulparBootstrap is included).
2. Start the server once.
3. Check the console for errors. `/mastery admin doctor` reports problems in groups and abilities.

## First 5 minutes

1. Hold a sword or a pickaxe and type `/mastery`. If `autoStart` is on (default), the mastery already started when you first used the tool. The message in chat says which group started.
2. The menu shows the tier's quests (top rows) and materials (middle row), and the upgrade button below.
3. Do a quest by using the tool. Progress shows in the action bar and in the item's lore.
4. Right click a quest to swap it. Each tier gives free swaps.
5. Deposit the materials with the hopper button. Items with a changed name or lore are not taken.
6. When every quest and material is done, click **Upgrade**.

Continue to [commands](./commands), [menus](./menus), [configuration](./configuration) or [FAQ](./faq).
