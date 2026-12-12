---
title: Placeholders
description: Every %tulpardelivery_...% placeholder with its meaning.
order: 5
---

# Placeholders

Placeholders use the prefix `%tulpardelivery_...%`. They work in PlaceholderAPI and on the HUD. They can be read
from any thread.

## Season

| Placeholder | Meaning | Example |
|---|---|---|
| `status` | The season state | `Running` |
| `season` | Season number | `3` |
| `profile` | Profile name | `Farming Week` |
| `ends_in` | Time left, long format | `2 d 4 h` |
| `ends_in_short` | Time left, short format | `2d 4h` |
| `next` | Name of the next profile | `Mining Week` |
| `starts_in` | Time until the next season starts | `5 h` |
| `participants` | Players who delivered this season | `14` |

## Categories

Replace `<id>` with the category id from the profile.

| Placeholder | Meaning |
|---|---|
| `category_<id>_name` | Category name |
| `category_<id>_points` | The player's points in the category |
| `category_<id>_rank` | The player's rank in the category |
| `category_<id>_next_tier` | Points needed for the player's next tier |
| `category_<id>_top_<n>_name` | Name of the player in place `n` |
| `category_<id>_top_<n>_points` | Points of the player in place `n` |

## Overall ranking

| Placeholder | Meaning |
|---|---|
| `overall_name` | The overall ranking's name |
| `overall_points` | The player's overall points |
| `overall_rank` | The player's overall rank |
| `overall_top_<n>_name` | Name in overall place `n` |
| `overall_top_<n>_points` | Points in overall place `n` |

Rankings are read from the database once a minute. A player's own points are current.
