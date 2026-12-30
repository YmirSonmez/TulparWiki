---
title: Commands
order: 2
---

# Commands

## Player commands

| Command | What it does | Permission |
|---|---|---|
| `/envoy` | During a wave: the crates left and the way to the nearest one in your world. Between waves: the time until the next one | `tulparenvoys.use` |
| `/envoy list` | The same as `/envoy` | `tulparenvoys.use` |

## Admin commands

| Command | What it does | Permission |
|---|---|---|
| `/envoy admin reload` | Reloads the configuration files | `tulparenvoys.admin` |
| `/envoy admin start` | Starts a wave now | `tulparenvoys.admin` |
| `/envoy admin stop` | Ends the running wave; crates are removed | `tulparenvoys.admin` |
| `/envoy admin setlocation` | Saves your position as a fixed drop spot | `tulparenvoys.admin` |
| `/envoy admin locations` | Lists the fixed drop spots by number | `tulparenvoys.admin` |
| `/envoy admin removelocation <number>` | Removes a fixed drop spot by its number | `tulparenvoys.admin` |
| `/envoy admin gui` | Opens the admin menu | `tulparenvoys.admin` |
| `/envoyflare give [player] [amount]` | Gives signal flares | `tulparenvoys.admin` |

## Permissions

| Permission | Default | Covers |
|---|---|---|
| `tulparenvoys.use` | everyone | `/envoy` and `/envoy list` |
| `tulparenvoys.admin` | op | every admin command and `/envoyflare` |
| `tulparenvoys.flare.use` | set by the server | using a signal flare |

A tier can also require its own claim permission before its crate opens. That is set per tier in
`modules/envoy/config.yml` and is empty by default.

## Renaming and disabling commands

Each command has its own entry in `plugins/TulparEnvoys/modules/envoy/commands.yml` (and the flare command in
`plugins/TulparEnvoys/modules/flare/commands.yml`). Each entry has `name`, `enabled` and `aliases`:

```yaml
adminStop:
  name: "stop"
  enabled: true
  aliases: []
```

Set `enabled: false` to remove a command from tab completion and help. Run `/envoy admin reload` after you change the file.
