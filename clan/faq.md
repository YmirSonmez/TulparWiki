---
title: FAQ
description: Common questions and setup problems for Tulpar Clan.
order: 90
---

# FAQ

**Does it run on Folia?** Yes. It is declared Folia-supported and runs on Paper 26.3 – 26.4.

**Clan wars do not start.** Check that TulparArena is installed and enabled, that `modules/war/config.yml` has `enabled: true`,
and that the clans have enough members to be in the league. New clans join the list on war night.

**The clan menu has no Bank or Homes tab.** That module is switched off in `config.yml`. A disabled module's tab is a grey pane.

**I was kicked from a clan but cannot join another.** A leave cooldown applies after leaving; see `leaveCooldownDays` in `modules/core/config.yml`.

**The clan bank says it is unavailable.** The bank needs an economy: Vault plus any economy plugin. Check that both are installed.

**My clan closed.** Upkeep was not paid within the grace days. Deposit money into the clan bank before the grace period ends.

**Does it lose data on a crash?** Data is written on a timer and again when the server stops. A crash loses only the last few minutes.

**Can I translate it?** Yes. See [languages](./languages).
