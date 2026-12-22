// Claude Code's requests on a session's worker: each goes through a `claude` process of this worker.
import { contribute, defineFacet, type Provider } from "@earendil-works/pi-roam/v1";
import { createProvider, loadProvider } from "@earendil-works/pi-roam/v1/worker";
import { thingHarness } from "@earendil-works/pi-roam/v1/worker/harness";
import { ModelProviderCode } from "@earendil-works/pi-roam/v1/worker/providers";
import { closeClaudeProcesses, keepProcesses } from "./cli/claude-cli.ts";
import { API_ID, modelFromDiscovery, PROVIDER_ID } from "./cli/model-catalog.ts";
import { streamClaudeCode } from "./cli/stream.ts";
import { ClaudeModels } from "./contract.ts";
import { sweepRunFolders } from "./folders.ts";
import { knowAnthropic, rowOf } from "./own.ts";
import { claudePlugin } from "./plugin.ts";

export default defineFacet((host, self) => {
	thingHarness(self, ClaudeModels);
	self.contribute(ModelProviderCode, [{ kind: ClaudeModels.name, load }]);
	// The warm processes end with the plugin: at a reload, and at the worker's end.
	contribute(host, claudePlugin.id("processes"), (part) =>
		part.open(
			async () => keepProcesses(true),
			() => {
				keepProcesses(false);
				return closeClaudeProcesses();
			},
		),
	);
});

/** The request code, loaded at this worker's first request. */
async function load(): Promise<Provider> {
	await sweepRunFolders();
	knowAnthropic(await loadProvider("anthropic"));
	const stream: typeof streamClaudeCode = (model, context, options) => {
		modelFromDiscovery(rowOf(model));
		return streamClaudeCode(model, context, options);
	};
	return createProvider({
		id: PROVIDER_ID,
		name: "Claude Code",
		auth: { apiKey: { name: "Claude Code", resolve: async () => ({ auth: {} }) } },
		models: [],
		api: { [API_ID]: { stream, streamSimple: stream } },
	});
}
