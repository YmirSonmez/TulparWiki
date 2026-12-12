---
title: FAQ
description: Common questions and setup mistakes for Tulpar Bans.
order: 6
---

# FAQ

### A ban on one server does not reach another server

Check that Redis is enabled in `plugins/TulparBootstrap/network.yml` on both servers, with the same Redis instance. Without
Redis, the other server catches up from the database every 15 seconds, so give it up to that long. If both servers use
SQLite, they do not share a database at all: switch them to MySQL or MariaDB.

### `/ban` says I need `tulparbans.use.perm`

Permanent bans need the permission suffix as well as the command's own permission. Grant `tulparbans.use.perm`, or give
the duration-band suffix that covers the length you use (`.hour`, `.day`, `.week`, `.month`).

### `/ban` says the player is not found

Check the spelling of the name. Staff can find a player by part of their name with `/tulparbans search <query>`.

### I cannot punish myself or a higher rank

This is a safety rule, not a bug. A player cannot punish their own account, and a staff member cannot punish someone of equal or higher rank.

### A chat violation does not turn into a punishment

Check the filter in `modules/punishment/violations.yml`: the rule must have `enabled: true`, and the step must be reached
inside the `window`. Reports come from TulparModeration's chat filters.

### A guilty trial verdict did not apply

A guilty verdict waits in a short cancel window (`adminWindowDurationMillis`, 2 minutes by default). Staff can cancel it
during that window, and a trial with too few votes ends as insufficient participation instead.

### A trial has no courtroom display

The courtroom is off by default. Set a real location in `modules/trial/arena.yml` and turn `enabled` on. Trials still work
through chat and menus without it.

### The sync state on the dashboard is orange

Redis is not connected. Punishments still reach other servers through the database, with a delay.

### A menu or message still shows Turkish

Turkish is the source language. Copy the line into `lang/en/` or your own language file and run `/tulparbans reload`.

### Changes to a file do not apply

Run `/tulparbans reload`. A file with a value outside its range keeps its last good values and logs the error on the console.
