---
title: Menus
description: The menus Tulpar Games ships, what each one does, and how to restyle them.
order: 4
---

# Menus

Tulpar Games ships its menus as YAML files in `plugins/TulparGames/menus/`. Each file is one chest menu: its layout,
items, actions and sounds. Change a file, then run `/tg reload`. To restyle menus in general, see the platform menu
guide at `/platform/menus`.

| File | Opened by | What it does |
|---|---|---|
| `hub/game_hub.yml` | `/gamehub` | The Game Hub: slot machine, coin flip, dice duel, jackpot, stats, daily streak, leaderboard |
| `hub/game_leaderboard.yml` | Leaderboard button in the hub | Top players of each game |
| `jackpot/jackpot.yml` | `/jackpot menu`, `/jackpot` without an amount | The pot, its contributors, next draw, and the join button |
| `jackpot/jackpot_draw.yml` | A draw | The animation shown during a jackpot draw |
| `coinflip/coinflip_picker.yml` | `/coinflip` without arguments | Pick an online player, then type the bet |
| `coinflip/coinflip_reveal.yml` | An accepted coin flip | The coin both players watch |
| `diceduel/diceduel_picker.yml` | `/dice` without arguments | Pick an online player, then type the bet |
| `diceduel/diceduel_reveal.yml` | An accepted dice duel | The dice both players watch |

The slot machine is not a chest menu. It is a panel that follows the player in the world; its texts are in
`modules/slots/panel.yml`.

## Editing a menu

- Each menu has a `layout` of rows. Letters in the layout are the items under `items:`.
- Item `name` and `lore` take MiniMessage, and `{placeholders}` are filled in at runtime.
- `actions` run a command, open another menu or close the menu.
- The English menu texts are in `lang/en/menus/`. Copy a file there to change the English text, and keep the same key names.
