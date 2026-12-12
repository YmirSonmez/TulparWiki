---
title: API
description: Read fish, rarities, rod levels and tournaments from another plugin.
order: 7
---

# API

Tulpar Fishing has a public API for other plugins: the fish and rarities, the rod level of a player, the running
tournament with its standings, and the fish caught event.

```groovy
compileOnly 'com.github.YmirSonmez.TulparAPI:tulpar-fishing-api:1.0.0'
```

```java
FishingApi fishing = FishingApi.get(); // throws if TulparFishing is not enabled
int level = fishing.rodLevel(player.getUniqueId()).orElse(0);
```

Full reference: the [Fishing API page](https://github.com/YmirSonmez/TulparAPI/wiki/Fishing-API).
