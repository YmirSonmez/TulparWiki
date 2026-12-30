---
title: Commands
description: "Commands and permissions of Tulpar Gens."
---

# Commands

| Command | Description | Permission |
|---|---|---|
| `/gens` | Your generators, income, vault, heists and season in one menu | `tulpargens.use` |
| `/gens sell` | Sells the products you carry | `tulpargens.use` |
| `/gens bounties` | Thieves with a price on their head | `tulpargens.use` |
| `/gens top` | The ranking of the season | `tulpargens.use` |
| `/gens give <player> <tier> [1-64]` | Gives generators | `tulpargens.admin` |
| `/gens wand <player> [multiplier] [uses]` | Gives a sell wand; -1 uses: without end | `tulpargens.admin` |
| `/gens boost <player> <speed\|sales> <multiplier> <minutes>` | Faster generators or better sales for a while | `tulpargens.admin` |
| `/gens event start <event> [minutes]` | Starts an event; `/gens event stop` ends it | `tulpargens.admin` |
| `/gens admin info <player>` | Generators, vault and prestige of a player | `tulpargens.admin` |
| `/gens admin clear <player>` | Removes all generators of a player for good | `tulpargens.admin` |
| `/gens reload [module]` | Reads the files again | `tulpargens.admin` |

`/gens` also answers to `/gen` and `/generators`, `/gens bounties` to `/gens bounty`.

## Permissions

| Permission | Default | Purpose |
|---|---|---|
| `tulpargens.use` | everyone | The menu, selling, bounties and the ranking |
| `tulpargens.autosell` | none | A full vault is sold by itself; players can switch it off in the vault menu |
| `tulpargens.admin` | op | Giving, events, reload, and opening or breaking the generators of others |
| `tulpargens.slots.<n>` | none | How many generators may stand; the highest counts |
| `tulpargens.sell.<x>` | none | Sale multiplier, for example `tulpargens.sell.1.5`; the highest counts |

## Renaming and disabling commands

Every module has its own `commands.yml`. This is `/gens sell` in `plugins/TulparGens/modules/generator/commands.yml`:

```yaml
sell:
  name: sell
  enabled: true
  permission: tulpargens.use
  aliases: []
```

Restart the server after a change.
