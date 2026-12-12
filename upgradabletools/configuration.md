---
title: Configuration
description: The files of Tulpar Upgradable Tools and their most important keys.
order: 3
---

# Configuration

All files are in `plugins/TulparUpgradableTools/`. Run `/mastery admin reload` after changing a file.

| File | Controls |
|---|---|
| `config.yml` | Tempo, what does not count, save interval, packet lore, boosts, workstation rules, sounds |
| `messages.yml` | Chat, action bar, titles, lore lines and themes |
| `commands.yml` | Command names, aliases, permissions and switches (see [commands](./commands)) |
| `stats.yml` | The stats rewards can give, their stacking rule, limits and attribute groups |
| `tokens.yml` | Mastery items: materials, cores, quest swaps, tier skips, boosters, kill effects, themes |
| `cosmetics.yml` | Kill effects |
| `templates.yml` | Ready tools that admins give with `/mastery admin template` |
| `notifications.yml` | Announcements: tool mastered, server boost, admin change |
| `groups/<id>.yml` | One file per tool group: items, quests, materials, rewards, tracking, gates |
| `abilities/*.yml` | Ability scripts; any new `.yml` file here is loaded |
| `menus/` | `mastery.yml`, `mastery_branches.yml`, `mastery_guide.yml` |

## Key settings in `config.yml`

| Key | Default | Range | Meaning |
|---|---|---|---|
| `autoStart` | `true` | | A tool starts its mastery the first time it is used. `false`: only from `/mastery` or a tracking core |
| `amountMultiplier` | | 0.1 to 10 | Quest amounts for the whole server; 0.5 is half as much, 2 twice as much |
| `materialMultiplier` | | 0.1 to 10 | Same for tier materials |
| `freeRerolls` | | 0 to 10 | Free quest swaps per tier |
| `countSpawnerMobs` | | | Mobs from spawners count for kill and damage quests |
| `disabledWorlds` | | | Worlds where nothing counts and no ability works |
| `packetLore` | | | Draw progress lines into item packets (needs PacketEvents) |
| `saveIntervalSeconds` | | | Seconds between saves of progress on tools that are not held |
| `maxBoost` | | | Highest quest speed the personal and server boosts give together |
| `itemRules` | | | What mastery tools may do at crafting, anvil, smithing, grindstone and other workstations |
| `feedback` | | | Sounds, action bar, tier particles and server announcements |

Exact defaults and ranges are in the config reference at `docs/config/index.html` in the repository.

## Group file (`groups/sword.yml`, excerpt)

```yaml
maxTier: 20
continueChance: 90
milestoneEvery: 3
branchOffers: 3
questCount: { min: 2, max: 4 }
maxSameQuest: 1
materials:
  perTier: 2
  pool:
    - { item: "iron_ingot", weight: 12, unlock: 0, amount: "32" }
```

- `maxTier`: last tier. Reaching it announces a master tool.
- `milestoneEvery`: every N tiers the tool offers branches.
- `continueChance`: chance that the tool goes on to the next tier.
- `materials.pool`: weighted materials, unlocked from a tier on.

Before changing a group, run `/mastery admin simulate <group>` to see its balance.
