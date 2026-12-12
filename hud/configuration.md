---
title: Configuration
description: The Tulpar HUD config files and their most important keys, with their default values.
---

# Configuration

All files live in `plugins/TulparHud/`. Run `/hud reload` after a change. Turning a part on or off in `config.yml` needs a restart.

| File | Controls |
|---|---|
| `config.yml` | Which parts run, refresh intervals, boss bar limit, collision |
| `tab.yml` | Tab header, footer, sort rules |
| `scoreboard.yml` | Sidebars |
| `names.yml` | Name format in the tab list and above heads |
| `nameplates.yml` | Multi-line text above heads |
| `bossbars.yml` | Fixed boss bars |
| `custom-placeholders.yml` | Your own animated, scrolling or conditional texts |
| `commands.yml` | Command names, aliases, enabled flags |
| `messages.yml` | Command replies |

## config.yml

| Key | Default | Range | Meaning |
|---|---|---|---|
| `features.tab` | `true` | - | Tab list |
| `features.sidebar` | `true` | - | Sidebar |
| `features.nametags` | `true` | - | Name above the head and its colour (needed by glow and nameplates) |
| `features.nameplates` | `false` | - | Multi-line text above the head; hides the vanilla name |
| `features.glow` | `true` | - | Per-viewer glow |
| `features.bossbar` | `true` | - | Boss bar stack |
| `refresh.defaultTicks` | `20` | 1-1200 | Ticks between reads of a placeholder not listed below (20 ticks = 1 second) |
| `refresh.conditionTicks` | `20` | 1-1200 | Ticks between checks of `when` conditions |
| `refresh.placeholders` | `"%vault_eco_balance%": 40`, `"%player_ping%": 40`, `"{player}": 1200` | - | Per-placeholder read interval |
| `bossbarMaxVisible` | `3` | 1-10 | Boss bars a player sees at once; highest priority first |
| `collision` | `true` | - | Whether players push each other; `false` lets them walk through |
| `async` | `true` | - | Draw sidebar, tab header and footer and boss bars off the server thread |

## nameplates.yml

| Key | Default | Range | Meaning |
|---|---|---|---|
| `offset` | `0.25` | -1 to 3 | Height above the head, in blocks |
| `background` | `#40000000` | `#AARRGGBB` | Background colour behind the text |
| `shadow` | `false` | - | Text shadow |
| `lineWidth` | `200` | 50-1000 | Width in pixels before a line wraps |
| `sneakOpacity` | `96` | 0-255 | Text opacity while sneaking |

Each line has its own `when` rule. A line that comes out empty is skipped, so a player without a clan shows no blank row.

## Example: a sidebar that only staff see

```yaml
sidebars:
  - id: staff
    when: { permission: tulpar.staff }
    title: "{custom:logo}"
    lines:
      - "<#FF635F>Staff view"
  - id: main
    when: []
    title: "{custom:logo}"
    lines:
      - "<#F8FAFE>{player}"
```

The first sidebar whose `when` holds for the player is shown, so the special board goes first.
