---
title: FAQ
description: Troubleshooting and common setup questions for Tulpar Sky.
---

# FAQ

**The fly module says the database is not available.**
Fly and ads need a database through TulparBootstrap. Check the database settings in TulparBootstrap, then restart.

**Fly never turns on, even though I have time.**
Fly is offered only on a recognized island by default. Check that SuperiorSkyblock2 is installed and that you stand on
your island, or set `requireIsland: false` in `modules/fly/config.yml`. Check that you hold `tulpar.tulparsky.fly.use`.

**The fly log says `requireIsland is true ... no supported Skyblock plugin`.**
SuperiorSkyblock2 is missing or not enabled. Install it, or set `requireIsland` to `false`.

**An ad cannot be bought: "To buy an ad, your island needs a public warp".**
Make a warp on your island and set it to public. Ads advertise public warps only.

**"The island/warp system is unavailable right now".**
SuperiorSkyblock2 is not loaded. Install it, or switch off the ad module.

**`/worth` is empty.**
Block values come from SuperiorSkyblock2's block values config. Check that it has values, then reopen `/worth`.

**Reveal does not play when an island is created.**
Check `enabled` in `modules/reveal/config.yml`. Set `debug: true` to see why, then set it back to `false`.

**The reveal does not show the island I chose.**
The reveal uses the schematic SuperiorSkyblock2 reports for the new island. Check your SuperiorSkyblock2 island templates.

**Lava does not come from obsidian.**
You need `tulpar.tulparsky.lava.use`, an empty bucket in your main hand, and (by default) to be on your own island.

**Can I turn one feature off without removing the plugin?**
Yes. Set the module to `false` in `config.yml` and run `/tulparsky reload`.

**Do my fly balances survive a restart?**
Yes. Balances are stored in the database and online players are saved when the module stops.

**Is it safe on Folia?**
The plugin declares Folia support in `plugin.yml`. If you run Folia, report any issue with the server log.
