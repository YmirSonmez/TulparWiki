---
title: Commands
description: Every Tulpar Clan command, its permission and how to rename or switch it off.
---

# Commands

Everything is under `/clan` (alias `/team`). Each command tab-completes, and a wrong or missing argument shows that
command's usage.

| Command | What it does | Permission |
|---|---|---|
| `/clan create` | Found a clan | `tulpar.clan.command.create` |
| `/clan invite <player>` | Invite a player | `tulpar.clan.command.invite` |
| `/clan accept` / `/clan decline` | Answer a pending invite | `tulpar.clan.command.accept` / `decline` |
| `/clan leave`, `kick`, `promote`, `demote` | Membership and roles | `tulpar.clan.command.*` |
| `/clan info`, `/clan members` | Clan details and roster | `tulpar.clan.command.info` / `members` |
| `/clan description`, `rename`, `tag` | Clan identity | `tulpar.clan.command.*` |
| `/clan teamfight on/off` | Friendly fire inside the clan | `tulpar.clan.command.teamfight` |
| `/clan recruitment open/close` | Open or close recruitment | `tulpar.clan.command.recruitment` |
| `/clan transfer <player>` | Hand over leadership | `tulpar.clan.command.transfer` |
| `/clan bank balance / deposit / withdraw / history` | Clan bank | `tulpar.clan.bank.*` |
| `/clan home set / tp / list / rename / delete / info` | Clan homes | `tulpar.clan.homes.*` |
| `/clan upgrade list / buy <upgrade>` | Upgrades | `tulpar.clan.upgrades` |
| `/clan ally request / accept / deny / remove / list / pending` | Alliances | `tulpar.clan.relations.ally` |
| `/clan enemy add / remove / list` | Rivalries | `tulpar.clan.relations.enemy` |
| `/clan war ...` | War status, fixtures, bracket, leaderboard, watch, live | `tulpar.clan.war.status` |
| `/clan chat`, `/clan achat`, `/clan color` | Clan chat, ally chat, colours | `tulpar.clan.chat`, `tulpar.clan.color` |
| `/clan logs`, `/clan top`, `/clan stats` | Activity logs and rankings | `tulpar.clan.logs`, `tulpar.clan.rankings.*` |
| `/clan admin ...` | Admin tools (war, import, members, bank) | `tulpar.clan.admin.*` |
| `/clan reload`, `/clan status`, `/clan module` | Admin: reload, status, modules | `tulpar.clan.admin.reload` |

## Permissions

The root `/clan` command has no permission of its own; each subcommand checks its own node. Give a group only the nodes
for the tools it should use. Admin nodes all start with `tulpar.clan.admin.`.

## Renaming and disabling commands

Command names, aliases, permissions and descriptions are in `plugins/TulparClan/config.yml` under `commands:`, grouped
by area (`core`, `bank`, `homes`, `war`, ...). Each command has a `name`, `enabled`, `aliases` and `permission`. For example:

```yaml
commands:
  core:
    create:
      name: create
      enabled: true
      permission: tulpar.clan.command.create
```

Set `enabled: false` to remove a subcommand from tab completion and help. Restart or run `/clan reload` after editing.
