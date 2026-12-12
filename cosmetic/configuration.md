---
title: Configuration
description: The config files of Tulpar Cosmetic, what each controls, and its important keys.
order: 3
---

# Configuration

Files live in `plugins/TulparCosmetic/`.

| File | Controls |
|---|---|
| `config.yml` | Seasons, the catalog (slots), runtime behaviour, placeholders, chat layouts, keywords, mentions, GUI labels, glow worlds |
| `catalog/<slot>.yml` | The options of one slot (created on first use, one file per slot) |
| `share.yml` | Item, inventory and ender chest links in chat |
| `messages.yml` | Every player-facing feedback message |
| `commands.yml` | Command names, aliases, permissions and on/off |
| `menus/*.yml` | The cosmetic menus (catalog, slot, option preview) and share menus |

## config.yml

| Key | Default | Meaning |
|---|---|---|
| `seasons.activeSeasonId` | `season-1` | Season used by season rules |
| `runtime.saveAfterMutation` | `true` | Save after a select, purchase or revoke |
| `runtime.clearInvalidSelectionsOnReload` | `true` | Clear a selection the player no longer has access to |
| `runtime.entitlementAuditIntervalTicks` | `100` | How often access is checked, in ticks |
| `placeholders.namespace` | `tulparcosmetic` | PlaceholderAPI identifier |
| `placeholders.exposeRegistryMetadata` | `true` | Expose counts and ids |
| `glow.worlds` | `[world]` | Worlds where the chosen glow shows |
| `chat.enabled` | `true` | Custom chat formatter; off falls back to other plugins' chat |
| `chat.layout` | (layout string) | Fallback layout; tokens `<prefix> <tag> <player> <suffix> <message>` |
| `chat.mention.enabled` | `true` | @mention rendering |
| `chat.mention.format` | `<#FF8FD0>@{target}</#FF8FD0>` | How a mention looks |
| `chat.mention.sound` | `ENTITY_EXPERIENCE_ORB_PICKUP` | Bukkit sound played to the mentioned player |
| `chat.mention.volume` / `pitch` | `1.0` / `1.15` | Sound volume and pitch |

The catalog (`catalog.slots`) defines each slot: `key`, `displayName`, `placeholder`, `behavior`
(`INLINE_COMPONENT`, `MESSAGE_FORMAT` or `GLOW`), `sortOrder`, `multiSelect`, `maxSelections` and the item shown on its card.

## catalog/&lt;slot>.yml (one option)

| Key | Meaning |
|---|---|
| `id` | Unique option id, used in commands (`/cosmetic select tag tag_founder`) |
| `displayName` | Name shown in menus |
| `renderTemplate` | How the option renders (a MiniMessage text, or a colour name for the glow slot) |
| `messageTemplate` | For the chat colour slot: how the message is wrapped; `{message}` is the text |
| `enabled` | Off hides the option |
| `activeSeasons` | Seasons the option is available in (empty: all) |
| `seasonPolicy` | `PERMANENT`, `RESET_ON_SEASON_CHANGE` or `KEEP_ON_SEASON_CHANGE` |
| `access.mode` | `FREE`, `PERMISSION`, `ECONOMY` or `OWNED_ONLY` |
| `access.permission` | Node for `PERMISSION` mode |
| `access.price` / `access.economyProvider` | Price and economy (`vault`) for `ECONOMY` mode |
| `access.purchasable` / `access.grantableByCommand` | Whether it can be bought in the menu or granted by command |

Sample values from the shipped catalog: a permission-based tag (`tulparcosmetic.tag.founder`), a 2500 money prefix kept
across seasons, and glow colours (`gold`, `aqua`, `light_purple`).

## share.yml

| Key | Default | Meaning |
|---|---|---|
| `proxySync` | `false` | Sync shared snapshots between proxied servers (uses the database) |
| `item.aliases` | `[item]`, `[i]` | Chat text that shows the held item |
| `inventory.aliases` | `[inv]`, `[inventory]` | Chat text that shows the inventory |
| `enderChest.aliases` | `[ender]`, `[ec]` | Chat text that shows the ender chest (18-slot preview) |
