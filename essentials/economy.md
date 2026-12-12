---
title: Economy
order: 1
description: Balances, paying players, the richest list, and the Vault provider.
---

# Economy

The Economy module keeps balances, lets players pay each other, and shows the richest players.

## Commands

| Command | What it does |
|---|---|
| `/balance` | Your balance |
| `/balance <player>` | Another player's balance |
| `/pay <player> <amount>` | Send money. Amounts like `1500`, `2.5k` or `3m` work. |
| `/paytoggle` | Turn incoming payments on or off |
| `/baltop` | The richest players |
| `/transactions` | Your recent money movements |
| `/eco give \| take \| set \| reset <player> <amount>` | Admin balance changes (`tulparcore.economy.admin`) |

## Settings

In `modules/economy/config.yml`:

- `starting-balance`: what a new player starts with
- `minimum-pay-amount`: the smallest amount `/pay` accepts
- `currency-symbol` and `currency-format`: how amounts are shown
- `show-zero-baltop`: whether players with zero appear in the list
- `economy-log`: a log file of money movements

## Vault

When Vault is installed, the Economy module registers itself in Vault (the bridge every economy plugin uses), so other plugins can take and give
money through Vault.

## Notes

- Balances are stored as whole numbers in the smallest unit (for example `12.50` is kept as `1250`), so rounding errors
  do not appear.
- A balance change refreshes the other servers when the network is set up. See [network](./network).
