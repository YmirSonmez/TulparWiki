---
title: API
description: Read spawner blocks and listen to spawner events from another plugin.
order: 6
---

# API

TulparSpawner's stackable spawner blocks: where each one is, who placed it, and the spawners it holds. Available while
the Spawner module is enabled. Vanilla spawners are not part of this API.

## Dependency

```groovy
compileOnly 'com.github.YmirSonmez.TulparAPI:tulpar-spawner-api:1.0.0'
```

```yaml
depend: [TulparBootstrap]
softdepend: [TulparSpawner]
```

## Getting the API

```java
SpawnerApi.find().ifPresent(spawners -> ...);   // optional
SpawnerApi spawners = SpawnerApi.get();         // required: throws ApiUnavailableException
```

Package `com.tulparmc.api.spawner`, events in `com.tulparmc.api.spawner.event`.

## Methods

| Method | Returns | Notes |
|---|---|---|
| `at(Location)` | `Optional<Spawner>` | The block at the location; empty for a vanilla spawner or no spawner |
| `inChunk(Chunk)` | `List<Spawner>` | Every spawner block in the chunk |
| `maxPerBlock()` | `int` | How many spawners one block may hold |
| `maxTypesPerBlock()` | `int` | How many different types one block may hold |

## Events

| Event | When |
|---|---|
| `SpawnerPlaceEvent` | A player placed a new block |
| `SpawnerStackEvent` | A player added spawners to a block |
| `SpawnerBreakEvent` | A player broke a block or took spawners out |

The events are not cancellable: the change is already saved when they fire.

The full reference is in the API wiki ([Spawner-API](https://github.com/YmirSonmez/TulparAPI/blob/main/wiki/Spawner-API.md)).
