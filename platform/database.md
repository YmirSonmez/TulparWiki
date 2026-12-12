---
title: Database
description: The platform keeps no database of its own. Where each plugin stores its data and what the platform writes to disk.
order: 8
---

# Database

The platform has no database of its own. Each Tulpar plugin keeps its data in its own `database.yml`, in its own folder
under `plugins/`.

- `type` is `SQLITE` by default: a file in the plugin's folder, no server needed.
- `type` is `MYSQL` for a MySQL server. Set the host, database, user and password under `mysql`.
- A connection pool (HikariCP) is configured under `pool`, for both types.

## What the platform writes to disk

| File | Purpose |
|---|---|
| `plugins/TulparBootstrap/network.yml` | server identity and the Redis connection |
| `plugins/TulparBootstrap/modules/**/*.yml` | the platform's settings and texts |
| `plugins/TulparBootstrap/lang/<code>/` | your translation overrides |
| `plugins/TulparBootstrap/logs/notification/` | the alert archive, only when enabled |
| `plugins/TulparBootstrap/skins.yml` | cached player skins for NPCs |

Back up the `plugins/` folder before an update, as you would for any plugin.
