// The plugin's contract: one kind, a model provider whose login is the `claude` command's own.
import { arr, editor, obj, oneOf, type Static, str } from "@earendil-works/pi-roam/v1";
import { ModelProvider } from "@earendil-works/pi-roam/v1/providers";
import { claudePlugin } from "./plugin.ts";

/**
 * What the command says of its login, and the plan. `checking`: not asked yet; `unknown`: it gave no answer; `conflict`: the
 * Pi was started with `variables`, which would have the command log in or be paid another way. Never the account, nor what
 * the command printed.
 */
export const CliStatus = obj({
	state: oneOf("checking", "ready", "missing", "loggedOut", "unknown", "conflict"),
	plan: str(),
	variables: arr(str()),
});
export type CliStatus = Static<typeof CliStatus>;

/** Claude Code's models. There is nothing to sign in to, so a person makes one with a name alone. */
export const ClaudeModels = claudePlugin.thing("models", {
	implements: ModelProvider,
	version: 1,
	make: { atLeast: editor, for: "people" },
	state: { cli: CliStatus },
	ticks: {},
	input: obj({}),
});
