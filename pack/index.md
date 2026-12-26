---
title: Pack
description: "Custom items, furniture, models and effects in a pack your server builds and sends."
---

# Pack

![Pack](/market/pack/banner.png)

Custom content usually means a pack you build by hand, upload somewhere and hope that players receive. Tulpar Pack does the
whole way: you put textures and Blockbench models into a folder, make items, blocks, furniture and glyphs in the game, and
the plugin builds the pack and sends it.

When a player does not see the pack, `/pack status` goes through every step from the build to the client and says what to do.

## Features

**Content**

- Items with textures, attributes, durability, recipes and drops
- Custom blocks on note block states with their own hardness, tool and sounds
- 12 pieces of furniture: seats, storage, lights that switch, dye
- Blockbench models with animations, on their own or on mobs
- 29 animated effects from ready shapes, glyphs for chat and menus, sounds

**Pack**

- Built-in host, upload (LobFile, S3 and R2, Google Drive, Dropbox, HTTP), your own link, or just the file
- Merges folders, zips and the packs of other plugins
- Files for Bedrock (Geyser) and for older clients (ViaBackwards)
- A report that names every missing or broken file

**Editor**

- Make and change items, blocks, furniture and glyphs in the game
- Undo for the last 40 changes; your comments in the files stay
- Send the pack only to yourself first

## Requirements

- Paper 26.3 – 26.4 (Folia supported), Java 25
- **TulparBootstrap** (required; included in the download)
- Optional: Geyser and Floodgate (Bedrock files), WorldGuard (furniture protection), ViaBackwards (older clients)

## Installation

1. Put every jar from the download into `plugins/` (TulparBootstrap is included).
2. Start the server once.
3. Open port 8163 (TCP) or choose another way in `modules/pack/config.yml` (`hosting.mode`). Join and accept the pack, then type `/pack status`.

See also: [commands](./commands), [configuration](./configuration), [languages](./languages), [sending the pack to players](./hosting), [faq](./faq).
