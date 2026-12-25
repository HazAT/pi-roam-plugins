# Plugins for Pi Roam

Plugins for [Pi Roam](https://github.com/earendil-works/pi/tree/main/apps/roam), the server that runs Pi's coding agents and
gives them a page in your browser. Each one works by itself.

> **These plugins have moved.** Claude Code and reader mode are now developed in
> [Ultimate's repository](https://github.com/HazAT/ultimate/tree/roam), and new versions come only there. New here?
> [Install](#install) them from there. Installed from this repository? [Switch](#switch-to-the-new-place) in two commands.

**This is early.** Everything here is version 0.x and may change. So may Pi Roam, and an update of it can break a plugin.

| Plugin | What it does |
| --- | --- |
| [Claude Code](plugins/claude-code/README.md) | Claude's models in Pi Roam through the `claude` command on your machine, with that command's own login |
| [Reader mode](plugins/reader/README.md) | On a phone, a button that hides everything but the conversation, and one that brings it back |

## Install

You need Pi Roam 1.10 or a later 1.x, and `npm` in the `PATH` it was started with; tried on 1.11.0. Run this on the machine
your Pi runs on, while it runs:

```sh
pi-roam plugin install git:github.com/HazAT/ultimate@roam
```

It shows what it found and asks before it installs anything. The address brings nine plugins, Claude Code and reader mode among
them; turn off the ones you don't want on Pi Roam's Plugins page. If your Pi isn't the default one, add `--pi <its name>`.

A plugin runs with the rights of your Pi, so look at its code first. Its README says how to set it up and what it does on your
machine.

## Switch to the new place

If you installed from this repository, remove its address first, then install the new one:

```sh
pi-roam plugin remove git:github.com/HazAT/pi-roam-plugins
pi-roam plugin install git:github.com/HazAT/ultimate@roam
```

The order matters: while this repository's address is installed, Pi Roam refuses the new one, because the plugins have the same
names. Between the two commands Claude Code is gone. After the second it is back, with the provider you had made. The new address
brings seven more plugins; turn off the ones you don't want on the Plugins page.

If you installed from a checkout, give `remove` the checkout's folder instead of the address.

## If you stay with this repository

The copies here stay, but get no new versions. To update to the last one here, or to remove them:

```sh
pi-roam plugin update git:github.com/HazAT/pi-roam-plugins
pi-roam plugin remove git:github.com/HazAT/pi-roam-plugins
```

## Names

The plugins are called `ultimate.<something>`. `ultimate.` only says who publishes them; nothing else is needed to use them.

## Work on them

Changes to the plugins belong in the new place. For the copies here, `npm run verify` runs all checks and tests. It needs
Node 26.15.1 or newer, no login and no network. `AGENTS.md` has the rules.

## License

MIT (`LICENSE`). A plugin that contains somebody else's code says so in its own folder: Claude Code's `cli/` is based on
[pi-claude-code](https://github.com/earendil-works/pi-claude-code) by Armin Ronacher and its contributors.
