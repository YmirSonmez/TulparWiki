---
title: Tulpar Graves
description: "Free graves for Paper servers: after a death the items wait in a grave and go back to their slots with one click."
---

# Tulpar Graves

![Tulpar Graves](/market/graves/banner.png)

After a death nothing lies on the ground. The items and the experience wait in a grave with the head of the player on its
stone. An arrow above the hotbar leads the player back, and one right click puts every item into the slot it was in.

![Walking back to a grave and opening it](/market/graves/02-postcard.gif)

## Requirements

- Paper 1.21.4 or newer, up to 26.4, or a fork of it (played on 26.3; started on 1.21.4 and 1.21.8; built against 26.4). Spigot and Folia are not supported.
- Java 21 or newer
- Nothing else: one jar, no database, no TulparBootstrap

## Installation

1. Put `TulparGraves-1.0.1.jar` into `plugins/`.
2. Restart the server. `plugins/TulparGraves/` appears with `config.yml` and `lang/`.

## Commands

| Command | What it does | Permission |
|---|---|---|
| `/graves` (`/grave`) | Your graves, with place and time left. Click one to be led there | `tulpargraves.use` (everyone) |
| `/graves guide [number]` | The arrow off, or on to a grave | `tulpargraves.use` (everyone) |
| `/graves player <name>` | The graves of a player | `tulpargraves.admin` (op) |
| `/graves reload` | Read the files again | `tulpargraves.admin` (op) |

`tulpargraves.open.others` (op) opens the graves of others at any time.

## Where a grave stands

| The player died | The grave stands |
|---|---|
| on the ground | right there |
| in the air | on the ground below, up to 24 blocks down |
| in lava or water | on its surface |
| in the void | where they last had ground under their feet |

A grave is made of display entities. It replaces no block, so it never leaves a hole.

## What happens to the items

- What does not fit into the inventory stays in the grave until the player comes back.
- When the time is over, or a player has more graves than `mostPerPlayer`, the grave opens and its items lie on the ground.
- Every grave has a file in `plugins/TulparGraves/graves/`, written the moment the player dies. It is deleted after the items are
  back in the inventory and the player is saved.
- With the game rule `keep_inventory`, in a world of `disabledWorlds`, or without `tulpargraves.use`, there is no grave.

## Configuration

```yaml
# Tulpar Graves - https://ymirsonmez.github.io/TulparWiki/graves/

# The file in lang/ that players read: en, tr, or a copy of your own.
language: en

# How long a grave stands. After that its items lie on the ground. 0 = for ever.
# The time runs while the server is off too, but a grave opens only when a player is near.
lifeMinutes: 60

# So long only the owner can open it, after that everyone. 0 = always only the owner.
lockedMinutes: 0

# With one more the oldest grave of the player opens and its items lie on the ground.
mostPerPlayer: 5

# How much of the experience waits in the grave (without this plugin a player loses most of it).
keptExperiencePercent: 100

# After a death an arrow above the hotbar leads the player back. /graves guide turns it off and on.
guide: true

# Souls that rise from a grave.
particles: true

# In these worlds items drop as always, for example in an arena.
disabledWorlds: []
```

## Texts and languages

English and Turkish are in `lang/en.yml` and `lang/tr.yml`; `language:` in `config.yml` chooses one for the whole
server. For another language, copy a file, translate it and write its name there. Colours are
[MiniMessage](https://docs.advntr.dev/minimessage/format.html). An empty text switches a chat message off. A line that is
missing from your file comes from the jar, so an update never leaves a gap.

## Questions

**Do graves work in claims and protected regions?** Yes. No block is placed, and the owner can open their grave even where
another plugin forbids clicks.

**Does another plugin that keeps some items still work?** Yes. The grave takes only what would have dropped.

**Can others rob a grave?** Not by default. Set `lockedMinutes`, and after that time everyone can open it.
