---
title: FAQ
description: Common setup questions and the messages you may see.
order: 7
---

# FAQ

**The Game Hub does not open.**
Check that the `Hub` module is on in `config.yml` under `modules`. Then check that the player has `tulpargames.use`.

**`/jackpot` says "You couldn't join the pot. Check your balance and the amount."**
The amount is outside `minContribution` and `maxContribution`, or the player's balance is too low. Check the limits in
`modules/jackpot/config.yml`.

**"The economy system is unavailable right now."**
No economy is connected. Connect an economy (any economy plugin through Vault, or CoinsEngine) and restart, or set `defaultCurrency` to a currency that exists.

**"Slow down, wait a few seconds."**
The jackpot join cooldown (`joinCooldownSeconds`, default 3) is still running.

**A chat game answer is ignored.**
Answers faster than `chatGameMinReactionMs` (default 400 ms) after the question are not accepted.

**"Another module has an active round, and only one can run at a time."**
Only one chat, math or objective round runs at once. Stop the running round with `/tg admin stop <module>`.

**No scheduled jackpot draw happens.**
The draw needs `minParticipants` distinct players in the pot (default 2). Without that many, the pot carries on to the
next cycle.

**A player does not want the announcements.**
`/preferences` (TulparEssentials) has two switches for it: chat games, and games of chance (jackpot, coinflip, dice).
A player who switches them off still gets the result of a game they joined. The texts of the switches are in
`shared-messages.yml`.

**The stats are empty.**
Stats are saved when a game is played. Check the database connection from TulparBootstrap.

**Can I give players a reward besides money?**
Yes. Chat games take `rewardCommands` per game in `modules/chat/config.yml`; `{player}` is replaced with the winner.

**Does it work with Folia?**
Yes. The plugin is marked Folia-supported.
