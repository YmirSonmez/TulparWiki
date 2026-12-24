---
title: Tulpar Cosmetic
description: Tags, prefixes, chat colours and glows that players pick in menus, with seasons, permissions and prices.
---

# Tulpar Cosmetic

![Tulpar Cosmetic](/market/cosmetic/banner.png)

Tulpar Cosmetic lets players wear a look of their own. Every player has four cosmetic **slots**: tag, prefix, chat colour
and glow. In each slot a player picks one option from a menu, and the choice shows in chat, on the glow and in item links.

- Four slots out of the box, and you can add more in the catalog
- Access per option: free, permission, money (Vault), or owned only (granted by staff)
- Season rule per option: permanent, reset on season change, or kept
- @mentions with a sound and a highlight for the named player
- Item, inventory and ender chest links in chat ([item], [inv], [ender])
- PlaceholderAPI values for every slot
- Menus for players, YAML for everything else; English and Turkish ship in the jar

## Requirements

- Paper 26.3 – 26.4 (Folia supported)
- Java 25
- TulparBootstrap (required; included in the download)
- Optional: Vault and an economy (paid options), LuckPerms (permission options and rank refresh), PlaceholderAPI,
  PacketEvents (item links in every chat channel), TulparEssentials (chat format), TulparHud (glow layer)

## Installation

1. Download Tulpar Cosmetic and put every jar from the download into `plugins/` (TulparBootstrap is included).
2. Start the server once.
3. Restart after changing `plugins/TulparCosmetic/config.yml`, or run `/cosmetic reload`.

## First 5 minutes

1. Type `/cosmetic`. The catalog opens with one card per slot.
2. Open a slot, hover an option to see its preview, and click it to select it.
3. Paid or permission options show their rule in the lore. A purchase uses `/cosmetic buy <id>` or the menu.
4. Grant a cosmetic to a player with `/cosmetic grant <player> <id>` (staff).

## More

- [Commands and permissions](./commands)
- [Configuration](./configuration)
- [Menus](./menus)
- [Languages](./languages)
- [Placeholders](./placeholders)
- [FAQ](./faq)
