---
title: Configuration
description: The files of Tulpar Essentials, what each controls, and the main keys.
---

# Configuration

All files live under `plugins/TulparEssentials/`.

| File | What it controls |
|---|---|
| `config.yml` | The `modules` map: which modules start. A module not listed starts. |
| `modules/<module>/config.yml` | The module's settings (for example `modules/rtp/config.yml`, `modules/giveaway/config.yml`) |
| `modules/<module>/messages.yml` | Every player-facing text of the module |
| `modules/<module>/commands.yml` | Command names, aliases, permissions and descriptions |
| `modules/shop/categories/<category>.yml` | Market categories and their items |
| `modules/shop/discounts.yml` | Running discounts (kept across restarts; `endsAt` is epoch milliseconds, `0` means no end) |
| `modules/giveaway/templates/<id>.yml` | One giveaway template per file |
| `modules/voucher/vouchers.yml` | Voucher types |
| `menus/<name>/*.yml` | Menus, one folder per feature |
| `dialogs/<name>/*.yml` | Input dialogs used by menus |

## The module switches

`config.yml` holds one entry per module, lowercase, `true` or `false`:

```yaml
modules:
  economy: true
  homes: true
  rtp: false
```

A module left out of the map starts. Switching a module off with `/essentials disable <module>` writes the same map,
so it stays off after a restart. The Core module cannot be switched off.

## Main keys (examples)

| File | Key | Meaning |
|---|---|---|
| `modules/shop/config.yml` | `announceDiscounts` | `false` tells only the staff member who started a discount |
| `modules/rtp/config.yml` | `worlds.<name>.minRadius`, `maxRadius` | Distance from the search centre |
| `modules/giveaway/config.yml` | `flushMinutes` | How often giveaway history is written to the database |
| `modules/voucher/config.yml` | `serial.enabled` | Serial numbers on vouchers |
| `modules/mail/config.yml` | `boxSize`, `cooldown`, `keepDays` | Mails a box holds, the wait between two mails, days until old mail is deleted |
| `modules/daily/config.yml` | `days` | The daily calendar, one entry per day in a row; it starts again after the last one |
| `modules/daily/config.yml` | `graceDays` | Days a player may miss without losing the streak |
| `modules/daily/config.yml` | `playtime` | One-time rewards for `hours` played; an empty list turns them off |
| `modules/daily/config.yml` | `remindSeconds` | Seconds after joining until a waiting reward is mentioned; `0` means never |

The daily rewards need a database, and players need `tulparcore.daily.use`.

The full list of keys for each file is generated with the plugin's config reference. Use the names in the files; a
wrong key is reported in the console at start-up.
