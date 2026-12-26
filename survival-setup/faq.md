---
title: FAQ
description: Common questions about the survival setup - licence, plugins, updates.
---

# FAQ

**A Tulpar plugin says "did not start: no licence key".** Write your key into `plugins/TulparBootstrap/license.yml` and restart.

**"Only N of the survival setup's 23 plugins are installed."** Up to 7 of them may be missing. Put some back and restart.

**Can I replace a plugin I do not like?** Yes. Delete its jar and install your own choice, for up to 7 of the 23 paid plugins.
Then remove its buttons from `TulparBootstrap/menus/`. TulparBootstrap and TulparArena must stay: other plugins need them.

**"Its jar is not the one that came with the survival setup."** Copy the jar and `plugins/TulparBootstrap/license/setup.manifest`
from the same download.

**Players do not get the resource pack.** Open TCP port 8163, or set `publicUrl`: see [resource pack](./customize#resource-pack).

**Can I use the plugins on another server?** The licence covers this setup on one running server. After a move the old place is free again in 14 days, or ask on Discord.

**Can I update the third-party plugins?** Yes, one at a time, on a copy of the server.

**Can I update the Tulpar plugins?** Yes, replace all Tulpar jars and `setup.manifest` with those of a newer setup download. Your settings stay.

**Do I need MySQL?** No. Each plugin uses a local database file. MySQL is for several servers.
