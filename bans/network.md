---
title: Network
description: What Tulpar Bans syncs across servers, what must match on every server, and Velocity notes.
order: 5
---

# Network

Tulpar Bans works across a network of servers. A punishment issued on one server is enforced on all of them.

## What syncs

| Change | How it reaches the other servers |
|---|---|
| Ban, mute, kick, warning issued | Sent on the punishment channel (`tulparbans:punishment-events`) and re-read from the database by each server |
| Punishment revoked or expired | Same path as above |
| Online banned player | Kicked on every server where they are online |
| Public announcement | Rendered once on the issuing server and shown on every server (`tulparbans:announcements`) |

Other servers re-read the punishment from the database, so the wire message does not carry the punishment itself. Applying
the same change twice is harmless.

## What must be the same on every server

- **Database.** Every server uses the same `database.yml` target (MySQL or MariaDB). SQLite is for a single server only.
- **Redis.** Enable it in `plugins/TulparBootstrap/network.yml` on every server, with the same Redis instance.
- **Plugin version.** Install the same Tulpar Bans version everywhere.

## Without Redis

Changes still reach every server, but with a delay: each server runs the database catch-up every 15 seconds
(`modules/sync/config.yml`, `reconciliationIntervalSeconds`). The dashboard shows the sync state, and a player who is
banned elsewhere is still refused when they join.

## Velocity

Tulpar Bans does not depend on Velocity. The sync channel is the Redis connection configured in TulparBootstrap's
`network.yml`. Velocity-specific behaviour is not covered by this guide; verify it on your own network before relying on it.
