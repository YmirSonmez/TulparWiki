---
title: Configuration
description: The farmer config files and their important keys, with the default values.
---

# Configuration

Files in `plugins/TulparFarmer/`:

| File | Controls |
|---|---|
| `config.yml` | How farmers behave: prices, members, sell-all guard, auto features, NPC, hologram, tax, log |
| `collectibles.yml` | The materials a farmer collects and the level ladder of each |
| `messages.yml` | Every chat message |
| `menus/` | Every menu (farmer, product, sell-all confirm, stats, members, log, admin) |
| `dialogs/settings.yml` | The farmer settings form |
| `commands.yml` | Command names, aliases and enabled switches |

## config.yml (important keys)

| Key | Default | Range | Meaning |
|---|---|---|---|
| `saveIntervalSeconds` | 30 | 5-600 | Seconds between saves of changed farmers |
| `disabledWorlds` | empty | | Worlds where farmers collect nothing and cannot be placed |
| `placePermission` | empty | | Permission to place a farmer; empty means none |
| `defaultLimit` | 1 | 0-1000 | Farmers a player may own |
| `buyPrice` | 15000 | 1 to 1,000,000,000 | Price of `/farmer buy` |
| `upgradeEconomy` | vault | | Economy paid for level upgrades |
| `npc.type` | villager | | Mob type, or `PLAYER` |
| `npc.viewRange` | 32 | 8-128 | Blocks at which a player sees the NPC |
| `hologram.enabled` | true | | Text above the NPC |
| `sellAll.cooldownSeconds` | 3 | 0-300 | Wait between two Sell all uses; 0 turns it off |
| `sellAll.confirm` | true | | Confirmation before selling everything |
| `sellAll.randomConfirmSlot` | true | | Confirm button moves to a random slot each time |
| `autoSell.enabled` | true | | Auto-sell is available |
| `autoSell.defaultOn` | false | | New farmers start with auto-sell on |
| `members.max` | 5 | 0-100 | Members per farmer; VIP tiers raise it |
| `xp.enabled` | true | | Farmers collect XP orbs (read at startup) |
| `autoKill.enabled` | true | | Auto-kill; read at startup |
| `autoKill.mobs` | zombie, skeleton, spider, creeper | | Mob types cancelled and looted |
| `autoFarm.enabled` | false | | Auto-farm; read at startup, restart needed |
| `autoFarm.crops` | wheat, carrot, potato, beetroot, nether wart | | Crops harvested when fully grown |
| `tax.sellAll` | 20 | 0-100 | Percent taken from Sell all |
| `tax.reductions` | 2 and 4 points | | Reductions for `tulparfarmer.tax.1` and `.2` |
| `dropped.enabled` | true | | Players' thrown items can be collected |
| `log.keepDays` | 30 | 1-3650 | Log lines kept |
| `log.flushMinutes` | 10 | 1-1440 | Minutes between log writes |

## collectibles.yml

`defaultLevels` is the ladder used by every collected material. Each entry is one level, first entry = level 0:

```yaml
defaultLevels:
  - price: 0
    capacity: 2500
    purchasable: true
    tax: 15
  - price: 1000
    capacity: 10000
    purchasable: true
    tax: 12
```

`materials` lists what is collected. `WHEAT: {}` uses the default ladder; a material can have its own `levels`.
Capacities must grow from one level to the next. Anything not listed falls as it would without a farmer.
