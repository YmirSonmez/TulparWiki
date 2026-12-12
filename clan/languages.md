---
title: Languages
description: Turkish and English ship in the jar. How to change or add a language.
---

# Languages

Tulpar Clan ships with Turkish (source language) and English. Players see the language of their client or the one they
chose with `/language`.

- Player messages: `messages.yml`, with English in `lang/en/messages.yml`.
- Module messages: `modules/<name>/config.yml`, English in `lang/en/modules/<name>/config.yml`.
- Menus: `menus/*.yml`, English in `lang/en/menus/`.

To override one line, put the key and your text in the matching English file. Keep every `{token}` (for example `{clan}`)
and every tag such as `<icon:...>` or `<head:...>`. A line you leave out shows in Turkish.

Admins can edit translations in the browser with `/language admin web`.
