---
title: Generated arenas
description: How /arena design builds arenas from a style, a seed and options, and how to save them for matches.
order: 1
---

# Generated arenas

`/arena design` builds an arena from a **style** and a few options. Each generated arena is shown in the arena world,
and you can generate another with the same settings (a new seed), or save the one you like.

## Options

- **Style:** 11 built-in styles: Medieval, Gothic, Nordic, Desert, Japanese, Elven, Dwarven, Nether, Ancient, Winter and Fantasy.
  Styles are files in `plugins/TulparArena/styles/`; add your own by copying one.
- **Size, shape and symmetry:** how large the map is, and how the spawn sides mirror each other.
- **Terrain:** flat, hills, terraces, bowl, plateau, canyon (channel), river, ridge, crater, mesa or dunes.
- **Layout, edge, landmark, nature wonder, condition, density, floors and trees:** what is around the spawns and how built-up the map is.
- **Random:** picks every option at random.

Left click steps an option forward, right click steps it back.

## Generate, new one, save

- **Generate** builds the arena with the current settings and a new seed, then takes you there.
- **New one** generates again with the same settings and another seed.
- **Save** keeps the last generated arena under a name. The saved design stores its settings and seed, not the blocks,
  so the file stays small and the map is rebuilt when it is needed.

## Using a saved design in matches

Saved designs are listed under **Saved arenas**. Left click toggles **use in duels**: this adds the `duel` tag to the
template, which Tulpar Duels asks for when it needs an arena. Shift and right click deletes the design; the pool
instances of it are removed too.
