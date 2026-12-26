---
title: Tulpar Moderation
description: Staff tools for vanish, freeze, chat filters, staff stats and ready answers, in menus.
---

# Tulpar Moderation

![Tulpar Moderation](/market/moderation/banner.png)

Tulpar Moderation gives your staff team one plugin for the daily work: a vanish mode with levels, freezing a player in
place while you check them, chat filters, staff statistics, staff chat, and ready-made answers for players. Every panel
opens from a menu, and every message and menu is a file you can edit.

## Features

- **Vanish**: helper, moderator and admin levels, a vanish panel and a history per player.
- **Freeze**: freeze and unfreeze players, with categories, a timeout, a list, a history and a teleport to the frozen player.
- **Chat**: blacklist, caps, flood, cooldown, syntax and whitelist filters, chat mute, slow mode and clear.
- **Staff**: staff panel, statistics, leaderboard, online staff, warnings and staff chat.
- **Answers**: ready replies for players, with categories, favourites and history.
- **Other modules**: item cleanup, activity rewards, placeholder scheduler, OpGuard, sanitizer and command control.

## Requirements

- Paper 26.3 – 26.4 (Folia is not supported)
- Java 25
- TulparBootstrap (required; included in the download)
- Optional: TulparBans, TulparEssentials, PlaceholderAPI, TulparSkills
- The shared Redis connection in `plugins/TulparBootstrap/network.yml`, only for the cross-server features

## Installation

1. Download Tulpar Moderation and put every jar from the download into `plugins/` (TulparBootstrap is included).
2. Start the server once.
3. Restart after changing any file, or use `/moderationcore reload`.

## First 5 minutes

1. Type `/vanish gui` to open the vanish panel.
2. Type `/staff` to open the staff panel and `/freezegui` to open the freeze panel.
3. Type `/chat help` to see the chat controls.
4. Open `plugins/TulparModeration/modules/chat/config.yml` to see the chat filters and turn one off.

See [commands](./commands), [configuration](./configuration) and [menus](./menus) for details.
