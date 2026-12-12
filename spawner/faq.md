---
title: FAQ and troubleshooting
description: Common questions and the messages you may see in the log or in game.
order: 7
---

# FAQ and troubleshooting

## "No database - spawners reset on restart."

The platform has no database configured for this plugin. Spawner blocks live in memory only and are lost on restart.
Configure the database in TulparBootstrap and restart.

## "The animation engine is not running: spawners cannot show their entity."

The animation engine of TulparCore did not start, so glass entities and mobs cannot be shown. Check that TulparBootstrap
is installed and started before TulparSpawner.

## "A block can hold at most N spawners."

`placing` and `maxPerBlock` limit the stack. Raise `maxPerBlock` in `config.yml` or take spawners out of the block.

## "A chunk can hold at most N spawners." / "A chunk can hold at most N spawner blocks."

Chunk limits in `placing` (`maxSpawnersPerChunk`, `maxBlocksPerChunk`).

## "You can only place a spawner inside a claim."

Placing outside a claim is off by default (`placing.allowOutsideClaims`). Place it inside a claim where you may build, or
change the setting.

## "Only the owner can break this block." / "Only the owner can add spawners to this block."

`breaking.ownerOnly` and `placing.ownerOnlyStacking` are on. An admin with the bypass permission is not affected by the
breaking rule.

## "Your hits give no rewards while you are AFK."

TulparEssentials reports you as AFK. Move or do something; the message repeats at most every `afk.messageCooldownSeconds`.

## "This spawner's type is not recognized"

The block or item holds a mob type that the server no longer knows. Remove it from the block or contact an admin.

## "This block holds another type; different types cannot be stacked."

In mob mode only one type works in a block. Switch the block to glass mode in its menu to stack types together.

## Glass mode is locked in the menu

You do not have the `tulparspawner.mode.entity` permission. New blocks you place start in mob mode; blocks that were
already in glass mode keep working.

## The glass cube does not spawn

- No player is within `activationRange` of the block, or its chunk is not loaded.
- The block is in a world listed in `disabledWorlds`.
- `entity.maxActive` alive entities already exist on the server; the spawner waits and tries again.

## I changed config.yml. What now?

Run `/spawner reload`. A file that cannot be read keeps the old settings and the error is shown in the reply.

## Can I give a spawner to a player?

Yes: `/spawner give <player> <type> [amount]`, for example `/spawner give Steve blaze 5`.
