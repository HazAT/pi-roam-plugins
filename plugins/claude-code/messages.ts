import { claudePlugin } from "./plugin.ts";

export const messages = claudePlugin.messages({
	en: {
		kindTitle: "Claude Code",
		checking: "Looking for the claude command…",
		ready: (plan: string) => (plan === "" ? "Logged in" : `Logged in · ${plan} plan`),
		missing: "No claude command on the PATH of this machine's login shell",
		loggedOut: "Not logged in: run claude auth login in a terminal on this machine, then Refresh models",
		unknown: "The claude command didn't say whether it is logged in",
		conflict: (variables: string) =>
			`This Pi was started with ${variables}, which makes claude log in or be paid another way. Start it without`,
		noSignIn: "The claude command keeps this login: run claude auth login in a terminal on this machine",
		noModels: "The claude command didn't list its models. Try again later.",
	},
});
