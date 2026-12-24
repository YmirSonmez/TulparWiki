---
title: FAQ
description: Common questions and the messages you may see in the log.
order: 10
---

# FAQ

**Do I need TulparBootstrap for every Tulpar plugin?**
Yes. Every Tulpar plugin depends on it and will not start without it. It is free and included in every product download.

**Which versions are supported?**
Paper 26.3 – 26.4 with Java 25. Older 1.21.x versions and Folia are not supported.

**The log says an old TulparCorePlugin or TulparNetwork jar is still installed.**
Stop the server, delete that jar and start again. Both jars run the same features, so keeping them causes double work.

**The log says a plugin was built with another TulparCore version.**
Install the same version of every Tulpar jar. The plugin that does not match stops with one error line.

**I changed a menu and nothing changed.**
Run `/tulparmenu reload`. Then run `/tulparmenu validate`; it reports the file and line of any mistake.

**A translated line shows in Turkish.**
The line is missing in that language's file, or its Turkish source changed and the translation was skipped until you
translate it again. Check `/language admin missing`.

**The translation panel does not open from outside.**
Open port `8165` in your firewall, or set `web.bind` to `127.0.0.1` and use an SSH tunnel.

**My alerts do not reach Discord.**
Check that the channel's `webhook` is set in `channels.yml` and that the channel is enabled.

**Do I need Redis?**
No. The network is off by default. Use it only for several servers that should see each other.

**Can I rename or turn off commands?**
Yes. See [renaming and disabling commands](./commands-config).

**Can I translate it into another language?**
Yes. See [languages](./languages).
