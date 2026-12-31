---
title: Tulpar Stash
description: "Free quick stack for Paper servers: one command sorts your items into the right chests around you, another finds them again."
---

# Tulpar Stash

![Tulpar Stash](/market/stash/banner.png)

`/stash` puts every item you carry into a container nearby that already holds the same item. Items fly there, lids open and
close. `/stash find diamond` shows which containers hold it, with a glowing icon and the amount over each.

![Items fly into the chests](/market/stash/02-postcard.gif)

## Requirements

- Paper 1.21.4 or newer, up to 26.4, or a fork of it (played on 26.3; started on 1.21.4 and 1.21.8; built against 26.4). Spigot and Folia are not supported.
- Java 21 or newer
- Nothing else: one jar, no database, no TulparBootstrap

## Installation

1. Put `TulparStash-1.0.1.jar` into `plugins/`.
2. Restart the server. `plugins/TulparStash/` appears with `config.yml` and `lang/`.

## Commands

| Command | What it does | Permission |
|---|---|---|
| `/stash` (`/quickstack`) | Put your items into the right containers | `tulparstash.use` (everyone) |
| `/stash find` | Find the item in your hand | `tulparstash.find` (everyone) |
| `/stash find <item>` | Find any item | `tulparstash.find` (everyone) |
| `/stash reload` | Read the files again | `tulparstash.admin` (op) |

## How it chooses

![The find marker](/market/stash/03-split.png)

- An item goes only into a container that already holds the same item, the nearest first. Put one in by hand, the rest follow.
- "The same" means the same in every way: a named or enchanted item is not mixed with plain ones.
- The hotbar, armour and the second hand stay as they are. `hotbar: true` includes the hotbar.
- Locked containers are left alone, and so are loot chests nobody has opened yet.

## Configuration

```yaml
# Tulpar Stash - https://ymirsonmez.github.io/TulparWiki/stash/

# The file in lang/ that players read: en, tr, or a copy of your own.
language: en

# How far /stash and /stash find reach, in blocks (48 at most).
stashRadius: 10
findRadius: 24

# true: /stash takes from the hotbar too. Armor and the off hand are never touched.
hotbar: false

# The containers that count. A * takes every name that fits.
containers:
  - CHEST
  - TRAPPED_CHEST
  - BARREL
  - '*SHULKER_BOX'

# Items that always stay with the player, for example: [TORCH, '*_SWORD', GOLDEN_APPLE]
keep: []

# The time between two uses, in seconds.
cooldownSeconds: 1

# Items fly into the chests and the lids open for them.
animation: true

# How long /stash find shows the containers.
highlightSeconds: 12

# Worlds where the command does nothing.
disabledWorlds: []
```

## Texts and languages

English and Turkish are in `lang/en.yml` and `lang/tr.yml`; `language:` in `config.yml` chooses one for the whole
server. For another language, copy a file, translate it and write its name there. Colours are
[MiniMessage](https://docs.advntr.dev/minimessage/format.html). An empty text switches a chat message off. A line that is
missing from your file comes from the jar, so an update never leaves a gap.

## Questions

**Can players put items into, or look into, the chests of others?** Before it uses a container, the plugin asks the server the
same question a click on it does. A plugin that forbids the click, as claim and region plugins do, forbids this too: the
container is not filled and `find` does not show it.

**Can items get lost when the server stops in the middle?** No. They are moved at once; the flying items are only a picture.
