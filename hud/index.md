---
title: Tulpar HUD
description: Tab list, sidebar, name tags, nameplates, per-viewer glow and boss bars from one writer, for Paper 26.3 – 26.4 and Folia.
---

# Tulpar HUD

![Tulpar HUD](/market/hud/banner.png)

Tulpar HUD is the one plugin that writes a player's screen: the tab list header and footer, the sidebar, name tags, multi-line nameplates above heads, per-viewer glow and boss bars. Other plugins do not draw on the screen themselves. They add a layer (a season board, a duel timer, a freeze), and TulparHud shows the top layer of each kind to each player.

## Features

- **Tab list:** header, footer, live text, and sort rules applied in order (group, number, text, or condition).
- **Sidebar:** several boards with conditions; the first one a player matches is shown. Up to 15 lines.
- **Name tags:** name formats from `names.yml`, the first matching rule wins.
- **Nameplates:** optional lines above the head, each with its own rule (off by default).
- **Glow:** per-viewer colours, so a rule can show red to enemies only.
- **Boss bars:** fixed bars from `bossbars.yml` plus temporary bars from other plugins; at most `bossbarMaxVisible` (default 3) show at once.
- **Custom placeholders:** animations, colour rules and scrolling text in `custom-placeholders.yml`.
- **Languages:** Turkish and English ship in the jar; sidebar, tab, bars and nameplates follow each viewer's language.

## Requirements

- Paper 26.3 – 26.4 (Folia: declared in `plugin.yml`), Java 25.
- TulparBootstrap (included in the download) and PacketEvents.
- Optional: PlaceholderAPI, Vault, LuckPerms, TulparCosmetic, TulparDuels, PvpSeason.

## Installation

1. Put every jar from the download into `plugins/` (TulparBootstrap is included). Also install PacketEvents.
2. Start the server once. Files are created under `plugins/TulparHud/`.
3. Install the PlaceholderAPI expansions the default files use (`Player`, `Server`, `Vault`, `LuckPerms`), or remove those lines.

## First 5 minutes

1. Join the server: the default sidebar and tab list are already on.
2. Open `plugins/TulparHud/tab.yml` and change the header and footer.
3. Open `scoreboard.yml`, edit a line, then run `/hud reload`.
4. Type `/hud debug` to see the layers and the costliest live texts.
5. Players can type `/scoreboard` to hide their own sidebar.

See [commands](./commands), [configuration](./configuration) and [languages](./languages).
