---
title: Player Warps
description: Player warps inside each player's own claim, with entry fees, a bank per warp, locks and ratings.
---

# Player Warps

![Player Warps](/market/playerwarps/banner.png)

Tulpar Player Warps lets every player open a warp inside a claim they own. A warp is a teleport point other players can
visit. The owner can set an entry fee, lock it with a paid upkeep, add a description and an icon, and file it under a
kind (for example Build, XP or Market). Each warp has its own **bank** that collects the visit fees.

## Features

- Warps are bound to a GriefPrevention claim of the owner. Only top-level claims count.
- Entry fee per warp, with a server commission; fees go into the warp's bank.
- Bank withdrawal (`/pwarp collect`) and manual deposits (`/pwarp deposit`).
- Paid lock: only the owner visits; upkeep is charged from the bank each interval.
- Warp menu with kinds as tabs, search, sorting and favourites; "recent visits" list.
- 1-5 star ratings from players who have visited the warp.
- Staff menu to manage every warp (`/pwarp admin`).
- Unsafe landing spots ask the visitor first, move them to a safe spot, or refuse the visit (config).
- WorldGuard deny flag `tulpar-playerwarps` (optional) blocks opening warps in a region.
- Turkish and English texts ship in the jar; any language can be added by file.

## Requirements

- Paper 26.3 – 26.4 and Java 25.
- **TulparBootstrap** (required; included in the download).
- **GriefPrevention**: the claim plugin warps are bound to. Without it warps can't be opened, unless `claim.required`
  is set to `false`.
- Optional: Vault, CoinsEngine or ExcellentEconomy for money (the `economy` key picks one), WorldGuard for the deny flag.
- A database from the platform. Without one, warps reset on restart.

## Installation

1. Download Tulpar Player Warps and put every jar from the download into `plugins/` (TulparBootstrap is included).
2. Install GriefPrevention if it is not already there.
3. Start the server once. Edit `plugins/TulparPlayerWarps/config.yml` if you want fees, limits or a different economy.
4. Restart or run the platform reload.

## First five minutes

1. Stand inside your claim and type `/pwarp create`. A form asks for a name and a kind.
2. Type `/pwarp mine` to open your warps. Click a warp to edit it: fee, description, icon, lock and bank.
3. Set a fee with `/pwarp price <warp> <amount>`, or leave it at 0 for free visits.
4. Visit the warp with `/pwarp <warp>` from another account, then rate it with `/pwarp rate <warp> <1-5>`.

See [commands](./commands), [configuration](./configuration) and [menus](./menus).
