---
title: Tulpar Bans
description: Network-wide bans, mutes and warnings that reach every server, with escalation ladders and community trials for Paper 26.3 – 26.4 and Folia.
order: 0
---

# Tulpar Bans

![Tulpar Bans](/market/bans/banner.png)

Tulpar Bans issues and enforces punishments across your whole network. A ban, mute, kick or warning is written to one
shared database, and with Redis every server learns about it at once. A banned player is kicked from any server they are
online on, and a mute applies everywhere. Chat filter violations can climb an escalation ladder on their own, and hard
cases can go to a community trial where staff vote.

Every message, menu and command name is a file. Turkish and English ship in the jar.

## Requirements

- Paper 26.3 – 26.4 or Folia, Java 25
- TulparBootstrap (required; included in the download)
- Redis through TulparBootstrap's `network.yml` (optional; live sync between servers)
- TulparModeration (optional): its chat filters and reports issue real Bans punishments
- TulparEssentials (optional): staff and Discord notifications

## Installation

1. Download Tulpar Bans and put every jar from the download into `plugins/` (TulparBootstrap is included).
2. Start the server once.
3. Edit `plugins/TulparBans/database.yml` if you want MySQL or MariaDB. SQLite works out of the box.
4. For multi-server networks, enable Redis in `plugins/TulparBootstrap/network.yml`.
5. Run `/tulparbans reload` after a config change.

## First five minutes

1. Type `/tulparbans` to open the dashboard. Its bans and mutes buttons list everything in effect right now.
2. Type `/ban <player> 7d Cheating`, then check `/history <player>`.
3. Try `/warn <player> Test` and watch the player's record grow.
4. Read `plugins/TulparBans/modules/punishment/violations.yml` to see how chat filter ladders are set up.

See [commands](./commands) for every command and [configuration](./configuration) for every file.
