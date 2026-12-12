---
title: FAQ
description: Common questions and setup mistakes with Tulpar Lobby.
order: 8
---

# FAQ

## A server shows Closed, but it is running

The lobby hears from each server through Redis. Check that the server's `network.yml` has `redis.enabled: true`, the
same Redis host and port as the lobby, and that its `serverId` matches the id in `list.yml`. A server silent for three
intervals (default 15 seconds) is shown as Closed.

## The selector shows only the lobby

Redis is off or unreachable on the lobby, so it cannot see the other servers. Enable Redis in `network.yml` on every
server and restart.

## A player cannot connect to a server

The console and the chat tell you why. "Not up" means the server is closed or unreachable. "Full" needs the
`tulparlobby.bypass.full` permission to go in. "Maintenance" needs `tulparlobby.bypass.whitelist` and that player on
the server's whitelist. "Wait before changing server" is the `connectCooldown` (2 seconds by default).

## Players can see the hotbar before they log in

The hotbar is given after login only when AuthMeReloaded is installed. Without AuthMe every player counts as logged in
when they join.

## A player is teleported twice on join

AuthMe's `teleportUnAuthedToSpawn` and Essentials' spawn on join are both on. Set `teleportUnAuthedToSpawn: false` in
AuthMe's `config.yml` so Essentials alone sends the player to spawn.

## The sidebar does not show

The sidebar needs TulparHud. Without it nothing is shown and no error is logged. Check `sidebar.enabled` in
`modules/hud/config.yml` and that the lobby module `hud` is on in `config.yml`.

## Hidden players are still visible to an operator

Operators are hidden too, unless they have `tulparlobby.hide.exempt`. That permission is not granted by default, so
give it with your permission plugin to staff you want to keep visible.

## Chat is closed for everyone

Chat is closed by default (`closed: true`). Open it with `/lobbyadmin chat unlock`, or set `closed: false` to keep it
open after a restart.

## Can I run the lobby modules on a survival server?

Yes. On a game server, set the modules other than `servers` to `false` in `config.yml`. Then `/server`, `/hub` and
`/selector` still work there, and the player-count placeholders too.

## Does it run on Folia?

The plugin declares Folia support in its plugin file, but it has not been tested on a Folia server yet.
