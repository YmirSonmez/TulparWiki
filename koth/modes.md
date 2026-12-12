---
title: Modes
description: How CAPTURE and SCORE koths are won, with the time limit, contest and reset rules.
order: 4
---

# Modes

Every koth has one mode, set with `mode` in `koths.yml`.

## CAPTURE

The first player who stands alone in the zone starts holding it. The holder must stay alone for `captureSeconds`. The holder wins when that
time is reached.

- Another player entering the zone makes it **contested**. With `contestedPauses: true` (default), the count stops until the zone has one player again.
- With `resetOnLeave: true` (default), the holder leaving or dying resets the count, and the next player in the zone becomes the holder.
- With a time limit (`maxSeconds`), the koth ends when the time runs out. With `timeoutRewards: true`, the holder at that moment wins.
  Otherwise nobody wins and the koth ends without a winner.

## SCORE

Every second a player is alone in the zone gives that player one point. The leader is shown in the boss bar.

- With `captureSeconds` above 0, the first player to reach that many points wins at once.
- With `captureSeconds: 0`, only the time decides: the koth ends at `maxSeconds` and the player with the most points wins. A tie goes to the player who reached the points first.
- A contested zone gives no points to anybody when `contestedPauses` is on.

## Time limit and endings

| Ending | When |
|---|---|
| Captured or won | A winner was decided by the rules above |
| Timed out | The time limit ended the koth |
| Stopped | Staff ran `/koth admin stop`. Prizes are paid. |
| Cancelled | Staff ran `/koth admin cancel`. No prize is paid. |
| Aborted | The arena could not be built, an error happened, or the server stopped. No prize is paid. |

Set `maxSeconds: 0` to let a koth run until somebody wins. Only use this with a `captureSeconds` that someone can reach.
