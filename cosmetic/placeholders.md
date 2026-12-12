---
title: Placeholders
description: Every PlaceholderAPI value and chat token of Tulpar Cosmetic, with example output.
order: 6
---

# Placeholders

The PlaceholderAPI identifier is `tulparcosmetic` (set by `placeholders.namespace`).

## Per slot

Replace `<slot>` with the slot key (`tag`, `prefix`, `chat_color`, `glow`):

| Placeholder | Meaning | Example output |
|---|---|---|
| `%tulparcosmetic_slot_<slot>_selected_id%` | Id of the selected option | `tag_founder` |
| `%tulparcosmetic_slot_<slot>_selected_name%` | Its display name | `Founder` |
| `%tulparcosmetic_slot_<slot>_render%` | The rendered text, or the default when nothing is selected | `[Founder] ` |
| `%tulparcosmetic_slot_<slot>_value%` | Numeric grant value (1 by default) | `1` |
| `%tulparcosmetic_slot_<slot>_priority%` | Option priority; `-1` when nothing is selected | `0` |
| `%tulparcosmetic_slot_<slot>_owned_count%` | Options owned in the slot | `2` |
| `%tulparcosmetic_slot_<slot>_total_count%` | Options in the slot | `5` |

## Global

| Placeholder | Meaning |
|---|---|
| `%tulparcosmetic_active_season%` | Active season id, for example `season-1` |
| `%tulparcosmetic_total_owned%` | Number of owned cosmetics |
| `%tulparcosmetic_registry_id%` | Registry id (empty unless `exposeRegistryMetadata` is on) |

`/cosmetic placeholders <player>` lists every value for a player; `/cosmetic placeholder <player> <key>` resolves one.

## Chat tokens

Chat uses the same values through its layouts (`<prefix>`, `<tag>`, `<suffix>`, `<message>`) and the keyword tokens in
`config.yml`.
