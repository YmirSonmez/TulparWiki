---
title: FAQ and troubleshooting
description: Common questions and the messages you may see in chat or the console.
order: 7
---

# FAQ and troubleshooting

## The module does not start

**The console says TulparDelivery needs its database (database.yml).** The module needs a database for points and
rewards. Configure `database.yml`, then restart.

## A season does not start

**`There is no profile that can run`.** `profiles/` has no valid file, or every file has an error. Check the console.
Files with errors are reported by name.

**`A season is already running`.** End it first with `/delivery admin stop`, or cancel it with `/delivery admin cancel`.

**`There is no profile like that`.** The name given to `start` or `next` is not a file id in `profiles/`. Use the file name without `.yml`.

**The rotation stopped.** `autoStart` is `false`, so the rotation waits for `/delivery admin start`.

## Deliveries

**`Your inventory has no item this season asks for`.** Only items in the profile count. Renamed items and items
with custom lore are skipped while `plainItemsOnly` is `true`.

**An item is not counted.** Check that the material or tag is in the category's `items` list. An item that fits
several categories counts for the first one.

**`There is no such category this season`.** The category id is not in the running profile.

## Durations

**`Invalid duration`.** Use a number with a unit: `30m`, `2h`, `3d`, `1d12h`.

## Points and rewards

**Did the last few minutes of points disappear after a crash?** Online points are saved every
`progressFlushMinutes`. A crash can lose the minutes since the last save. Tier claims are saved at once.

**A tier shows "ready" but I already claimed it.** Claimed tiers are marked as claimed in the menu. A tier can be claimed once.

**An offline player's reward is missing.** Their reward waits in the database for the next login. If AuthMe is
installed, the reward is given after the AuthMe login.

**A reward dropped on the ground.** The inventory was full. Items that do not fit fall at the player's feet.

## Rankings

**The ranking does not match the menu for my points.** The menu shows your own points at once. Rankings are read from
the database once a minute, so they can be up to `progressFlushMinutes` behind.

## Discord and text

**Discord messages are in Turkish.** Discord texts are in `notifications.yml` and are not translated yet. Edit the
file to change them.

**The profile names are in Turkish.** Profile names and tier texts are yours. Edit the profile files.

## Folia

The plugin declares Folia support. Check the start log on your own Folia server before going live.
