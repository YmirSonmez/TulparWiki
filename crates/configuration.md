---
title: Configuration
description: "The files of Tulpar Crates."
---

# Configuration

All paths are under `plugins/TulparCrates/`.

| File | Content |
|---|---|
| `config.yml` | Bulk opening limit, animations at the same time, rarities, how often records are written |
| `crates/<id>.yml` | A crate: name, block places, hologram, how it opens, animation, pity, rewards |
| `keys/<id>.yml` | A key: name, item, `virtual: true` for a key without an item |
| `animations/<id>.yml` | Animation type, length, radius, sound, particles |
| `messages.yml` | Every text the player reads |

Run the reload command after a change: `/crate reload`.
