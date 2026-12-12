---
title: Prizes
description: Winner, second, third and participation prizes, how they are paid, and what happens for offline players.
order: 6
---

# Prizes

Each koth has a `prizes` section in `koths.yml`:

| Key | Who gets it |
|---|---|
| `winner` | The first place |
| `second` | The second place |
| `third` | The third place |
| `participation` | Every player who was in the zone for at least `participationSeconds` in total (default 60, between 1 and 3600) |

Each list holds rewards of three types, the same as the rest of the platform:

```yaml
prizes:
  winner:
    - type: item
      item: ...
    - type: money
      amount: 5000
    - type: command
      command: "cratekey give {player} etkinlik 1"
```

The defaults are:

- `kap`: winner gets a command reward (a crate key), 5000 money; participation 500 money.
- `puan`: winner gets a crate key and 5000 money; second 2500 money; third nothing listed; participation 500 money.

Money prizes are paid through Vault, so any economy plugin works. Without an economy plugin behind Vault the money part cannot be paid.

## Offline winners

A prize for a player who is offline is not lost. It waits and is given at the player's next login.

## When nothing is paid

- `/koth admin cancel` pays nothing.
- A koth that is aborted (arena build failed, error, server shutdown) pays nothing.
- A koth where nobody won pays no place prize. Participation still applies to players who qualified.
