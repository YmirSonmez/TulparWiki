---
title: Languages
description: Turkish and English ship in the jar. How to change any text of Tulpar Verse.
order: 5
---

# Languages

Tulpar Verse includes Turkish and English. Players see the language they chose with `/language`.

## Where the texts are

| File | Texts |
|---|---|
| `plugins/TulparVerse/messages.yml` | Every chat message, and the reason text of each refused action |
| `plugins/TulparVerse/commands.yml` | Command descriptions and the usage lines |
| `plugins/TulparVerse/menus/` and `dialogs/` | Menu and form texts |
| `plugins/TulparVerse/lang/en/` | The English copy of all of the above |

## Overriding one line

Open the file for the language you want and change the text after the key. Keep every `{token}` such as `{world}` or
`{seed}`, and keep the tags such as `<click:...>`. Run `/verse reload`.

## Admin translation

`/language admin web` opens the translation editor in the browser for the whole platform.

## Adding a language

Each config has a file per language under `lang/<language>/`. Copy the English file, translate it, and it is used when
players choose that language.
