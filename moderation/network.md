---
title: Network
description: What works across servers in Tulpar Moderation, what must match on every server, and what stays local.
order: 6
---

# Network

Tulpar Moderation works across servers only through the shared Redis connection of the platform. Without that
connection every feature still works on one server.

## What works across servers

- **Staff chat** (`/sc`): a staff line goes to every server; staff there see it with the server's name, using `crossServerFormat`.
- **Chat spy** (`/chatspy`): the public chat of the other servers is shown to staff who have `tulparmod.chat.spy`. Staff can turn it off with `/chatspy`.
- **Online staff** (`/online`): the list includes the staff of the other servers, collected for a short time.

## What stays on one server

- Vanish, its level and its history.
- Freezes and the freeze history. A freeze applies on the server where it was given.
- Chat filters, cooldowns and the chat mute.
- Ready answers and staff statistics.

## What must be the same on every server

- The shared Redis connection in `plugins/TulparBootstrap/network.yml`. Each server needs its own `serverName`, so staff can tell where a line came from.
- The same plugin version on every server.

## Punishments across servers

Tulpar Moderation does not hold network-wide punishments. Chat violations are handed to TulparBans when it is
installed, and TulparBans decides and records them.
