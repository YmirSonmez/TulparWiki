---
title: Placeholders
description: Every PlaceholderAPI placeholder of Tulpar Lobby, with its meaning and an example output.
order: 6
---

# Placeholders

Tulpar Lobby registers these PlaceholderAPI placeholders. Holograms and PlaceholderAPI text use them directly; the
menus and TulparHud use the matching `{tulparlobby:...}` tokens.

| PlaceholderAPI | Token | Meaning | Example output |
|---|---|---|---|
| `%tulparlobby_online_total%` | `{tulparlobby:online_total}` | Players on the network (vanished players not counted). Only this lobby without Redis | `128` |
| `%tulparlobby_online_<id>%` | `{tulparlobby:online_<id>}` | Players on one server | `41` |
| `%tulparlobby_max_<id>%` | `{tulparlobby:max_<id>}` | Player limit of one server | `200` |
| `%tulparlobby_state_<id>%` | `{tulparlobby:state_<id>}` | State of one server, in the viewer's language | `Open` |
| `%tulparlobby_group_<group>%` | `{tulparlobby:group_<group>}` | Players on the servers of one group | `58` |

The `<id>` is the server's id in `list.yml`. A server id that is not listed shows `0`.
