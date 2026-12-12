---
title: Languages
description: Turkish and English are included. Where Tulpar Bans keeps its texts and how to change or add a language.
order: 4
---

# Languages

Turkish and English ship in the jar. Each player sees the messages in the language they chose, and staff see the same
punishment in their own language.

## Where the texts are

| Texts | File |
|---|---|
| Punishment messages, kick and ban screens, command help | `modules/punishment/messages.yml` |
| Trial messages and votes | `modules/trial/messages.yml` |
| Audit messages | `modules/audit/messages.yml` |
| Join alert for linked accounts | `modules/identity/join-alert.yml` |
| Public announcements | `modules/announcement/announcements.yml` |
| Staff and Discord notifications | `notifications.yml` |
| Menus | `menus/` (English copies under `lang/en/menus/`) |

## Changing one line

Copy the line you want to change into the language file for that language, then edit the text. Keep the placeholders
(`%target%`, `%duration%`, `%reason%`) exactly as they are. Run `/tulparbans reload` afterwards.

## Other languages and the web editor

Any other language needs one file per config, the same way as Turkish and English. `/language admin web` opens a browser
editor for the translations, if you prefer that to editing files.
