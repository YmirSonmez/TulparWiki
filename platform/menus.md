---
title: Menus
description: The menus the platform ships and how to restyle them in YAML.
order: 4
---

# Menus

The platform ships three menus and one dialog. All of them are YAML files you can restyle. Menus and dialogs follow the
same format as every Tulpar plugin's menus; for the full layout reference see the platform menu guide at `/platform/menus`.

## Shipped menus

| Menu | File | What it does |
|---|---|---|
| Language | `plugins/TulparBootstrap/menus/language/language.yml` | Opened by `/language`. One button per language in `modules/language/config.yml`, plus Automatic. |
| Alert history | `plugins/TulparBootstrap/menus/notifications/notifications.yml` | Opened by `/notify history`. Filter by channel, click an alert to send it to chat. |
| Confirm (dialog) | `plugins/TulparBootstrap/menus/core/confirm.yml` | The yes / no question other menus open when an action needs confirming. |

## Restyling

1. Open the file and change a `material`, a `name` or a `lore`.
2. Keep the `layout` and the `items` keys that the code expects: `L` is the language list, `c` and `h` are the channel and
   history lists. Removing a list breaks its menu.
3. Run `/tulparmenu reload`.
4. Run `/tulparmenu validate` to check the file. A broken file is reported with its file and line.

## English texts

The English menu texts live in `lang/en/menus/<menu>.yml` in the jar. Override them the same way as other texts, in
`plugins/TulparBootstrap/lang/<code>/menus/<menu>.yml`.
