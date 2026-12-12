---
title: Configuration
description: The Tulpar Sky config files and their main keys.
---

# Configuration

Files are in `plugins/TulparSky/`. Run `/tulparsky reload` after a change.

## config.yml

| Key | Default | Meaning |
|---|---|---|
| `modules.<name>` | `true` | Switches a module on or off (`fly`, `ad`, `reveal`, `worth`, `lava`) |

## modules/fly/config.yml

| Key | Default | Meaning |
|---|---|---|
| `requireIsland` | `true` | Fly only on a recognized island; `false` lets fly work anywhere for players with the use permission |
| `whitelistedWorlds` | `[island-world]` | Worlds where the island check is skipped |
| `tickIntervalSeconds` | `1` | How often the island check and time countdown run |
| `warningThresholdSeconds` | `30` | When the countdown title starts |
| `grantCheckIntervalSeconds` | `60` | How often periodic grants are checked |
| `periodicGrants` | one entry | Recurring grants per permission: `permission`, `amountSeconds` (default 7200), `intervalSeconds` (default 86400), `mode`, `validitySeconds` |
| `unlimitedFlyPermission` | `tulpar.tulparsky.fly.unlimited` | Holders are never charged |

Message keys in the same file: `actionBarFormat`, `warningTitle`, `timeAddedMessage`, `infoMessage`, and others.

## modules/fly/coupons.yml

The fly coupon item: `material` (default `CLOCK`), `name` and `lore`. The seconds on each coupon are set when it is
given with `/fly coupon`.

## modules/ad/config.yml

| Key | Default | Meaning |
|---|---|---|
| `usePermission` | `tulpar.tulparsky.ad.use` | Base permission for `/ads` |
| `adminPermission` | `tulpar.tulparsky.ad.admin` | Admin subcommands |
| `defaultCurrency` | `vault` | Economy used when a package sets none |
| `attributionWindowSeconds` | `300` | How long a warp visit after seeing an ad still counts as ad-driven |
| `maxCustomMessageLength` | `60` | Length limit for a buyer's message |
| `minGapSecondsBetweenAds` | `20` | Minimum gap between any two ads |
| `placeholderIdentifier` | `tulparskyad` | Prefix for `%tulparskyad_...%` placeholders |

## modules/ad/packages.yml

One entry per package. Each has `displayName`, `saleType` (`DIRECT` or `AUCTION`), `price`, `durationSeconds`,
`slotCount`, `currency` and `deliveryMethods` (`ACTIONBAR`, `TITLE` or `CHAT`).

Defaults shipped: `bronze` (direct, 1000, 3600 s, 3 slots) and `gold` (auction, 5000 starting price, 86400 s, 1 slot).

## modules/reveal/config.yml

| Key | Default | Meaning |
|---|---|---|
| `enabled` | `true` | Master switch for the island reveal |
| `debug` | `true` | Verbose `[Reveal-Debug]` logs; set to `false` once it works |
| `assemblyDurationTicks` | `100` | Length of the build |
| `assemblyEasing` | `EASE_OUT` | Easing of the fly-in |
| `holdTicks` | `40` | How long the finished build is shown before the teleport |
| `schematicMaxBlocks` | `400` | Above this, an evenly spaced subset of blocks is used |

## modules/lava/config.yml

| Key | Default | Meaning |
|---|---|---|
| `usePermission` | `tulpar.tulparsky.lava.use` | Permission to scoop lava |
| `requireOwnIsland` | `true` | Only on your own island |
| `consumeObsidian` | `false` | Removes the obsidian after giving lava |

## modules/worth/

No config file. `/worth` reads SuperiorSkyblock2's block values live.
