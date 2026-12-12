---
title: Menus
description: The menus Tulpar Moderation ships and how to restyle them.
order: 4
---

# Menus

Tulpar Moderation ships its panels as menu files under `plugins/TulparModeration/menus/`. Each file is one menu: its
title, its layout (one row per line, a letter per button) and the actions of each button.

| Folder | Menus | What they do |
|---|---|---|
| `menus/vanish/` | `vanish`, `vanish_list`, `vanish_history`, `vanish_player_history` | The vanish panel, the vanished list and the history |
| `menus/freeze/` | `freeze`, `freeze_list`, `freeze_player`, `freeze_history`, `freeze_player_history`, `freeze_stats` | The freeze panel, the frozen list, a player's freeze view and statistics |
| `menus/staff/` | `staff`, `staff_stats`, `staff_leaderboard`, `staff_online`, `staff_activity`, `staff_coverage`, `staff_trend`, `staff_warnings` | The staff panel and its statistics |
| `menus/answer/` | `answer`, `answer_categories`, `answer_category`, `answer_list`, `answer_select`, `answer_favorites`, `answer_history`, `answer_stats` | The ready-answer panel |
| `menus/activityrewards/` | `activity` | The activity rewards panel |

## Restyling a menu

1. Open the menu file, for example `menus/vanish/vanish.yml`.
2. Change a material or a name under `items:`. Names use the legacy `&` colour codes.
3. Move a button by moving its letter in `layout:`.
4. Run `/vanish reload` or restart the server.

The menus in your language are in `lang/<language>/menus/`; see [languages](./languages) for how the texts are chosen.

For the platform's menu guide see `/platform/menus`.
