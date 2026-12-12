---
title: Licence key
order: 2
---

# Licence key

Paid Tulpar plugins bought on BuiltByBit need a licence key. Free ones (the platform, Arena, Verse) do not.

## Getting your key

Join our [Discord](https://discord.gg/rxWA7MdnbV), open a ticket and send your BuiltByBit username and the plugins you
bought. You get one key that covers all of them, for every server of your network:

```
TULP-XXXXX-XXXXX-XXXXX-XXXXX
```

Bought another plugin later? Keep the same key: we add the new plugin to it.

## Entering it

Put the key in `plugins/TulparBootstrap/license.yml`:

```yaml
key: "TULP-XXXXX-XXXXX-XXXXX-XXXXX"
```

That is all. The platform reads the file again every 6 hours, so no restart is needed; restart if you want it checked
at once. Copy the same file to every server of your network.

## What it does

- Once at start and every 6 hours the platform asks our licence server whether the key is valid and which plugins it
  covers. It sends the key, a random id of the server, the installed paid plugins and their versions; nothing about
  players.
- The answer is signed and kept for 7 days in `plugins/TulparBootstrap/license/`. If our server or your internet is down,
  everything keeps working on that.
- Without a valid licence **nothing is switched off**: the console and staff with the `system` alert channel get a
  warning every 6 hours.

| Warning | What to do |
|---|---|
| No licence key | Put your key in `license.yml` |
| The licence key is not valid | Check the key for typos; ask us if it still fails |
| The licence was revoked | Contact us on Discord |
| The licence server cannot be reached | Usually your server blocks outgoing connections; allow HTTPS to `*.workers.dev` |
| Not covered by your licence | That plugin is not on your key; send us the purchase and we add it |

The warning texts and where they go are in `plugins/TulparBootstrap/modules/license/notifications.yml`.

## SpigotMC

Copies bought on SpigotMC have no licence check and need no key.
