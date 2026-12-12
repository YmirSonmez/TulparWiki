---
title: API
description: "The public API of Tulpar Rankup, for other plugins: read the ladder and a player's rank, or run a rankup."
order: 7
---

# API

Tulpar Rankup publishes a small API so other plugins can read the rank ladder and a player's rank, or run a rankup.

## Coordinates

```kotlin
dependencies {
    compileOnly("com.tulparmc.api:tulpar-rankup-api:<version>")
}
```

The API is available while TulparRankup's rankup module is enabled. It needs LuckPerms; without it the API is not registered.

## Main interface

`com.tulparmc.api.rankup.RankupApi`:

- `RankupApi.find()`: an `Optional` with the API, empty when the plugin is not enabled.
- `currentRank(UUID)`: the highest ladder rank the player holds in LuckPerms.
- `nextRank(UUID)`: the rank the player can attempt next, with its requirements.
- `ladder()`: every rank, lowest first.
- `rank(String groupName)`: one rank by its LuckPerms group.
- `rankup(Player)`: runs the whole rankup. Call it on the server thread.

The reads use LuckPerms' cache and can be called from any thread. `rankup` returns a `RankupResult`
(`SUCCESS`, `NO_RANK_AVAILABLE`, `FAILED_REQUIREMENTS`, `FAILED_DEDUCTION`, `FAILED_PROMOTION`).

## Example

```java
RankupApi.find()
        .flatMap(ranks -> ranks.nextRank(player.getUniqueId()))
        .ifPresent(next -> player.sendMessage("Next rank: " + next.displayName()));
```

## Event

Every successful rankup fires `com.tulparmc.api.rankup.event.RankupEvent`.
