---
title: Envoys
description: Timed supply-crate waves that drop across your map, with weighted tiers, prize pools and signal flares.
---

# Envoys

![Envoys](/market/envoys/banner.png)

Tulpar Envoys runs an **envoy event**: a wave of supply crates drops across the map for a set time. Players race to the
crates, right-click one to open it and keep the prize. Each crate rolls its own tier when it lands, and each tier has
its own prize pool. When the wave ends, any crate nobody opened is removed.

Crates are drawn with packets. They fall from the sky only when a player is near enough to see it, and nothing is
placed in your world.

## Features

- Automatic waves on a cooldown, or start one now with a command or a signal flare
- Random drop spots in a ring around a centre, or spots you save in game
- Several crate tiers, each with its own spawn chance, hologram, colours and optional claim permission
- Weighted prize pools with items, money and commands; one prize or a bulk open
- Optional grace period and per-player cooldown between crates
- A ranking of who opened the most crates at the end of a wave, with optional rewards
- Admin menu, reload without restart, placeholders for live status
- Turkish and English included; every text is a file

## Requirements

- Paper 26.3 – 26.4 (Folia supported)
- Java 25
- TulparBootstrap (required; included in the download)

## Installation

1. Download Tulpar Envoys and put every jar from the download into `plugins/` (TulparBootstrap is included).
2. Start the server once.
3. Edit `plugins/TulparEnvoys/modules/envoy/config.yml` if you want to change the timings, drop area or tiers.

## First 5 minutes

1. Type `/envoy admin start` to start a wave now.
2. Look for the crates. A locator firework goes off near each live crate.
3. Right-click a landed crate to open it. The prize menu shows what you won.
4. Type `/envoy admin gui` to see the admin menu and the config files it points to.
5. Type `/envoy admin reload` after you edit a file.

See [commands](./commands) for every command, [configuration](./configuration) for the settings, and
[menus](./menus) for the menus.
