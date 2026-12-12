---
title: Configuration
description: The config files of Tulpar Moderation and their main keys, with the real defaults.
order: 3
---

# Configuration

Every module has its own config file under `plugins/TulparModeration/modules/<module>/config.yml`, and its messages
under `messages.yml` in the same folder. Each module can be turned off with its `enabled` key.

## Chat filters

| Path | Key | Default | Meaning |
|---|---|---|---|
| `modules/flood/config.yml` | `enabled` | `true` | Turns the flood filter on |
| | `replace` | `true` | Replaces repeated characters instead of blocking the message |
| | `pattern` | `(.)\1{4,}` | The regex for repeated characters |
| `modules/caps/config.yml` | `enabled` | `true` | Turns the caps filter on |
| | `replace` | `true` | Lowercases the text instead of blocking the message |
| | `max` | `5` | Maximum allowed caps characters |
| `modules/cooldown/config.yml` | `normalTime` | `1000` | Milliseconds between normal messages |
| | `repeatTime` | `2000` | Milliseconds before the same message may be repeated by one player |
| | `repeatTimeGlobal` | `1000` | Milliseconds before the same message may be repeated by anyone |
| | `spamThreshold` | `5` | Spam attempts before a penalty |
| | `spamPenaltyTime` | `6000` | Penalty cooldown in milliseconds |
| `modules/syntax/config.yml` | `whitelist` | `/strikepractice:`, `/playerkits2:` | Commands exempt from the syntax check |
| `modules/whitelist/config.yml` | `expressions` | (regex list) | Patterns that bypass the blacklist |

## Freeze

| Path | Key | Default | Meaning |
|---|---|---|---|
| `modules/freeze/config.yml` | `enabled` | `true` | Turns the freeze module on |
| | `staffPermission` | `tulparmod.freeze` | Permission for freeze commands |
| | `whitelistedCommands` | `/msg`, `/helpop`, `/discord`, `/r`, `/reply` | Commands a frozen player may still use (wildcards with `*`) |

## Staff and chat

| Path | Key | Default | Meaning |
|---|---|---|---|
| `modules/staff/config.yml` | `crossServerFormat` | `&3[SC] &d[%server%] &b%player%: &f%message%` | Format of a staff chat line from another server; needs the shared Redis connection |
| `modules/chat/config.yml` | `networkSpy` | `true` | Sends this server's chat to the network and shows staff the other servers' chat |
| | `bypassPermission` | `tulparmod.bypass` | Permission to bypass the global chat mute |

The network features use the shared connection in `plugins/TulparBootstrap/network.yml`. Without it, nothing is sent
or heard across servers and the rest of the plugin works as before.
