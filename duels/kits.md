---
title: Kits
description: How duel kits work, the 13 included kits, the slot layout, the kit editor, and how to write a kit file.
order: 3
---

# Kits

A kit is the set of items both players receive when a match starts. Kits are files in
`plugins/TulparDuels/modules/match/kits/`, and the file name is the kit id. A mode lists the kits players may choose
(`kits:` in the mode file), and the first one is the default.

The 13 included kits are: `archer`, `boxing`, `builduhc`, `classic`, `combo`, `iron`, `legacy`, `mace`, `nodebuff`,
`pot`, `spleef`, `strength` and `sumo`.

Every item from a kit is tagged with the match it belongs to. Such an item cannot be dropped or taken out of the arena.

## The kit editor

Writing a kit by hand is possible, but the editor is quicker:

- `/duel admin kit create <id>` creates an empty kit and opens the editor.
- `/duel admin kit edit <kit>` opens an existing kit. The contents are placed in an inventory-shaped menu.
- `/duel admin kit delete <kit> confirm` deletes a kit. A kit that a mode uses cannot be deleted; remove it from the
  mode first.
- `/duel admin kit list` lists the kits.

## Slot layout

| Slots | Where |
|---|---|
| 0 to 8 | Hotbar |
| 9 to 35 | Main inventory |
| 36 | Boots |
| 37 | Leggings |
| 38 | Chestplate |
| 39 | Helmet |
| 40 | Offhand |

A slot outside this range is an error.

## Kit file

```yaml
# plugins/TulparDuels/modules/match/kits/example.yml
display: "<#F8FAFE>Diamond"
icon: DIAMOND_CHESTPLATE
description:
  - "<#C2C8D1>Diamond set, sword and shield."
contents:
  0: { item: { material: DIAMOND_SWORD, enchantments: { sharpness: 2 } } }
  36: { item: { material: DIAMOND_BOOTS, enchantments: { protection: 2 } } }
  40: { item: { material: SHIELD } }
effects: []
```

Each slot holds one of:

- `item:` a template: a material, an amount, a name, lore and enchantments
- `snapshot:` an exact copy of an item (used by the editor)
- `custom: <id>` plus `amount`, for a custom item from another plugin

`effects` is a list of potion effects. Each one has `effect` (for example `speed` or `strength`), `amplifier` (0 to
255) and `seconds` (0 to 3600; `0` lasts until the match ends).

Enchantment and potion names are resolved on the server. A misspelled name shows up the first time the kit is given out,
so run a test duel after you write a kit.

## Notes

- Kits are per mode, not per player. A player picks among the kits their mode allows, and `/duel kit layout <kit>` lets
  them rearrange the items of a kit for their own fights.
- A mode with `loadout: OWN_KEEP`, `OWN_DROP` or `OWN_ASK` fights with the players' own items and does not use kits.
