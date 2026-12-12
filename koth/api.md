---
title: API
description: "The public Tulpar Koth API for other plugins: the running koth, the schedule, the win board and its events."
order: 9
---

# API

Tulpar Koth publishes an API for other plugins: `com.tulparmc.api.koth`, artifact `com.tulparmc.api:tulpar-koth-api`.

```groovy
compileOnly 'com.github.YmirSonmez.TulparAPI:tulpar-koth-api:1.0.0'
```

```yaml
depend: [TulparBootstrap]
softdepend: [TulparKoth]
```

Get the API with `KothApi.find()` (optional) or `KothApi.get()` (throws if TulparKoth is not enabled).

Main methods: `active()` (the running koth), `kothIds()`, `nextStart(kothId)`, `wins(playerId, kothId)`. Events: `KothStartEvent`,
`KothCaptureChangeEvent`, `KothEndEvent`. Full reference: the API wiki page `Koth-API`.

```java
@EventHandler
public void onEnd(KothEndEvent event) {
    if (event.reason() == KothEndReason.CAPTURED) {
        event.winner().ifPresent(winner -> achievements.grant(winner, "koth-" + event.kothId()));
    }
}
```
