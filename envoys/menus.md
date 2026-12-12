---
title: Menus
order: 4
---

# Menus

Envoys ships two menus. Both are files, so you can restyle them without touching Java. For the menu format and
how to restyle any menu, see the platform menu guide at `/platform/menus`.

## Admin menu (`menus/envoy_admin.yml`)

Opened with `/envoy admin gui`. It is a single info item that explains where the tiers and prizes are edited
(`modules/envoy/config.yml`), how to reload (`/envoy admin reload`) and how to add a drop spot (`/envoy admin setlocation`).
Its English text lives in `lang/en/menus/envoy_admin.yml`.

## Reveal menu (`menus/envoy_reveal.yml`)

Opened right after a player opens a crate. It shows the prize or prizes the player won, one slot per prize. Each slot
is named after the prize. A prize without a name shows "Reward", and a command reward without a name shows "Custom reward".
Its English text lives in `lang/en/menus/envoy_reveal.yml`.
