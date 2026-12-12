---
title: Placeholders
description: PlaceholderAPI placeholders of Tulpar Milestones with their meaning and example output.
order: 7
---

# Placeholders

Requires PlaceholderAPI. `<id>` is the chain's file name, for example `nether-yolu`.

## Per chain

| Placeholder | Meaning | Example |
|---|---|---|
| `%tulparmilestones_chain_<id>_name%` | Display name | `Nether's Opening` |
| `%tulparmilestones_chain_<id>_stage%` | Running stage's name | `Open the Nether` |
| `%tulparmilestones_chain_<id>_status%` | Status | `In progress` |
| `%tulparmilestones_chain_<id>_percent%` | Progress of the running stage | `42` |
| `%tulparmilestones_chain_<id>_progress%` | Progress as a bar or count | |
| `%tulparmilestones_chain_<id>_remaining%` | Amount still needed | |
| `%tulparmilestones_chain_<id>_objectives_count%` | Number of objectives in the stage | `2` |
| `%tulparmilestones_chain_<id>_countdown%` | Time left to a pending world reset | `1d 4h` |
| `%tulparmilestones_chain_<id>_starts_in%` | Time until the chain starts | |
| `%tulparmilestones_chain_<id>_ends_in%` | Time until the chain ends | |
| `%tulparmilestones_chain_<id>_objective_<objective>_name%` | Objective's name | |
| `%tulparmilestones_chain_<id>_objective_<objective>_current%` | Objective's progress | `12000` |
| `%tulparmilestones_chain_<id>_objective_<objective>_target%` | Objective's target | `50000` |
| `%tulparmilestones_chain_<id>_objective_<objective>_remaining%` | Objective's remaining amount | |
| `%tulparmilestones_chain_<id>_objective_<objective>_percent%` | Objective's percent | `24` |
| `%tulparmilestones_chain_<id>_top_<n>_name%` | Name of rank `n` on the total leaderboard | `Steve` |
| `%tulparmilestones_chain_<id>_top_<n>_score%` | Score of rank `n` on the total leaderboard | |
| `%tulparmilestones_chain_<id>_stagetop_<n>_name%` | Name of rank `n` in the running stage | |
| `%tulparmilestones_chain_<id>_stagetop_<n>_score%` | Score of rank `n` in the running stage | |
| `%tulparmilestones_chain_<id>_my_score%` | The viewing player's score | |
| `%tulparmilestones_chain_<id>_my_rank%` | The viewing player's rank | |
| `%tulparmilestones_chain_<id>_my_stage_share%` | The viewing player's share of the stage, percent | |

## Nearest goal

| Placeholder | Meaning |
|---|---|
| `%tulparmilestones_nearest_active%` | Name of the active goal closest to completion |
| `%tulparmilestones_nearest_active_stage%` | Its running stage |
| `%tulparmilestones_nearest_active_percent%` | Its progress |
| `%tulparmilestones_nearest_active_countdown%` | Its reset countdown |
