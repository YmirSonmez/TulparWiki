---
title: API
description: Using the Tulpar Duels API from another plugin - the main interface, the events, and a short example.
order: 11
---

# API

Other plugins can read Tulpar Duels' matches, statistics and ELO ratings, and listen for the start and end of a fight,
through the `tulpar-duels-api` artifact. The artifact contains only interfaces, records, enums and events; it depends on
nothing but the Paper API.

## Dependency

```groovy
compileOnly 'com.github.YmirSonmez.TulparAPI:tulpar-duels-api:1.0.0'
```

```yaml
# your plugin.yml
depend: [TulparBootstrap]
softdepend: [TulparDuels]
```

The package is `com.tulparmc.api.duels`, and the events are in `com.tulparmc.api.duels.event`.

## Main interface

`DuelsApi` is the entry point:

| Method | Returns |
|---|---|
| `DuelsApi.find()` | `Optional<DuelsApi>`, empty when Duels is not running |
| `DuelsApi.get()` | `DuelsApi`, or `ApiUnavailableException` when Duels is not running |
| `matchOf(UUID)` | The match a player is in, from the arena set-up until they are home; empty while queued |
| `isInDuel(UUID)` | Whether the player is in a match |
| `matches()` | Every match in progress |
| `modes()` | The mode ids players can fight in, in menu order |
| `stats(UUID, mode)` | The player's totals in a mode (`DuelStats`): wins, losses, draws, kills, deaths, streak, best streak |
| `rating(UUID, mode)` | The player's ELO in a mode (`DuelRating`): rating, games and peak |

The match methods need the `match` module, and the statistics and rating methods need the `stats` module. Every
method reads memory and can be called from any thread. A player's statistics are loaded when they join and dropped
some time after they leave, so an offline player may get an empty answer.

## Events

| Event | When |
|---|---|
| `DuelStartEvent` | A match starts |
| `DuelEndEvent` | A match ends. It carries the match id, mode, kit, whether it was ranked, the players and the winners |

## Example

```java
DuelsApi.find().ifPresent(duels -> {
    boolean busy = duels.isInDuel(player.getUniqueId());
    duels.rating(player.getUniqueId(), "classic").ifPresent(rating ->
            player.sendMessage("Your classic ELO: " + rating.rating()));
    if (busy) {
        player.sendMessage("You are in a duel right now.");
    }
});
```

Keep the call on the thread you are on: the methods are cheap and do not wait for the database.

## Notes

- The API reports what Duels knows. It does not start or end a match, and it does not change a rating.
- The full API page, with the complete list of types, is in the TulparAPI repository's `wiki/` folder.
