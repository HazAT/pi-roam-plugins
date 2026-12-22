// What the server and a session's worker share.
import type { Api, Model, Provider } from "@earendil-works/pi-roam/v1";
import { type DiscoveredClaudeModel, setAnthropicModels } from "./cli/model-catalog.ts";

/** Gives the copied code pi-ai's Anthropic models, for their names, limits and prices. */
export function knowAnthropic(provider: Provider | undefined): void {
	setAnthropicModels((provider?.getModels() ?? []) as Parameters<typeof setAnthropicModels>[0]);
}

/**
 * A model as the server hands it to a worker, with the command's own row of it: the worker, which never asked the command
 * for its models, reads there how to name the model to it.
 */
export const withRow = (model: Model<Api>, discovered: DiscoveredClaudeModel) =>
	({ ...model, compat: { discovered } }) as unknown as Model<Api>;

export const rowOf = (model: Model<Api>) =>
	(model as unknown as { readonly compat: { readonly discovered: DiscoveredClaudeModel } }).compat.discovered;
