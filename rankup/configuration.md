---
title: Configuration
description: Every Tulpar Rankup config file, what it controls, and its important keys with their defaults.
order: 3
---

# Configuration

Every file lives under `plugins/TulparRankup/`. Run `/rankup reload` after you change one.

| File | What it controls |
|---|---|
| `modules/rankup/config.yml` | The rank ladder, requirement templates, the LuckPerms track and skyblock reset |
| `modules/rankup/commands.yml` | The `/rankup` command, its reload and its editor |
| `modules/rankup/messages.yml` | The rank menu texts and the `/rankup` messages |
| `modules/rankup/editor-messages.yml` | The rank editor texts |
| `modules/templates/config.yml` | Reward templates and perk (advantage) templates, shared by ranks and VIP tiers |
| `modules/vip/config.yml` | VIP packages (tiers), coupon rules, the store link and announcements |
| `modules/vip/commands.yml` | The `/vip` command, `give` and its editor |
| `modules/vip/messages.yml` | Coupon, purchase and VIP messages |
| `modules/vip/editor-messages.yml` | The VIP editor texts |
| `menus/rankup.yml` | Layout and items of the rank menu |
| `dialogs/vip/vip.yml`, `dialogs/vip/vip_tier.yml` | The `/vip` dialog and the tier page |

## modules/rankup/config.yml

| Key | Default | Meaning |
|---|---|---|
| `enabled` | `true` | `false` keeps the rank module from starting. |
| `luckpermsTrack` | `rankup` | The LuckPerms track that orders the ranks. Every group on it needs a `rankLadder` entry. |
| `finalRankGroup` | `hakim` | The group of the last rank. Its holder sees the "top of the ladder" button. |
| `skyblock.enabled` | `false` | With SuperiorSkyblock2: take the rank back when the player leaves the island it was earned on. |
| `standardSuccessCommands` | see file | Action lines run after every rankup. |
| `requirementTemplates` | money, level, playtime, claim_key | Requirements by id. Each has a type, a name, a placeholder, a lore line and deny commands. |
| `rankLadder` | Rookie, Miner, Explorer, Ruler | The ranks, one per group of the track, in track order. |

### Requirement types

| Type | Reads the value from | Default template |
|---|---|---|
| `CURRENCY` | Vault, by `currencyId` (`vault`) | `money`: 10000 for the first rank |
| `XP_LEVEL` | The player's level | `level`: 20 for the first rank |
| `PAPI_NUMERIC` | A PlaceholderAPI placeholder | `playtime`: `%statistic_hours_played%`, in hours |
| `ITEM` | Items in the inventory (`itemMaterial`, `itemId`) | `claim_key`: a tripwire hook |

### A rank

```yaml
rankLadder:
  - groupName: caylak
    infoMaterial: COAL
    infoDisplayName: "<#989FA9><b>◆ Rookie</b>"
    viewPermission: group.default
    requirements:
      - templateId: money
        value: 10000
      - templateId: playtime
        value: 3
      - templateId: level
        value: 20
    rewards:
      - templateId: claim_anahtari
        quantity: 1
    successMessage: "..."
```

`viewPermission` is the permission that lets the player see this rank in the menu. `rewards` use the reward templates in
`modules/templates/config.yml`.

## modules/templates/config.yml

| Key | Meaning |
|---|---|
| `rewards.<id>.loreFormat` | The line a player reads in the menu. `{quantity}` is replaced. |
| `rewards.<id>.commandFormat` | What grants it, one action line: `[console] <command>`, `[player] <command>`, `[message] <text>`, `[sound] <sound>`. |
| `perks[].permissionNode` | A LuckPerms permission. A node ending in `{value}` matches a number (the highest the group has). |
| `perks[].loreFormat` | The line shown when the group has the permission. |

Default rewards include the claim, luck, wizard and spawner keys, money (`para`), claim blocks and eight spawner eggs.
Default perks include `/fly`, `/heal`, `/feed`, `/ec`, `/hat`, `/enchant`, `/back`, `/workbench`, `/anvil`, `/nick`.

## modules/vip/config.yml

| Key | Default | Meaning |
|---|---|---|
| `enabled` | `true` | `false` keeps the VIP module from starting. |
| `worldRestrictionMode` | `BLACKLIST` | `BLACKLIST`: coupons cannot be used in the listed worlds. `WHITELIST`: only there. |
| `worlds` | `zelduels_arenas` | The worlds the restriction applies to. |
| `bindToRecipient` | `true` | A coupon can only be used by the player it was given to. |
| `announceOnRedeem` | `true` | Announces a used coupon to everyone. |
| `store` | `shop vip` | Where the `/vip` "get VIP" button goes. A link (`https://...`) opens a link; anything else runs as the player. |
| `shopGivesCoupon` | `true` | A package bought in the shop is handed over as a coupon. `false`: applied at once. |
| `announceOnPurchase` | `true` | Announces a package bought in the shop. |
| `tiers` | vip, lvip, mvip, sponsor | The packages. See [VIP packages](./vip-packages). |

## Language

Turkish and English are in the jar. Every text is a file under `plugins/TulparRankup/`. See [languages](./languages).
