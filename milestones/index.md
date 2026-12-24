---
title: Milestones
description: Server-wide goals the whole community fills together. Stages, objectives and rewards, with world unlocks and scheduled resets.
---

# Milestones

![Milestones](/market/milestones/banner.png)

Tulpar Milestones makes the server's progress shared. A **goal** (a chain) is a row of **stages**, and each stage is a set
of **objectives**: donations, delivered items, mined blocks, mob kills, crafts, catches, minutes played and votes. Every
contribution from every player fills the same progress bar. When a stage completes, its **actions** run: a world unlocks,
a world resets on a countdown, the server is told, a command runs or a permission is granted. The top contributors of a
stage are rewarded.

## Features

- Chains of stages, one YAML file per chain
- 11 objective types, including donations, item hand-ins, block breaking and placing, crafting, smelting, fishing, kills,
  playtime and votes
- World locks that open when a stage completes, and scheduled world resets with countdowns and reminders
- Players are moved to a safe world before a reset; offline players are moved on their next join
- A goals menu, a contribution menu with an amount picker, and a per-chain leaderboard
- Boss bars, titles, sounds and action bar feedback
- Placeholders for scoreboards, holograms and tab lists
- Turkish and English texts; every message is editable

## Requirements

- Paper 26.3 – 26.4 (Folia supported), Java 25
- **TulparBootstrap** (required; included in the download)
- Optional: **Votifier** (vote objectives), **Vault** (money donations), **TulparEssentials** (station NPCs),
  **PlaceholderAPI** (placeholders)

## Installation

1. Put every jar from the download into `plugins/` (TulparBootstrap is included).
2. Start the server once. A sample chain `chains/nether-yolu.yml` is written.
3. Check the console for `1 chain(s) loaded`.

## First 5 minutes

1. Type `/milestone`. The goals menu lists each chain with its stage and percent.
2. Click a chain to open its contribution menu (needs `allowContributeFromProgressMenu: true`, the default). Donate or hand in items.
3. As an admin, type `/milestone admin`. Open a chain to see its stages, objectives and current progress.
4. Test a completion with `/milestone admin forcecomplete nether-yolu`. The broadcast, title and rewards run.

See also: [commands](./commands), [configuration](./configuration), [menus](./menus), [languages](./languages),
[placeholders](./placeholders), [chains](./chains), [faq](./faq).
