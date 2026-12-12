---
title: Placeholders
order: 6
---

# Placeholders

Envoys adds PlaceholderAPI placeholders under the `tulparenvoys` identifier. They are available once PlaceholderAPI is
installed.

| Placeholder | Example output | Meaning |
|---|---|---|
| `%tulparenvoys_active%` | `true` | `true` while a wave runs, otherwise `false` |
| `%tulparenvoys_active_count%` | `12` | Crates left unopened in the running wave |
| `%tulparenvoys_next_in%` | `1sa 12dk` | Time until the next wave; `-` while a wave runs |
| `%tulparenvoys_next_in_seconds%` | `4320` | The same time in seconds; `0` while a wave runs |

The time units (`sa`, `dk`, `sn` in Turkish, `h`, `min`, `s` in English) come from the player's language. A time shows
its hours and minutes, or its minutes, or its seconds, never all three at once.
