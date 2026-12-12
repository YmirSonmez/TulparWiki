---
title: API
description: Reading Player Shop's shops from your own plugin.
order: 6
---

# API

Player Shop has a public API for reading its physical shops and reacting to shop events. It reads only; creating, trading
and deleting shops stay with the commands and menus.

## Dependency

```groovy
compileOnly 'com.github.YmirSonmez.TulparAPI:tulpar-playershop-api:1.0.0'
```

```yaml
depend: [TulparBootstrap]
softdepend: [TulparPlayerShop]
```

## Getting the API

```java
PlayerShopApi.find().ifPresent(shops -> ...);   // optional
PlayerShopApi shops = PlayerShopApi.get();      // required: throws ApiUnavailableException
```

Package `com.tulparmc.api.playershop`; events in `com.tulparmc.api.playershop.event` (`PlayerShopCreateEvent`,
`PlayerShopDeleteEvent`, `PlayerShopPurchaseEvent`).

The full method list is in the TulparAPI repository, [PlayerShop-API](https://github.com/YmirSonmez/TulparAPI/blob/main/wiki/PlayerShop-API.md).
