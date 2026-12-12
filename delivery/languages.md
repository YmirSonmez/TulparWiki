---
title: Languages
description: Turkish and English texts in TulparDelivery, which files hold them and how to change them.
order: 4
---

# Languages

Turkish and English are included in the jar. Players see the text in their own language, chosen with `/language`
or their game client.

## Where the texts are

| Texts | File |
|---|---|
| Chat messages and announcements | `lang/en/messages.yml` (English), `messages.yml` on the server (Turkish, your source) |
| Season menu, category menu, box, ranking | `lang/en/menus/delivery*.yml` |
| Discord notifications | `notifications.yml` |

## Changing one line

Open the English file and change the value of the key. Keep every `{token}` and every `<click>`, `<hover>` or
`<icon:...>` tag. Colours are free to change.

## Other languages

Add a file per config in another language folder, or use `/language admin web` to edit translations in the browser.

## Not translated

Profile names, descriptions and tier texts are your own content. They are written in the language you choose.
