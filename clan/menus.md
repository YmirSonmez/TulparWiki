---
title: Menus
description: The menus Tulpar Clan ships and how to restyle them.
---

# Menus

Every clan menu is a file in `plugins/TulparClan/menus/`. The clan tab bar (`_clan_bar.yml`) is shared: its tabs are General,
Members, Bank, Homes, Relations, Upgrades, War, Rankings and Tools. A tab of a disabled module turns into a grey pane.

| Menu | What it does |
|---|---|
| `dashboard` | The main clan menu: clan card, logs, achievements |
| `members`, `member_detail`, `invites` | Roster, a member's roles, pending invites |
| `bank`, `bank_history` | Balance, deposits and withdrawals, history |
| `homes`, `portal` | Clan homes and the clan teleport list |
| `relations`, `allies`, `enemies` | Alliances and rivalries |
| `upgrades`, `upkeep` | Upgrades and daily upkeep |
| `logs`, `achievements`, `rankings` | Activity, badges, season leaderboard |
| `settings`, `color` | Clan settings and colours |
| `banner_*` | Banner editor, presets and colour and pattern pickers |
| `war`, `war_live`, `war_final`, `war_bracket`, `war_calendar`, `war_fixtures`, `war_leaderboard` | The war league hub, live matches, final screen, bracket, calendar, fixtures and table |

To restyle a menu, copy it and edit the items, materials and lore. Menu text in English lives in `lang/en/menus/`. Changed
menus on an existing server are not replaced automatically: delete the file or compare it with the default to pick up
the change. See the platform menu guide `/platform/menus`.
