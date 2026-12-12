---
title: Notifications
description: Staff alerts by channel, the in-game history, the Discord webhooks and the optional archive.
order: 6
---

# Notifications

Alerts go to channels. Staff hear the channels their permission allows, and each channel can also post to a Discord
webhook.

## Staff choices

- `/notify` turns all alerts on or off for you.
- `/notify <channel>` turns one channel on or off.
- `/notify history` opens the last in-game alerts. Click one to send it to your chat.

## Channels

Defined in `plugins/TulparBootstrap/modules/notifications/channels.yml`:

| Channel | In game | Discord |
|---|---|---|
| `staff` | yes (`tulparcore.notify.staff`) | yes |
| `moderation` | yes (`tulparcore.notify.moderation`) | yes, via `staff` |
| `punishment` | yes (`tulparcore.notify.punishment`) | yes, via `staff` |
| `system` | no | yes (instant) |
| `stafflogs` | no | yes (embed batches) |
| `players`, `events`, `commands`, `chat`, `connections`, `deaths`, `worlds` | no | yes (batched) |

Each Discord side is active once its `webhook` is set.

## Discord

1. Create a webhook in the Discord channel you want.
2. Paste its URL into the channel's `webhook` entry in `channels.yml`.
3. `DeliveryMode` decides how messages go out: `INSTANT`, `TEXT_BATCH` or `EMBED_BATCH`. Batches wait a few seconds for more lines.

## Activity logs and archive

`modules/notifications/config.yml` holds:

- `logging`: player activity (commands, chat, connections, deaths, world changes). `ipMode` is `MASKED` by default, so
  addresses are not written in full. Set `FULL` or `HIDDEN` if you need otherwise.
- `archive`: a local copy of everything delivered, in `logs/notification/<yyyy-MM-dd>/<channel>.log`. It is off by
  default. Set `enabled: true` to turn it on. Folders older than `retentionDays` (14 by default) are deleted on startup.
- `history.size`: how many in-game alerts `/notify history` keeps (200 by default).
