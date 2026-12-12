---
title: Giveaways
order: 3
description: Templates, starting and ending giveaways, entry types and weights by permission.
---

# Giveaways

A giveaway is started from a template: a file that says what is given, for how long, and how the announcement reads.
Players do not need a menu; they see the giveaway in the announcements.

## Commands

| Command | What it does | Permission |
|---|---|---|
| `/giveaway` | Opens the giveaway menu | `tulparcore.giveaway.use` |
| `/giveaway list` | Running giveaways | `tulparcore.giveaway.use` |
| `/giveaway info <id>` | Details of one giveaway | `tulparcore.giveaway.use` |
| `/giveaway join` | Enters a giveaway (needed for click entry) | `tulparcore.giveaway.use` |
| `/giveaway start <template>` | Starts one now | `tulparcore.giveaway.admin` |
| `/giveaway end <id>` | Ends it now and picks winners | `tulparcore.giveaway.admin` |
| `/giveaway cancel <id>` | Cancels it | `tulparcore.giveaway.admin` |
| `/giveaway reroll <id>` | Picks new winners | `tulparcore.giveaway.admin` |

## Entry types

- **AUTO** (default): when the giveaway ends, every eligible, online player not in vanish is entered. Players do nothing.
- **CLICK**: only players who run `/giveaway join` or click the join button in an announcement are entered.

Every entrant has the same chance, except that a template's `weights` multiply the chance of players with a given
permission. The highest matching multiplier counts. A player wins a giveaway at most once.

## Templates

Each template is one file in `modules/giveaway/templates/<id>.yml`. An example file `ornek.yml` is created on first
start. Keep one template per giveaway type; a template runs at most one giveaway at a time.

## Limits

This module's guide marks it as not yet tested on a live server. Test it on a copy of your server before a big event.
