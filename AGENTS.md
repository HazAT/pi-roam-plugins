# pi-roam-plugins

Plugins for Pi Roam that anyone can install. This is one npm workspace: each folder in `plugins/` is a plugin and an npm
package of its own, so it can be published alone, and the repository's git address installs all of them.

## A plugin

- Its folder holds `plugin.json`, `plugin.ts`, its facets, `package.json`, `README.md`, `CHANGELOG.md`, `LICENSE` and `test/`. How to
  write one: `docs/writing-plugins.md` in Pi Roam. A new folder is found by itself.
- Its name starts with `ultimate.` and never changes: Pi Roam keeps its data by that name.
- `@earendil-works/pi-roam` is a peer and a dev dependency, never in `dependencies`.
- It imports nothing from another plugin here, else it couldn't be published alone.
- `package.json` and `plugin.json` have the same version; `CHANGELOG.md` has a heading for it.
- Code taken from another project keeps its licence and notice, and a README beside it says where it is from and what was
  changed (`plugins/claude-code/cli/README.md`).

## Check

```sh
npm ci --ignore-scripts
npm run verify      # all checks and tests of every plugin: no login, no network
```

A change goes to `main` only once `npm run verify` passes on it merged with the newest `main`. `main` is what people install: the
git address follows it, so whoever updates gets it at once.

For one plugin: `npm test -w plugins/claude-code`. A change of what a person sees or does is also tried in a running Pi. Only
write an install path or a version into a README that you tried.

## What never goes in

Secrets, sign-in links, names of people's machines or networks, paths of a home folder, ids of sessions: neither in files nor in
pictures, tests or commit messages. Publishing to npm, a release and the repository's visibility are the owner's decisions.
