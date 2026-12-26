---
title: Configuration
description: "The files of Tulpar Pack."
---

# Configuration

All paths are under `plugins/TulparPack/`.

| File | Content |
|---|---|
| `items/*.yml` | Custom items and blocks, id `tulpar:<id>` |
| `glyphs/*.yml` | Pictures for chat and menus |
| `sounds/*.yml` | Sounds of the pack |
| `effects/*.yml` | Animated effects |
| `packs/` | Your ready packs, as folders or zips. On a conflict the first one wins |
| `models/*.bbmodel` | Blockbench models |
| `modules/model/furniture/*.yml` | Furniture |
| `modules/pack/config.yml` | Build, hosting and sending |
| `modules/pack/secrets.yml` | Upload keys. Never share this file. `env:NAME` reads an environment variable |
| `output/` | The last pack and `report.txt` with every warning |

Run the reload command after a change: `/pack reload`.
