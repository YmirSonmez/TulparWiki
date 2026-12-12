---
title: FAQ
order: 7
---

# FAQ

**No wave ever starts.**
Check `cooldownSeconds` in `modules/envoy/config.yml`. If `minimumPlayersToggle` is on, the server needs enough players
online. If `ignoreEmptyServer` is on, the countdown does not run while nobody is online. Test with `/envoy admin start`.

**`/envoy admin start` says "No suitable location was found".**
The random ring found no safe ground in `maxSampleAttempts` tries. Widen `minRadius` and `maxRadius`, check
`centerWorld`, or save fixed spots with `/envoy admin setlocation` and set `randomLocations: false`.

**`/envoy admin start` says "No crate types are configured".**
`tiers` in `modules/envoy/config.yml` is empty. Add at least one tier.

**A crate never opens.**
Check the tier's `claimPermissionToggle` and `claimPermission`. Check `gracePeriodToggle`, which blocks opening for
`gracePeriodSeconds` after the wave starts, and `grabCooldownToggle`, which limits how many crates one player takes.

**I edited a prize but nothing changed.**
Run `/envoy admin reload`. The reload applies to the next wave; a wave that is already running keeps its crates.

**A flare does nothing.**
A wave is already running, the flare is on cooldown, or the server has fewer players online than
`minimumPlayersAmount`. The flare's messages say which.

**A crate shows in Turkish for me.**
Your language is set to Turkish. Change it with `/language`. Translations are per file; see [languages](./languages).

**Does it work on Folia?**
Yes. The plugin is marked Folia-supported, and each crate is placed on the thread that owns its location.

**Are the crates real blocks I have to clean up?**
No. They are packet displays. Nothing is placed in the world, so there is nothing to remove after a wave.
