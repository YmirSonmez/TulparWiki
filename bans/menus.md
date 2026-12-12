---
title: Menus
description: The menus Tulpar Bans ships, what each one does, and how to restyle them.
order: 3
---

# Menus

Tulpar Bans ships its menus as YAML files under `plugins/TulparBans/menus/`. Players and staff never need to type a
command to browse punishments; the commands open the same screens.

| Menu | Folder | What it does |
|---|---|---|
| Dashboard (`dashboard`) | `gui/` | The `/tulparbans` hub: active bans and mutes, every active punishment, player search, the top staff member of the last 7 days and the network sync state |
| Active punishments (`punish_active`) | `punishment/` | Every punishment in effect, filtered by kind |
| Punishment details (`punish_details`) | `punishment/` | One punishment with its reason, issuer and time left, with a revoke button |
| Punishment history (`punish_history`) | `punishment/` | A player's full history |
| Punishment wizard (`punish_wizard`) | `punishment/` | Step-by-step punishment for a player: type, duration, reason |
| Confirm (`punish_confirm`) | `punishment/` | Final check before a punishment is issued |
| Profile (`profile`) | `identity/` | A player's profile, with IP and linked accounts when the staff member has the view permissions |
| Linked accounts (`linked_accounts`) | `identity/` | Accounts sharing an IP with the target |
| Search (`search`) | `gui/` | Results of a player name search |
| Staff history (`staff_history`) | `audit/` | A staff member's issue and revoke actions |
| Trials (`trials`) | `trial/` | Open trials with their vote counts |

## Restyling

Each menu uses the platform's menu format: a `layout` of characters, an `items` section, and `actions` per item. Change a
material, a name or a lore line and run `/tulparbans reload`. The platform menu guide, including the placeholders each
menu accepts, is at `/platform/menus`.

Menu texts in English are in `lang/en/menus/`. To change one line, copy it into your own language file rather than
editing the jar.
