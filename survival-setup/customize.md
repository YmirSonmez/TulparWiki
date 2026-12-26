---
title: Make it yours
description: Change the name, links, event times, language, prices and rewards of the survival setup.
order: 10
---

# Make it yours

All paths are inside `server/plugins/`.

| What | Where |
|---|---|
| Server name, address, Discord, social links | `TulparBootstrap/modules/core/config.yml`, block `brand` |
| Discord link of the chat keyword | `TulparCosmetic/config.yml` |
| Default language (`en` or `tr`) | `defaultLocale` of the platform, see [languages](../essentials/languages) |
| What a new player sees, and when | `TulparBootstrap/modules/flow/config.yml`, see [below](#the-first-hours) |
| Main menu, event calendar, rules | `TulparBootstrap/menus/` |
| Shop prices | `TulparEssentials/modules/shop/categories/` |
| Kits | `TulparEssentials/modules/kits/kits/` |
| Ranks and VIP tiers | `TulparRankup/modules/rankup/config.yml`, `TulparRankup/modules/vip/config.yml` |
| Crates and rewards | `TulparCrates/crates/`, `TulparCrates/keys/`, or `/crate editor` in game |
| Custom items, icons, 3D models | `TulparPack/items/`, `TulparPack/glyphs/`, `TulparPack/models/`, then `/pack reload` |
| Skills, stats, abilities | `TulparSkills/` |
| Quests: beginner guide, daily, weekly, monthly, seasons | `TulparQuests/boards/`, one file per board, then `/quests admin reload` |
| KOTH days and prizes | `TulparKoth/koths.yml` |
| Vote pages and vote rewards | `TulparEssentials/modules/vote/config.yml` |
| Row and chest prices, item types of personal chests | `TulparEssentials/modules/vaults/config.yml`, `categories.yml` in the same folder |
| Personal chests, trading | `TulparEssentials/modules/vaults/config.yml`, `TulparEssentials/modules/trade/config.yml` |
| Daily restart | `TulparEssentials/modules/restart/config.yml` |
| Block and mob limits per chunk | `TulparEssentials/modules/limits/config.yml` |

## The first hours

A new player gets one thing at a time. The stages are in `TulparBootstrap/modules/flow/config.yml`:

| Stage | Ends when |
|---|---|
| `rules` | the player accepts the rules with `/accept` |
| `first_steps` | the first chapter of the beginner guide is done |
| `guide` | the whole guide is done |
| `open` | never, everything is on |

Each stage has its own title, chat line, floating text and reminder. Its `show` block decides how loud quests, skills, tool
mastery, server goals and events are: `FULL`, `BRIEF` or `OFF`. What is off still counts in the background.

After an edit run `/flow reload`. `/flow status <player>` shows a player's stage, `/flow set <player> <stage>` moves them, which
is the quickest way to see a stage yourself.

## Resource pack

TulparPack builds the pack and serves it on TCP port **8163** of your server. Open that port at your host. The settings are in
`TulparPack/modules/pack/config.yml`, block `hosting`; `publicUrl` is the address players use when it differs from the one they
join with.

No free port? Set `hosting.mode` instead:

| Mode | What happens |
|---|---|
| `UPLOAD` | Every changed pack is uploaded to the hosts in `hosting.upload.hosts`: `LOBFILE`, `S3` (R2, B2, MinIO, AWS), `GOOGLE_DRIVE`, `DROPBOX` or your own `HTTP` address. Keys go into `modules/pack/secrets.yml` |
| `EXTERNAL` | You upload `output/pack.zip` yourself and put its link into `externalUrl`; a share link of Google Drive, Dropbox or GitHub works |

### Custom blocks

The setup has no custom blocks. Before you add your own, set `block-updates.disable-noteblock-updates: true` in
`config/paper-global.yml` and restart; TulparPack keeps custom blocks off until then. With it on, vanilla note blocks no longer
react to redstone.

### Where the pack comes from

`/pack host` shows where players get the pack from, `/pack upload` tries again. Never share `secrets.yml`.

## Glowing effects

Teleports, quests, level-ups, KOTH and each crate have an animated effect of their own.

- `/pack effect list` shows them, `/pack effect play <effect>` plays one on you.
- `/pack effect place <effect> [#colour] [size]` puts one where you stand, `/pack effect remove` takes it away.
- Every effect is a file in `TulparPack/effects/`. Change it and run `/pack effect reload`.
- A crate's effects and 3D model are in its file: `model` and `looks` in `TulparCrates/crates/<crate>.yml`. The models are Blockbench
  files in `TulparPack/models/`. The level-up effects are `levelUpEffect` and `bigLevelEffect` in `TulparSkills/config.yml`.
- The guide quest stays on a bar at the top; players hide it in `/preferences`, you with `pinGuide: false` in `TulparQuests/config.yml`.

## Votes

Turn on `receiver` in `TulparEssentials/modules/vote/config.yml`, open its port, and enter the port with the key from
`modules/vote/keys/` on each vote site. `/vote test <player>` sends a test vote.

## Lost items in a personal chest

`/chest history <player> <number>` lists what a chest held before each change of the last 14 days. Click a line, or write
`/chest restore <player> <number> <record>`, to put it back.

## Event times

Every schedule uses UTC. Search the `plugins` folder for `UTC` and write your own zone, for example `Europe/Berlin`. The
event calendar menu shows fixed times: change them in `TulparBootstrap/menus/events.yml` when you move an event.

## File names and ids

File names and ids are English. Other files refer to them, such as the crate `event` or the group `manager`, so rename them only
everywhere at once. Texts players read are in English and Turkish.

## Behind Velocity

Set `online-mode=false` in `server.properties`, then turn on `proxies.velocity` in `config/paper-global.yml` and copy the
secret from your proxy. Never open the server's own port to the internet in this mode.
