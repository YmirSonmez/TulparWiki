---
title: FAQ and troubleshooting
description: Common questions and error messages of Tulpar Verse.
order: 7
---

# FAQ and troubleshooting

## The world says "is not a managed world"

It has no file in `worlds/`. Use `/verse import <name>` to take it under management, or `/verse create` for a new one.

## "A folder named ... already exists"

`create` will not write over an existing folder. To manage that folder, use `/verse import`. For a new world, pick another name.

## "A world named ... is loaded by another plugin"

Another plugin owns a loaded world with that name. Use `/verse import` to take it under management.

## "The world generator ... was not found"

The file names a generator plugin that is not installed or not enabled. Install it, or clear `generator` in the file.

## A world ignores my setting

- The setting is changed in the file but the world is not loaded: run `/verse load <world>`, or `/verse reload`.
- Terrain, generator and structures only apply when a world is created or regenerated.
- A fixed time, a fixed weather or a difficulty held by the file is set back on purpose.

## Weather or time does not change

The world's file holds it. Check `weather` and `fixedTime` with `/verse info <world>`.

## A file is broken

The console names the file and the line. The world is skipped at startup; after `/verse reload` it keeps running on its last good version. Fix the file and reload.

## Players are stuck or lost after unload or regenerate

They are moved to the hub world first. Check `hubWorld` in `config.yml`; if it is empty or not loaded, the main world is used.

## Folia says "This server runs Folia"

Creating, loading, unloading, deleting and regenerating are refused while the server runs. Listing, teleporting and settings work.

## Can I regenerate the main world?

No. The Nether and the End can be regenerated. The main world cannot be removed or regenerated.

## Can I delete a world without losing its folder?

Yes: `/verse delete <world> keep` stops managing it and leaves the folder.

## Where is the seed of a world?

In its file under `seed`, and in the `/verse info <world>` output.
