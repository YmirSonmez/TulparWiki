---
title: Configuration
description: The config files of Tulpar Player Warps and their most important keys.
---

# Configuration

The plugin's files are in `plugins/TulparPlayerWarps/`.

| File | What it controls |
|---|---|
| `config.yml` | Limits, claim rules, categories, fees, bank, lock, unsafe-spot handling, teleport and effects |
| `commands.yml` | Name, enabled state, aliases and permission of every command |
| `messages.yml` | Every text the plugin sends (Turkish and English shipped) |
| `menus/*.yml` | The warp menu, the "my warps" menu, the edit menu, the visitors list, the admin menu |
| `dialogs/*.yml` | The create form, the category picker, the unsafe-spot confirmation and the rating dialog |

## config.yml

| Key | Default | Meaning |
|---|---|---|
| `defaultLimit` | 1 | Warps a player may own without a limit permission (0 to 1000) |
| `limitPermissionPrefix` | `tulparplayerwarps.limit.` | Prefix of the limit permissions |
| `names.minLength` / `names.maxLength` | 3 / 16 | Length of a warp name (1 to 32) |
| `names.allowedCharacters` | `[a-z0-9_-]+` | Regex a warp name must match |
| `names.descriptionMaxLength` | 80 | Longest description (up to 160) |
| `categories` | Build, XP, Market, Other | Kinds of warp; at most 8. Each has `id`, `name`, `icon` and an optional `permission` |
| `claim.required` | true | A warp must be inside a claim of the owner. `false`: anywhere |
| `claim.provider` | `griefprevention` | The claim plugin warps are bound to |
| `claim.onDeleted` | DELETE | Claim deleted: `KEEP`, `DISABLE` or `DELETE` (DELETE also loses the bank) |
| `claim.onOutside` | DELETE | Claim shrunk and the warp is outside: `KEEP`, `DISABLE` or `DELETE` |
| `claim.onOwnerChanged` | DELETE | Claim sold to someone else: `KEEP`, `DISABLE` or `DELETE` |
| `economy` | `vault` | Money for every price, bank and upkeep: `vault`, `tulpar`, `tulpar:<currency>`, `coinsengine:<currency>` ... |
| `prices.createCost` | 0 | Cost of opening a new warp (0 = free) |
| `prices.maxEntryFee` | 10000 | Highest fee an owner may ask (0 = visits are always free) |
| `prices.commissionPercent` | 10 | The server's cut of every fee, 0 to 100 |
| `prices.bankMax` | 100000 | Most money one bank holds; the rest is lost |
| `lock.upkeepInterval` | 1h | How often a locked warp is charged (for example `30m`, `1d`) |
| `lock.upkeepCost` | 50 | Charge per interval, from the bank; 0 = locking is free |
| `disabledWorlds` | empty | Worlds where warps can't be opened |
| `confirmUnsafe` | true | Ask a visitor before going to an unsafe spot; false refuses the visit |
| `recentVisitsKept` | 50 | Recent visits remembered per player (1 to 500) |
| `teleport` | - | Warmup, cancel and cooldown rules of a visit (`cooldownSeconds`, `safety`) |

Example, the default claim and bank rules:

```yaml
claim:
  required: true
  provider: griefprevention
  onDeleted: DELETE
prices:
  commissionPercent: 10
  bankMax: 100000
lock:
  upkeepInterval: 1h
  upkeepCost: 50
```

Durations accept `s`, `m`, `h` and `d` units.
