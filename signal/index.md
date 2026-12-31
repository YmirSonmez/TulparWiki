---
title: Tulpar Signal
description: "Free ping markers for Paper servers: point at a mob, a chest or a place and your friends see a marker through walls."
---

# Tulpar Signal

![Tulpar Signal](/market/signal/banner.png)

Sneak and press the swap key (F). What you look at gets a marker with its name and distance that your friends see through
walls. A second press right after it turns the marker into a warning.

![A friend marks an ore, a chest and a zombie](/market/signal/02-postcard.gif)

## Requirements

- Paper 1.21.4 or newer, up to 26.4, or a fork of it (played on 26.3; started on 1.21.4 and 1.21.8; built against 26.4). Spigot and Folia are not supported.
- Java 21 or newer
- Nothing else: one jar, no database, no TulparBootstrap

## Installation

1. Put `TulparSignal-1.0.1.jar` into `plugins/`.
2. Restart the server. `plugins/TulparSignal/` appears with `config.yml` and `lang/`.

## Commands

| Command | What it does | Permission |
|---|---|---|
| Sneak + F, or `/signal` (`/mark`) | Mark what you look at | `tulparsignal.use` (everyone) |
| F twice, or `/signal danger` | Mark it as a danger | `tulparsignal.use` (everyone) |
| `/signal toggle` | Signals off or on, for yourself | `tulparsignal.use` (everyone) |
| `/signal reload` | Read the files again | `tulparsignal.admin` (op) |

## Kinds

![Ore, chest and danger](/market/signal/03-showcase.png)

Places, ores, containers, items on the ground, animals, monsters, players and warnings each have an icon and a colour. They are
under `kinds:` in the language file. A marker on something that moves follows it, and ends when it is gone.

## Who sees a marker

- `seenBy: NEARBY`: everyone within `hearing` blocks.
- `seenBy: TEAM`: of them only the players in the same scoreboard team (`/team`). Without a team only the sender sees it.
- Never those who turned signals off with `/signal toggle`.

## Configuration

```yaml
# Tulpar Signal - https://ymirsonmez.github.io/TulparWiki/signal/

# The file in lang/ that players read: en, tr, or a copy of your own.
language: en

# Sneak and press the swap key (F) to send a signal. false: only /signal.
sneakAndSwap: true

# Who sees it: NEARBY (everyone within "hearing") or TEAM (of them only the ones in the same scoreboard team, /team).
seenBy: NEARBY
hearing: 100

# How far a player can point, in blocks.
reach: 100

# How long a marker stays.
seconds: 8

# The time between two signals.
cooldownSeconds: 1

# A second press within this time turns the signal into a warning. 0 = off.
dangerSeconds: 0.6

# Players can be pointed at. Whoever is invisible, vanished or spectating never can.
players: true

# A bell from the side the signal is on, and a line in chat.
sound: true
chat: false

# No signals in these worlds.
disabledWorlds: []
```

## Texts and languages

English and Turkish are in `lang/en.yml` and `lang/tr.yml`; `language:` in `config.yml` chooses one for the whole
server. For another language, copy a file, translate it and write its name there. Colours are
[MiniMessage](https://docs.advntr.dev/minimessage/format.html). An empty text switches a chat message off. A line that is
missing from your file comes from the jar, so an update never leaves a gap.

## Questions

**Can it give away hidden players?** No. Players who are invisible, vanished (hidden from you by a vanish plugin) or spectating
cannot be marked. To forbid it for all players, set `players: false`.

**Does F still swap hands?** Yes, when you do not sneak, and always for those who turned signals off.

**How does it work far away?** The game does not draw entities that are far off. For a target more than 40 blocks away the
marker stands on the line between your eyes and the target, at the right size and with the real distance.
