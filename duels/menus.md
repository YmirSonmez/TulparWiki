---
title: Menus
description: The menus and dialogs Tulpar Duels ships, what each one does, and how to change their layout.
order: 7
---

# Menus

Players do not need commands: `/duel` opens the main menu, and every other menu is reached from it. The menus and
dialogs are files, so you can change their layout, buttons and materials without touching code. The menu files are in
`plugins/TulparDuels/menus/` and the dialogs in `plugins/TulparDuels/dialogs/`.

To restyle a menu, follow the platform guide: [Menus](/platform/menus). Its page also explains the button actions and
the sounds used by the menus.

## Player menus

| File | Opened by | What it does |
|---|---|---|
| `prefs/main.yml` | `/duel` | The main hub. Mode cards (left click: friendly search, right click: ranked search), plus buttons for challenges, spectating, parties, the leaderboard and your profile |
| `match/mode_select.yml` | Challenge | Choose a mode and a kit for an invitation |
| `match/kit_select.yml` | Challenge | Choose a kit for the chosen mode |
| `match/invite_view.yml`, `match/invite_preview.yml` | Invitation | Look at an incoming or outgoing invitation, and its arena |
| `match/claims.yml` | `/duel claims` | Take back items that could not be delivered |
| `queue/queue.yml` | `/duel queue menu` | Ranked and friendly queues for each mode, with the number of players waiting |
| `party/party.yml`, `party/party_invites.yml` | `/duel party menu` | Your party, its members and invitations |
| `party/party_duel.yml`, `party/party_split.yml` | Party | Start a party fight: choose the split (random, balanced or manual) and the mode |
| `spectate/spectate_matches.yml`, `spectate/spectate_players.yml` | Spectate | Pick a live match or a player to watch |
| `stats/stats.yml`, `stats/history.yml`, `stats/leaderboard.yml` | `/duel stats`, `/duel history`, `/duel top` | Your numbers, your match history and the leaderboard |
| `prefs/profile.yml` | `/duel profile` | Your profile |
| `prefs/settings.yml` | `/duel settings` | Per-player settings, such as the invitation toggle |
| `prefs/kit_layout.yml` | `/duel kit layout <kit>` | Rearrange your kit items |
| `bets/bet_trade.yml` | A bet with items | The trade window where both players put in their items and confirm |

Dialogs (`dialogs/`) are the short forms: the challenge set-up (`match/challenge_setup.yml`), the own-inventory
challenge (`match/challenge_own.yml`), the invitation confirmation, the forfeit confirmation, the party invitation,
the queue status, the spectate information, the match detail and the money bet set-up and counter.

## Staff menus

| File | Opened by | What it does |
|---|---|---|
| `admin/admin_main.yml` | `/duel admin menu` | The staff hub |
| `admin/admin_matches.yml` | Staff hub | Live matches, with end and void buttons |
| `admin/admin_arenas.yml` | Staff hub | The arena pool, with check, test, regen, retire and teleport buttons |
| `admin/admin_journal.yml` | Staff hub | The journal rows, with restore, export and quarantine |
| `admin/kit_admin.yml`, `admin/kit_edit.yml`, `admin/kit_contents.yml` | Staff hub | The kit list, kit settings and the item editor |
| `bets/admin_bets.yml` | Staff hub | Ambiguous bets, with refund, pay and done |

## Changing a menu

- Copy the file's id and layout, change the materials, names and lore, then run `/duel admin reload`.
- Names and lore use MiniMessage (`<#hex>` colours). Keep the `{token}`s that the menu fills in, such as `{mode}`.
- The menu id is the file's path: `tulparduels:main` is `prefs/main.yml`, and `tulparduels:queue` is `queue/queue.yml`.
  Other plugins that open a Duels menu use these ids.
- Texts in a menu are translated through `lang/<code>/menus/...` (see [Languages](./languages)).
