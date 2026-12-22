// The provider on its Settings page: one status line, and Pi Roam's own rows for its models.
import { Text } from "@earendil-works/elanor-react";
import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import {
	ErrorLine,
	RowList,
	TerminalIcon,
	type ThingSettingsProps,
	thingPage,
	useAction,
	useMessages,
} from "@earendil-works/pi-roam/v1/web";
import { ModelsRefreshedRow, ModelsRow } from "@earendil-works/pi-roam/v1/web/providers";
import { ClaudeModels } from "./contract.ts";
import { messages } from "./messages.ts";

const READ = ["info", "models", "modelsRefreshedAt"] as const;

export default defineFacet((_host, self) => {
	thingPage(self, ClaudeModels, {
		title: messages.message("kindTitle"),
		icon: TerminalIcon,
		views: [],
		configuration: true,
		status: { component: Status, read: ["cli"] },
		settings: { component: Settings, read: READ },
	});
	self.contribute(Translations, messages.translations);
});

function Status({ held }: ThingSettingsProps<typeof ClaudeModels, readonly ["cli"]>) {
	const { t } = useMessages(messages);
	const { state, plan, variables } = held.data.cli;
	const said =
		state === "ready" ? t("ready", plan) : state === "conflict" ? t("conflict", variables.join(", ")) : t(state);
	return <Text data-claude-status={state}>{said}</Text>;
}

function Settings({ held, readOnly }: ThingSettingsProps<typeof ClaudeModels, typeof READ>) {
	const { info, models, modelsRefreshedAt } = held.data;
	const refresh = readOnly ? undefined : held.can.manage?.refreshModels;
	const action = useAction(held.can.manage);
	return (
		<>
			<RowList>
				<ModelsRow models={models.rows} providerName={info.providerName} />
				<ModelsRefreshedRow
					refreshedAt={modelsRefreshedAt}
					refresh={refresh && { run: () => void action.run((ctx) => refresh({}, ctx)), pending: action.pending }}
				/>
			</RowList>
			<ErrorLine text={action.error} />
		</>
	);
}
