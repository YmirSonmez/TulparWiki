---
title: Tulpar Recap
description: A free death recap for PvP servers. After a death, the player sees the whole fight hit by hit.
---

# Tulpar Recap

![Tulpar Recap](/market/recap/banner.png)

Tulpar Recap answers the question every player has after a fight: how did I die? It remembers each hit of a fight, and after
the death it shows them in a menu, in order: who, with what, how much, from how far, and the health that was left.

![The recap in the game](/market/recap/02-postcard.gif)

## Requirements

- Paper 1.21.4 or newer, up to 26.4, or a fork of it (played on 26.3; started on 1.21.4 and 1.21.8; built against 26.4). Spigot and Folia are not supported.
- Java 21 or newer
- Nothing else: one jar, no database, no TulparBootstrap

## Installation

1. Put `TulparRecap-1.0.0.jar` into `plugins/`.
2. Restart the server. `plugins/TulparRecap/` appears with `config.yml` and `lang/`.

## In the menu

- **Head of the attacker**: hearts they had left and the totems they popped.
- **Damage taken**: hits, criticals, how long the fight lasted, and the share of every attacker.
- **Your side**: damage you dealt, health you got back, your popped totems.
- **The hits**: the weapon as the icon, the damage as the number on it. The last 21 hits are shown; the totals count all of them.
- A popped totem stands between the hits, and the last hit has a skull.
- **Share in chat**: others open the same recap with a click.

A crystal or TNT counts for the player who set it off. Falls, fire, lava, drowning and mobs are hits too.

## Commands

| Command | What it does | Permission |
|---|---|---|
| `/recap` (`/deathrecap`) | Your last death | `tulparrecap.use` (everyone) |
| `/recap share` | Post your last death in chat | `tulparrecap.share` (everyone) |
| `/recap toggle` | Your own chat line off or on | `tulparrecap.use` (everyone) |
| `/recap player <name>` | The last recap of an online player | `tulparrecap.others` (op) |
| `/recap reload` | Read the files again | `tulparrecap.admin` (op) |

## Configuration

```yaml
# Tulpar Recap - https://ymirsonmez.github.io/TulparWiki/recap/

# The file in lang/ that players read: en, tr, or a copy of your own.
language: en

# A fight is over when nothing hit the player for this long; older hits are not in the recap.
fightSeconds: 20

# Deaths without any other player or mob in the fight (a fall, lava) get a recap too.
recapWithoutAttacker: true

# The line in chat after a death, with the button that opens the recap.
chatLine: true

# Open the menu by itself when the player respawns.
openOnRespawn: false

# Tell the killer how the fight went: damage dealt, hits, criticals, hearts left.
killerLine: true

# Show how many hearts the killer had left. Some practice servers keep that secret.
showKillerHealth: true

# Seconds between two shares of one player.
shareCooldownSeconds: 30
```

## Texts and languages

English and Turkish are in `lang/en.yml` and `lang/tr.yml`; `language:` in `config.yml` chooses one for the whole
server. For another language, copy a file, translate it and write its name there. Colours are
[MiniMessage](https://docs.advntr.dev/minimessage/format.html). An empty text switches a chat message off. A line that is
missing from your file comes from the jar, so an update never leaves a gap.

## Questions

**Are recaps saved?** No. They are kept in memory until the server restarts.

**Can I hide the killer's health?** Yes: `showKillerHealth: false`.
