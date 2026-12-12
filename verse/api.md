---
title: API
description: "The Tulpar Verse API for other plugins: read managed worlds and regenerate them."
order: 6
---

# API

Other plugins can read the managed worlds and regenerate one with a seed. The full reference is in the
Verse API wiki page of the public TulparAPI documentation.

## Dependency

```groovy
compileOnly 'com.github.YmirSonmez.TulparAPI:tulpar-verse-api:1.0.0'
```

```yaml
depend: [TulparBootstrap]
softdepend: [TulparVerse]
```

## Example

```java
VerseApi.find().ifPresent(verse -> {
    if (verse.isManaged("arena")) {
        verse.regenerate("arena").thenAccept(world ->
                getLogger().info("New seed: " + world.getSeed()));
    }
});
```

`regenerate` works on the server thread and its future completes there. The main world is not managed and cannot be
regenerated; `isManaged` returns false for it.
