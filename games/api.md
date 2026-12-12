---
title: API
description: The public Tulpar Games API - available games, the active round, who is in a duel, and game events.
order: 6
---

# API

Tulpar Games publishes a small API for other plugins: which games are on, the round that is running, whether a
player is in a wagered duel, and game start, end and win events.

## Dependency

```groovy
compileOnly 'com.github.YmirSonmez.TulparAPI:tulpar-games-api:1.0.0'
```

Full reference: the API wiki page `Games-API` in the TulparAPI repository.

## Main interface

`com.tulparmc.api.games.GamesApi`:

| Method | Returns |
|---|---|
| `availableGames()` | Ids of the games that are switched on |
| `isAvailable(gameId)` | Whether one game id is switched on |
| `activeRound()` | The round running right now, if any |
| `gameOf(playerId)` | The wagered duel the player is in, if any |
| `isInGame(playerId)` | Whether the player is in a wagered duel |

Events are in `com.tulparmc.api.games.event`: `GameStartEvent`, `GameEndEvent`, `GameWinEvent`.

## Example

```java
GamesApi.find()
        .filter(games -> games.isInGame(player.getUniqueId()))
        .ifPresent(games -> player.sendMessage("You are in a duel right now."));
```

`find()` returns an empty optional when Tulpar Games is not enabled.
