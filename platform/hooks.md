---
title: Hooks
description: The plugins the platform finds and uses when they are installed. None of them is required.
order: 9
---

# Hooks

The platform looks for these plugins at startup and uses the ones it finds. You do not configure anything for them,
and the ones you do not run are simply absent.

| Plugin | What it gives the Tulpar plugins |
|---|---|
| Vault | money for the economy features |
| CoinsEngine, ExcellentEconomy, PlayerPoints | other economy providers |
| WorldGuard | region rules for teleports and arenas |
| GriefPrevention | claim checks |
| FastAsyncWorldEdit | off-thread arena and terrain work |
| packetevents | the packet library the platform's packet features use |
| Nexo | a custom-item plugin the platform can detect and use |
| PlaceholderAPI | `%placeholder%` text in menus, messages and the HUD |
| AuthMe | login state, so rewards and joins wait for a login |

Each hook is loaded before the platform starts, so the Tulpar plugins can use it the moment they start.
