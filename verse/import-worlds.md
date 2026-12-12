---
title: Importing worlds
description: Take an existing world under Tulpar Verse management without touching its folder or players.
order: 2
---

# Importing worlds

`/verse import <name> [environment] [terrain]` takes a world under management. The world's folder and players are
not touched. Its current settings (difficulty, PvP, border, seed) are written to its file.

## Steps

1. Note the world's environment and terrain. Use `normal`, `nether`, or `the_end`, and `normal`, `flat`, `void`,
   `large_biomes`, or `amplified`. The terrain only matters at regeneration.
2. With the world loaded, run `/verse import <name> <environment> <terrain>`.
3. Check the file in `plugins/TulparVerse/worlds/<name>.yml`.
4. If the world was made by a generator plugin, add `generator: 'Plugin:id'` to the file, then run `/verse reload`.
   Without it, regeneration would produce a vanilla world.
5. Set the spawn with `/verse setspawn` if the world's own spawn is not the one you want. Game rules and spawn are not
   copied at import; set them with `/verse gamerule` and `/verse setspawn`.

## Stop managing a world

`/verse delete <world> keep` removes the world from the plugin and keeps its folder as it is.

## Limits

- A world name must follow the naming rules (lower-case letters, digits, `_`, `-`). Rename the folder first if it
  does not.
- Verse does not read other world-manager plugins' files. Import each world with its settings.
- Portals, per-world inventories and per-world permissions are not part of Verse. Those features stay with whatever
  plugin provides them.
