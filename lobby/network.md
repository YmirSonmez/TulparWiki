---
title: Network
description: What the lobby shares across servers, what must match on every server, and how Velocity is set up.
order: 7
---

# Network

The lobby works across your network through Redis and Velocity.

## What is shared

- **Player counts and state.** Every Paper server publishes its player count, its maximum and its state (Open,
  Full, Maintenance) to Redis every `statusIntervalSeconds` (default 5). Vanished players are not counted.
- **Server changes.** A player is sent through Velocity's plugin message channel (`Connect`). No plugin is needed on
  the proxy.

A server that has not been heard from for three intervals shows as **Closed**. Without Redis the selector shows only
the lobby itself, and Velocity still decides where a player may go.

## What must match on every server

- Each server has its own `serverId` in `plugins/TulparBootstrap/network.yml`, and that id is the id in the lobby's
  `list.yml`. If Velocity calls the server something else, set `proxyName` in `list.yml`.
- Redis is enabled with the same host and port on every server.

## Velocity

In `velocity.toml`:

- The server names under `[servers]` match the ids (or `proxyName`).
- `bungee-plugin-message-channel = true` (the default).
- Your lobbies are listed in `try`, so a player lands on a lobby when joining.
- `failover-on-unexpected-server-disconnect = true` sends a player to a lobby if their server crashes.

**Security:** Velocity's own `/server` command runs on the proxy. With AuthMe, a player who has not logged in can use it
to leave the lobby. Install AuthMeVelocity, or remove Velocity's `/server` permission from players. The lobby's own
`/server` already refuses players who have not logged in.
