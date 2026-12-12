---
title: Network (Redis)
description: Connect several servers through one Redis so Tulpar plugins see each other's status and messages.
order: 7
---

# Network (Redis)

The network is optional. It is off by default, and a single server needs nothing from this page.

When it is on, every server on the same Redis shares:

- **Status**: each server says it is up and how many players it has, every few seconds. A server silent for three
  intervals counts as offline. Server selectors and `/links` read these counts.
- **Typed messages**: plugins send each other messages over the same link (for example a balance change or a staff alert).

Transfers between servers go through your proxy (Velocity or BungeeCord). The platform sends the `Connect` message; the
proxy does the move.

## Setup

Edit `plugins/TulparBootstrap/network.yml` on every server:

```yaml
serverId: lobby-1          # unique per server
serverName: Lobby 1        # shown in lists and announcements
redis:
  enabled: true
  host: 10.0.0.5
  port: 6379
  password: ""
  database: 0
  ssl: false
  keyPrefix: "tulparnetwork:"
  statusIntervalSeconds: 5
```

- `serverId` must differ on every server. It is how a server tells its own messages from the others'.
- Use the same `keyPrefix` and the same Redis on every server that should see the others.
- `reconnectIntervalSeconds` (30 by default) is how often a server retries when Redis is unreachable.
- `/links` shows whether the network is connected and which servers are online.

## Checks

- `/links` on each server: the network line should say connected and list the others.
- If `enabled` is `true` but the host cannot be reached, the server keeps running as a single server and logs the error.
