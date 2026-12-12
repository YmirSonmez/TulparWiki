---
title: Languages
description: Turkish and English are included. How to override a line or add a language.
order: 6
---

# Languages

Turkish and English ship in the jar. Players choose their language with `/language`; each player sees the texts in their
own language.

- Player texts: `plugins/TulparMilestones/messages.yml`. Each key is one message; keep every `{token}` and every tag such as `<click>`.
- Menu texts: `plugins/TulparMilestones/menus/`.
- Goal names: the `displayName` fields in `chains/<id>.yml` can be translated per language in the same way.

To override one line, edit it in `messages.yml` and run `/milestone admin reload`. To add a language, add the translated
files for that language. `/language admin web` edits translations in the browser.
