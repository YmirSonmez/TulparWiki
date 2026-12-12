---
title: Languages
order: 5
---

# Languages

Turkish and English are included in the jar. Each player sees messages, menus and hologram text in the language they
picked, and the console reads the server language.

## Which files hold the texts

| Texts | English file | Turkish source |
|---|---|---|
| Wave messages, command feedback, duration units | `lang/en/modules/envoy/messages.yml` | `modules/envoy/messages.yml` |
| Envoy config texts (hologram lines) | `lang/en/modules/envoy/config.yml` | `modules/envoy/config.yml` |
| Flare item name and lore, flare messages | `lang/en/modules/flare/config.yml` | `modules/flare/config.yml` |
| Admin menu | `lang/en/menus/envoy_admin.yml` | `menus/envoy_admin.yml` |
| Reveal menu | `lang/en/menus/envoy_reveal.yml` | `menus/envoy_reveal.yml` |

## Override one line

Open the English file, change the value on the line you want, keep every `{token}` and tag such as `<#38B6FF>`, then run
`/envoy admin reload`.

## Choosing a language

Players choose their language with `/language`. Admins can edit translations in the browser with `/language admin web`.
To add a language, add one file per config under `lang/<language>/` with the same paths as the English files.
