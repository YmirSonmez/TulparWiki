---
title: Network
description: What works across servers in Tulpar Essentials, what must be shared, and what stays per server.
---

# Network

Tulpar Essentials can run on several servers. What is shared depends on the setup.

## What is shared

- **Balances:** stored in the database. With MySQL, every server reads and writes the same balances. A balance change
  is announced over the network so the other servers refresh their cache.
- **Announcements:** an announcement can go to this server, to one named server, or to the whole network.

## What stays per server

- **Homes** and **back** locations are kept per server id, so a home made on one server is not on another.
- **Random-teleport** saved spots and **warps** are per server: each server has its own worlds.
- Kit boxes and giveaways follow the database you configure.

## Requirements

- The same database on every server (MySQL for several servers).
- The Redis setting of TulparBootstrap (`network.yml`, off by default). Without it, announcements and cache refresh stay
  local.
- Velocity or another proxy is not needed for the shared economy. Players moving between servers are the proxy's job.

## Limits

Essentials' own teleport commands do not move a player to another server. Use your proxy's server switch for that.
