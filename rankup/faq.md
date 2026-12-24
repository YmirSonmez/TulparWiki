---
title: FAQ
description: Common questions and setup mistakes for Tulpar Rankup.
order: 8
---

# FAQ

## The rank ladder does not work

Ranks are LuckPerms groups. Check that LuckPerms is installed, that the track named in `luckpermsTrack` exists, and that
every group on it has a `rankLadder` entry. Then run `/rankup reload`. For VIP, a missing LuckPerms shows the message
"The VIP system is unavailable right now".

## The ladder shows no ranks

The rank list follows the track. A group on the track with no `rankLadder` entry is skipped; a `rankLadder` entry with no
group on the track is not shown. Make the two lists match.

## A rankup says I do not have enough money or playtime

The requirements are checked in full before anything is taken. The message names the one that is short. Money needs Vault
and a working economy; playtime needs PlaceholderAPI and the statistic placeholder in `requirementTemplates.playtime`.

## Items or money were taken but the rankup failed

Rankup gives back what it took when a later step fails, and tells the player. If it does not, check the server log for the
rankup error and keep the lines the message gives.

## A VIP coupon says "a higher tier" or "wrong owner"

A coupon only upgrades. A player who already holds a higher tier is told, and the coupon is not used. With
`bindToRecipient: true`, only the player it was given to can use it.

## I gave a coupon but the player cannot use it in this world

`modules/vip/config.yml` `worldRestrictionMode` and `worlds` decide where coupons work. The default blocks the world
`zelduels_arenas`. Change the list there.

## A bought package was not given

With `shopGivesCoupon: true` (the default), the buyer receives a coupon. Right-click it to use it. Check the server log if
the coupon never arrives.

## Can I rename or turn off commands?

Yes. `commands.yml` in `modules/rankup/` and `modules/vip/` sets the name, aliases, permission and on/off for each command.
Run `/rankup reload` after the change.

## Does it run on Folia?

The plugin is marked Folia-supported and runs on Paper 26.3 – 26.4. Test your own setup before you rely on it.
