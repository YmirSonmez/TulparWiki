---
title: Developer API
description: "The TulparDelivery public API for other plugins: the running season, points, tiers and rankings."
order: 6
---

# Developer API

TulparDelivery publishes an API for other plugins. The full reference is on the [TulparAPI wiki](https://github.com/YmirSonmez/TulparAPI/wiki/Delivery-API).

## Dependency

```groovy
compileOnly 'com.github.YmirSonmez.TulparAPI:tulpar-delivery-api:1.0.0'
```

```yaml
depend: [TulparBootstrap]
softdepend: [TulparDelivery]
```

## Getting the API

```java
DeliveryApi.find().ifPresent(delivery -> ...);   // optional
DeliveryApi delivery = DeliveryApi.get();        // required: throws ApiUnavailableException
```

The package is `com.tulparmc.api.delivery`, events are in `com.tulparmc.api.delivery.event`. The overall ranking
id is `DeliveryApi.OVERALL` (`"overall"`).

## What it offers

- `phase()`, `currentSeason()`, `nextSeasonStart()`, `categories()`
- `points(playerId, categoryId)` and `tier(playerId, categoryId)`
- `leaderboard(categoryId)` and `rank(playerId, categoryId)`

Values come from memory. Points and tiers are known only for online players.

## Event

`ItemsDeliveredEvent` is a Bukkit event fired when a player delivers items. It gives the player id, the number of
items, the points and the per-category details.
