---
title: FAQ and troubleshooting
description: Common questions and setup mistakes for Tulpar Essentials.
---

# FAQ and troubleshooting

**The plugin does not start.** Check that TulparBootstrap is installed and started first. Essentials depends on it.

**A command says it has no permission.** Each command has its own node (see [commands](./commands)). Check your permission
plugin for that exact node.

**A module does not work after I changed a file.** Reload it: `/essentials reload <module>`. Check the console for a
line naming the file and the bad key.

**`/essentials list` shows a module as disabled.** Use `/essentials enable <module>`. The switch is saved to
`config.yml`.

**A kit box says the database is needed.** Kit boxes are stored in the database. Configure the database in
TulparBootstrap.

**Balances are not shared between two servers.** Both servers must use the same MySQL database, and the Redis setting
must be on for the cache refresh. See [network](./network).

**RTP keeps failing.** Check the world's `enabled` flag, its radius, and the `avoidClaims` and `avoidRegions` options.
A world with no safe spot in range gives a message, not an error.

**A menu shows Turkish text in English.** The English file is missing that key. Add it under `lang/en/menus/`. See
[languages](./languages).

**A discount did not appear.** Check `/shopadmin discount list`. A discount on a category or item is only the highest
one that applies to a price; several discounts do not add up.

**My home is missing on another server.** Homes are per server by design. See [network](./network).

**Giveaway entries are lost after a restart.** Running giveaways and click entries are kept in the database. Without a
database the console warns and they are not kept.

**Can I write my own commands?** Use the custom commands module with your own messages and actions, configured in its
folder.
