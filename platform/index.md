---
title: Tulpar Platform
description: The free base every Tulpar plugin runs on - languages, menus, staff alerts, shared services and an optional Redis network.
---

# Tulpar Platform

![Tulpar Platform](/market/bootstrap/banner.png)

TulparBootstrap is the free base of the Tulpar plugins. It carries the shared code (TulparCore) for every plugin on
the server and runs the services they share: languages and the translation panel, menus and dialogs, staff alerts with
Discord delivery, teleports, the server's brand, and an optional Redis network between servers.

Every Tulpar plugin needs it, and every product download includes it. Install it once, and any Tulpar plugin you add
works with it.

## Features

- **Languages**: Turkish and English ship in the jar. `/language` lets players choose. The translation panel
  (`/language admin web open`) lets an admin translate every text in the browser.
- **Menus and dialogs** as YAML files, validated with `/tulparmenu validate`.
- **Staff alerts**: channels for staff, moderation, punishments and system messages, with optional Discord webhooks.
- **Shared services**: one party system, one HUD, one `/preferences` menu and busy-player protection for all Tulpar plugins.
- **Brand**: your server's name, website and links in one place; every text follows them.
- **Network** (optional): one Redis connection shared by the plugins on a server, for status across servers.

## Requirements

- Paper 26.3 – 26.4
- Java 25
- Nothing else. Other plugins are found when installed (Vault, WorldGuard, PlaceholderAPI and others). See [hooks](./hooks).

## Installation

See [installation](./installation).

## First five minutes

1. Type `/language`. Pick a language. Your texts change at once.
2. Open `plugins/TulparBootstrap/modules/core/config.yml` and set the `brand` block to your server's name and links.
3. Type `/tulparcore` to see the platform's status and the versions of every plugin that uses it.
4. Type `/notify` to choose which alert channels you hear.
