---
title: Tulpar Lobby
description: The lobby server for your network. A server selector with live player counts, a hotbar, a PvP sword, double jump and launch pads, and a protected, lean world.
---

# Tulpar Lobby

![Tulpar Lobby](/market/lobby/banner.png)

Tulpar Lobby turns a Paper server into the lobby of your network. Players arrive, get a compass that opens a server
selector with the live player count and state of every server, and can move between servers with one click. The
lobby world is protected and light: no block breaking, no hunger, no mobs, and other worlds are unloaded while nobody
is in them.

What it gives you:

- A server selector (`/selector`, or the compass) with a row per server: players, state (Open, Full, Maintenance,
  Closed) and a click to connect
- A hotbar that is given after login and cannot be dropped or moved
- A PvP sword: right-click it to turn PvP on for a fight with another player who also has PvP on
- Double jump and launch pads
- Closed chat that staff can open, lock and clear
- A welcome title and chat lines on join, with separate text for first visits
- Optional sidebar and tab through TulparHud
- A server NPC and hologram per server, placed where you stand

## Requirements

- Paper 26.3 – 26.4
- Java 25
- TulparBootstrap (required; included in the download)
- Velocity as the proxy, with the lobbies and game servers listed in `velocity.toml`
- Redis, for live player counts across servers (without it the selector shows only the lobby itself)
- Optional: TulparEssentials (spawn teleport on join, NPCs, holograms, `/preferences`), TulparHud (sidebar and tab),
  TulparCosmetic (cosmetics button), AuthMeReloaded (login gate), PlaceholderAPI

## Installation

1. Download Tulpar Lobby and put every jar from the download into `plugins/` (TulparBootstrap is included). Start the server once.
2. On every server of the network, set `serverId` and enable Redis in `plugins/TulparBootstrap/network.yml`:

   ```yaml
   serverId: survival
   serverName: Survival
   redis:
     enabled: true
     host: 127.0.0.1
     port: 6379
     password: ""
     statusIntervalSeconds: 5
   ```

3. In `velocity.toml`, keep `bungee-plugin-message-channel = true` (the default) and add your lobbies to `try`.
4. List your servers in `plugins/TulparLobby/modules/servers/list.yml`, then run `/lobbyadmin reload`.
5. With AuthMe, set `teleportUnAuthedToSpawn: false` in AuthMe's `config.yml` so Essentials handles the spawn teleport.

## First five minutes

1. Join the lobby. The compass and the other hotbar items appear once you are logged in.
2. Right-click the compass or type `/selector`. Click a server to go there.
3. Type `/lobbyadmin servers` to see every server's state as the network sees it.
4. Type `/lobbyadmin npc survival` where you stand to place a server NPC with a live hologram.
5. Type `/lobbyadmin chat unlock` to open the lobby chat for everyone, then `/lobbyadmin chat lock` to close it again.

See [commands](./commands), [configuration](./configuration), [menus](./menus), [network](./network) and [FAQ](./faq).
