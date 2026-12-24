---
title: Tulpar Arena
description: The arena engine of the Tulpar match plugins - templates, warm pools, sessions, spectators and generated arenas.
---

# Tulpar Arena

![Tulpar Arena](/market/arena/banner.png)

Tulpar Arena is the engine that builds, pools and resets the arenas used by Tulpar's match plugins. A template is an
arena definition (a blank area, a captured WorldEdit build, or a generated map). The engine keeps a pool of ready
instances of each template, starts one session per match, lets spectators watch, and resets or removes each instance
when the match ends.

## What it does

- **Templates:** blank, captured from a WorldEdit or FAWE selection, or generated with `/arena design`.
- **Warm pools:** instances built ahead of time, with a hard limit and an idle limit.
- **Sessions:** one per match, with a time cap enforced by a watchdog.
- **Spectators:** free camera, a view behind a participant, or a participant's eyes.
- **Edit tools:** spawns, named points, regions and tags, placed by hand in a temporary instance.

Tulpar Duels, Tulpar Koth and Tulpar PvpSeason need this engine and include it in their downloads.

## Requirements

- Paper 26.3 – 26.4 (Folia supported), Java 25
- TulparBootstrap (free platform)
- WorldEdit or FAWE, only if you use `/arena capture`

## Installation

1. Put TulparBootstrap and TulparArena in `plugins/`.
2. Start the server once. The engine creates `plugins/TulparArena/`.
3. Run `/arena design`, generate an arena, and save it.
4. Check the pool with `/arena pool status <template>`.

## First five minutes

1. Type `/arena design`. Pick a style with left click, change options with left or right click, and press **Generate**.
   You are taken to the arena world to look at it.
2. Press **Save** to name the design. Saved designs appear under **Saved arenas**.
3. Type `/arena list` to see the templates, and `/arena pool status <template>` to see instances and their states.

Pages: [commands](./commands), [generated arenas](./generated-arenas), [menus](./menus),
[configuration](./configuration), [languages](./languages), [FAQ](./faq).
