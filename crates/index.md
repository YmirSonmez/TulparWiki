---
title: Crates
description: "Crates with an in-game editor, world animations, pity and chances you can test."
---

# Crates

![Crates](/market/crates/banner.png)

Making a crate usually means a long YAML file, a reload and a guess about the chances. In Tulpar Crates you put the items
into a menu, pick a rarity and place the block. The editor tells you what a crate still lacks, and a simulation shows what
a hundred or a million openings really give.

Players see the real chance of every reward before they spend a key. They open with physical or virtual keys, one at a time
with an animation or many at once with a single summary.

## Features

**Editor**

- Up to 27 items added at once; the item you put in is copied and handed back
- Undo for the last 20 changes of a crate or key; deleted ones can be restored from a menu
- Reward chances typed as a percentage, the others keep their ratio
- Try an opening without spending a key or giving a reward

**Opening**

- Seven animation types: INSTANT, STRIP and ROULETTE in a menu; SPIRAL, RIFT, METEOR and CARDS in the world
- Sneak to skip an animation; the reward was drawn before it started
- Bulk opening with one summary menu
- Open with keys, with the crate item itself, or for free with a cooldown

**Rules**

- Pity: at least one reward of a rarity after N openings
- Milestone rewards, once or every N openings
- Free and paid rerolls; more with a permission
- Pick one of several drawn rewards
- Limits per player and for the server, permission rewards

**Records**

- History of the last 500 openings, kept 30 days by default
- Simulation up to 1,000,000 openings, also from the console

## Requirements

- Paper 26.3 – 26.4 (Folia supported), Java 25
- **TulparBootstrap** (required; included in the download)
- Optional: TulparPack (3D crate models and animated effects), Vault (money rewards and prices), TulparEssentials (selling keys in the shop)

## Installation

1. Put every jar from the download into `plugins/` (TulparBootstrap is included).
2. Start the server once.
3. Type `/crate editor`, change the starter crate or make your own, and place it with **Place on a block**. Give yourself a key with `/cratekey give`.

See also: [commands](./commands), [configuration](./configuration), [languages](./languages), [crate fields](./fields), [faq](./faq).
