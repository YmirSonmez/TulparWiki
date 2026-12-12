---
title: Languages
description: Turkish and English are included. How the texts are chosen and how to override one line.
order: 5
---

# Languages

Turkish and English ship in the jar. Players get the texts in their own language; the server default is set by the
platform. Use `/language` to pick a language, and `/language admin web` to edit translations in the browser.

## Where the texts are

- Messages of each module: `plugins/TulparModeration/modules/<module>/messages.yml`
- English translations: `plugins/TulparModeration/lang/en/modules/<module>/messages.yml` and `lang/en/menus/`
- Menu layouts are shared; only their names and lore are translated.

## Overriding one line

Edit the line in the file you need, for example `modules/vanish/messages.yml`:

```yaml
"vanishEnabled": "&aVanish mode &eENABLED &a(Level: &f%level%&a)"
```

A translated line stays until its source text changes. If the source line changes, the translation is skipped and
shows in the source language until it is translated again.

## Adding another language

Copy the `lang/en` folder to a new language folder with the same structure, translate the values, and keep the
`@src.` lines unchanged so the checks still match.
