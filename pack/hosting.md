---
title: Sending the pack to players
description: "Sending the pack to players of Tulpar Pack."
order: 60
---

# Sending the pack to players

`hosting.mode` in `modules/pack/config.yml`:

| Mode | When |
|---|---|
| `BUILT_IN` (default) | The plugin serves the pack itself. `port` (8163) must be open |
| `UPLOAD` | You cannot open a port. Each new pack goes to the first place in `upload.hosts` that works |
| `EXTERNAL` | You look after the link. Share links of Google Drive, Dropbox and GitHub work as they are |
| `FILE` | Only `output/pack.zip` is written |

An uploaded file is downloaded and checked before players get it. With `fallbackToBuiltIn: true` the plugin serves the pack
itself when an upload fails; the port must be open for that.

The game refuses packs above 250 MB; the build warns you.

## Custom blocks

Set `block-updates.disable-noteblock-updates: true` in `config/paper-global.yml`. Without it custom blocks stay off.
