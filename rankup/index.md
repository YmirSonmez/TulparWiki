---
title: Tulpar Rankup
description: A rank ladder on a LuckPerms track and VIP packages sold as coupons, all in one menu, with rewards and perks from config files.
---

# Tulpar Rankup

![Tulpar Rankup](/market/rankup/banner.png)

Tulpar Rankup gives your server a rank ladder and VIP packages. Ranks are the groups of one LuckPerms track, in track order.
A player opens `/rankup`, sees every rank with its requirements and rewards, and buys the next one when the requirements are met.
VIP packages use the same model: each one is a LuckPerms group, sold as a coupon that upgrades the player and adds days.
Players open `/vip` to see their own package and every tier's perks and gift.

## Features

- Rank ladder on a LuckPerms track, read in track order
- Requirements: money (Vault), playtime and other PlaceholderAPI numbers, level, and keys
- Rewards per rank from shared reward templates: items, commands, messages, sounds
- Rank menu with owned, next and locked ranks, and a "top of the ladder" state
- In-game rank editor for staff
- VIP tiers as coupons with a duration, an optional gift and a recipient binding
- `/vip` dialog with the player's package, days left, and each tier's perks and gift
- VIP packages can be sold in the platform shop
- Perk lines taken from each group's permissions, inherited permissions included
- Optional rank reset on leaving a SuperiorSkyblock2 island, with a partial refund
- Public API for reading the ladder and running a rankup from another plugin
- English and Turkish included; every text is a file

## Requirements

- Paper 26.3 – 26.4
- Java 25
- TulparBootstrap (hard dependency; included in the download)
- LuckPerms (ranks and VIP packages are LuckPerms groups; without it they are unavailable)
- Optional: Vault + any economy plugin (money requirements), PlaceholderAPI (playtime and balance placeholders), SuperiorSkyblock2 (rank reset on island leave)

Folia is marked as supported in the plugin file. Use Paper 26.3 – 26.4 as the main target.

## Installation

1. Download Tulpar Rankup (TulparBootstrap is included).
2. Install LuckPerms and create a track named `rankup`. Its groups are your ranks, in order.
3. Put every jar from the download into `plugins/` and start the server once.
4. The default ladder is written to `plugins/TulparRankup/modules/rankup/config.yml`. Change it there, or use the in-game editor.
5. Run `/rankup reload` after you edit a file.

## First 5 minutes

1. Type `/rankup`. You see the ladder: each rank's requirements and rewards.
2. The big star button is the next rank. It is the only button that buys a rank.
3. Type `/vip` to see the VIP tiers and their perks.
4. As staff, type `/rankup editor` to change the ladder in game, or `/vip editor` for the packages.

See [commands](./commands), [configuration](./configuration), [menus](./menus) and [VIP packages](./vip-packages).
