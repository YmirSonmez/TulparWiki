---
title: Tulpar Koth
description: Scheduled king-of-the-hill rounds, each in an arena built for it, with capture or score modes and prizes.
---

# Tulpar Koth

![Tulpar Koth](/market/koth/banner.png)

Tulpar Koth runs king-of-the-hill rounds on a weekly schedule. When a koth starts, the architect engine of TulparArena builds a new
arena, a raised podium is placed in the middle with the zone on top, and players fight for it. When the koth ends the arena is
removed. Each koth is either a **capture** (hold the zone alone for a set time) or a **score** (points for every second alone in the zone).

## Features

- Two modes: CAPTURE and SCORE, set per koth
- A new arena for each koth, built when it starts and removed when it ends
- Weekly start slots per koth, in one time zone
- Live boss bar with the holder, the time left and the score
- Prizes by place (winner, second, third) and a participation prize
- Prizes for offline players are given at their next login
- Win board per koth and overall, with PlaceholderAPI placeholders
- Staff commands to start, stop, cancel and reload
- Discord and staff notifications
- English and Turkish included; every text is a file

## Requirements

- Paper 26.3 – 26.4
- Java 25
- TulparBootstrap (hard dependency; included in the download)
- TulparArena (included in the download; needed only for koths that build an arena, not for those at a [fixed place](./arena.md) on your map)
- Optional: Vault + any economy plugin (money prizes), PlaceholderAPI (placeholders)

Folia is not supported; use Paper.

## Installation

1. Download Tulpar Koth and put every jar from the download into `plugins/` (TulparBootstrap and TulparArena are included).
2. Start the server once.
3. The default koths `kap` (capture, Friday 20:00) and `puan` (score, Wednesday 20:00) are created in `plugins/TulparKoth/koths.yml`.
4. Run `/koth list` to see the next starts.

## First 5 minutes

1. Type `/koth list`. You see both koths and when they start next.
2. Type `/koth admin start kap` to try one now. The arena is built first, then everyone online is told it has started.
3. Type `/koth` to walk into the arena. The zone is in the middle of the podium.
4. Read `/koth info` to see who holds the zone and how long is left.
5. When it ends, `/koth top` shows the winners.

See [commands](./commands), [configuration](./configuration) and [modes](./modes).
