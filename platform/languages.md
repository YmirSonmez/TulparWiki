---
title: Languages
description: Turkish and English are built in. Add any language with one file per config, or translate in the browser.
order: 3
---

# Languages

Turkish and English ship in the jar. Players choose with `/language`, or follow their game client's language.

## Choose a language

- `/language` opens the language menu.
- `/language` with a code, for example `/language en`, sets it directly.
- The automatic choice follows the game client's language.

## Languages the server offers

`plugins/TulparBootstrap/modules/language/config.yml`:

```yaml
languages:
  - code: tr
    name: Türkçe
    material: RED_BANNER
  - code: en
    name: English
    material: BLUE_BANNER
```

A language appears only where it has real texts. Add a language to the list and create its files (below).

## Translation files

Each config's English lives in `lang/en/<config path>.yml` in the jar. To override one line on your server, write the same
path in `plugins/TulparBootstrap/lang/<code>/<config path>.yml`. A text left out shows in Turkish.

Keep every `{token}` and every `<click>`, `<hover>`, `<icon>`, `<lang>` tag. Colours are free.

## Translation panel

`/language admin web open` starts a web page that shows every text side by side. It sends a secret link; do not share it.

- `/language admin web stop` closes it.
- The panel closes itself after 15 minutes without a request, and after 180 minutes in any case
  (`web.idleMinutes`, `web.maxMinutes`).
- The panel listens on port `8165` (`web.port`). Open that port in your firewall to reach it from outside, or set
  `web.bind` to `127.0.0.1` and use an SSH tunnel.

## Updates

When a new version changes a shipped translation, your translated line is not overwritten. `/language admin updates`
lists what changed. `/language admin reload` reads the files again.

## Checking progress

- `/language admin status` shows how much of each language is translated.
- `/language admin missing` lists untranslated texts.
- `/language admin check` lists broken or outdated translations.
