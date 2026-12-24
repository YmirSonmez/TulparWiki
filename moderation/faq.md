---
title: FAQ
description: Common questions and setup mistakes for Tulpar Moderation.
order: 7
---

# FAQ

**The plugin does not load.** Check that TulparBootstrap is in `plugins/` and that the server runs Paper 26.3 – 26.4 on Java 25.

**Does it run on Folia?** No. Paper 26.3 – 26.4 only.

**A staff member sees nothing in `/sc` from another server.** Check that `plugins/TulparBootstrap/network.yml` has
Redis enabled on both servers and that each server has its own `serverName`. Without the shared connection, staff chat
stays local.

**`/chatspy` shows nothing.** The player needs `tulparmod.chat.spy`, and `networkSpy` must be `true` in `modules/chat/config.yml`.

**A vanished player is visible on another server.** Vanish is per server. Use the vanish level on each server.

**A frozen player can still chat.** The frozen player may still use the commands in `whitelistedCommands` in `modules/freeze/config.yml`; `/msg` and `/r` are on that list by default.

**The chat filter replaces text when I want it blocked.** Set `replace: false` in the flood or caps config under `modules/`.

**A command is missing from tab completion.** It is disabled in its `commands.yml` (`enabled: false`), or the permission is missing.

**I changed a menu and nothing happened.** Run the module's reload command or restart the server.

**A translation does not show.** The source line changed, so the translation is skipped until it is updated. See [languages](./languages).

**`/online` does not list other servers.** The shared Redis connection must be on, and the other servers must be online.

**Can I use MySQL?** Yes, through the platform's database config. History tables go to the logs database.

**Does it need TulparBans?** No. Without it, chat filters still work; violations are only handed to TulparBans when it is installed.
