---
title: API
description: The public API of Tulpar Player Warps for other plugins.
order: 7
---

# API

Dependency: `compileOnly 'com.github.YmirSonmez.TulparAPI:tulpar-playerwarps-api:1.0.0'` (read-only queries and events; the
events need only Paper). Main interface: `PlayerWarpsApi`, obtained with `PlayerWarpsApi.get()` (throws if the module is off) or
`PlayerWarpsApi.find()` (optional).

Events: `PlayerWarpCreateEvent`, `PlayerWarpDeleteEvent`, `PlayerWarpVisitEvent`, in `com.tulparmc.api.playerwarps.event`.

The API only reads warps and fires events. Creating, moving, deleting and visiting stay with the commands and menus.

Full reference: [PlayerWarps API](https://github.com/YmirSonmez/TulparAPI/blob/main/wiki/PlayerWarps-API.md) in the API repository.
