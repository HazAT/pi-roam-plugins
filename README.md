# Plugins for Pi Roam

Plugins for [Pi Roam](https://github.com/earendil-works/pi/tree/main/apps/roam), the server that runs Pi's coding agents and
gives them a page in your browser. Each one works by itself.

**This is early.** Everything here is version 0.x and may change. So may Pi Roam, and an update of it can break a plugin.

| Plugin | What it does |
| --- | --- |
| [Claude Code](plugins/claude-code/README.md) | Claude's models in Pi Roam through the `claude` command on your machine, with that command's own login |
| [Reader mode](plugins/reader/README.md) | On a phone, a button that hides everything but the conversation, and one that brings it back |

## Install

You need Pi Roam 1.10 or a later 1.x; tried on 1.10.0 and 1.11.0. Run this on the machine your Pi runs on, while it runs:

```sh
pi-roam plugin install git:github.com/HazAT/pi-roam-plugins
```

It shows what it found and asks before it installs anything. The address brings every plugin in the table; turn off the ones
you don't want on Pi Roam's Plugins page. If your Pi isn't the default one, add `--pi <its name>`.

A plugin runs with the rights of your Pi, so look at its code first. Its README says how to set it up and what it does on your
machine.

From a checkout, for instance to change a plugin:

```sh
git clone https://github.com/HazAT/pi-roam-plugins
cd pi-roam-plugins
npm ci --ignore-scripts
pi-roam plugin install "$PWD"
```

After an edit, `pi-roam apply` loads it. The plugins aren't on npm yet.

## Update and remove

```sh
pi-roam plugin update git:github.com/HazAT/pi-roam-plugins
pi-roam plugin remove git:github.com/HazAT/pi-roam-plugins
```

## Names

The plugins are called `ultimate.<something>`. `ultimate.` only says who publishes them; nothing else is needed to use them.

## Work on them

`npm run verify` runs all checks and tests. It needs Node 26.15.1 or newer, no login and no network. `AGENTS.md` has the rules.

## License

MIT (`LICENSE`). A plugin that contains somebody else's code says so in its own folder: Claude Code's `cli/` is based on
[pi-claude-code](https://github.com/earendil-works/pi-claude-code) by Armin Ronacher and its contributors.
