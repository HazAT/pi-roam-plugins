// Reader mode: the button that starts it on a phone, and what stays beside the conversation while it is on. What hides is
// CSS over an attribute on the document (`reader.css`): nothing of the page is unmounted, so a draft, a tab and the
// transcript are the same afterwards. It is a sheet to the page's history, so Back leaves it, and so does going elsewhere.
import { Button, IconButton } from "@earendil-works/elanor-react";
import { bool, type SessionId } from "@earendil-works/pi-roam/v1";
import { SessionWorkspace } from "@earendil-works/pi-roam/v1/sessions";
import {
	CloseIcon,
	MenuBookIcon,
	useMessages,
	useNarrowViewport,
	usePageSlot,
	usePageView,
	useSheet,
} from "@earendil-works/pi-roam/v1/web";
import { useLayoutEffect } from "react";
import { useConversationMarked } from "./marks.ts";
import { messages } from "./messages.ts";
import { holdPlace, keepPlace, showEntry } from "./place.ts";
import { readerPlugin } from "./plugin.ts";
import "./reader.css";
import { useWaiting } from "./waiting.ts";

const ATTRIBUTE = "data-ultimate-reader";
const SHEET = "reading";

/** Whether the agent's steps are hidden too, on this device. */
const StepsHidden = readerPlugin.pageSlot("steps-hidden", {
	initial: false,
	stored: { version: 1, schema: bool() },
});

/** The page's hold: the controls of the session the page shows. */
export function Reader() {
	const page = usePageView();
	const at = page.kind === "app" || page.kind === "target" ? page.path.at(-1) : undefined;
	if (at?.kind !== SessionWorkspace.name) return null;
	return <Controls key={at.workspace} session={at.workspace as SessionId} />;
}

function Controls({ session }: { readonly session: SessionId }) {
	const { t } = useMessages(messages);
	const narrow = useNarrowViewport();
	const sheet = useSheet();
	const reading = sheet.isOpen(SHEET);
	const [stepsHidden, setStepsHidden] = usePageSlot(StepsHidden);
	const shown = useConversationMarked(narrow || reading);
	const mode = reading ? (stepsHidden ? "text" : "all") : narrow ? "shell" : undefined;
	// Before the mode changes: what it takes note of is what the reader sees.
	useLayoutEffect(() => (reading ? holdPlace : undefined), [reading]);
	useLayoutEffect(() => {
		const root = document.documentElement;
		const change = () => (mode === undefined ? root.removeAttribute(ATTRIBUTE) : root.setAttribute(ATTRIBUTE, mode));
		if (reading || root.matches(`[${ATTRIBUTE}]:not([${ATTRIBUTE}="shell"])`)) keepPlace(change);
		else change();
	}, [mode, reading]);
	useLayoutEffect(() => () => document.documentElement.removeAttribute(ATTRIBUTE), []);
	// A phone turned on its side while reading may count as wide: the way back stays.
	if (!reading && !(narrow && shown)) return null;
	return (
		<div data-ultimate-reader-controls={reading ? "reading" : "shell"}>
			{reading ? (
				<>
					<Waiting session={session} />
					<Button hierarchy="tertiary" onClick={() => setStepsHidden(!stepsHidden)}>
						{t(stepsHidden ? "showSteps" : "hideSteps")}
					</Button>
				</>
			) : null}
			{/* One button for both ways, so the focus stays on it. */}
			<IconButton
				aria-label={t(reading ? "leave" : "read")}
				density="default"
				hierarchy="secondary"
				onClick={() => (reading ? sheet.close() : sheet.open(SHEET))}
			>
				{reading ? <CloseIcon /> : <MenuBookIcon />}
			</IconButton>
		</div>
	);
}

/** What the hidden shell would have said: a press goes to it in the conversation. */
function Waiting({ session }: { readonly session: SessionId }) {
	const { t } = useMessages(messages);
	const waiting = useWaiting(session);
	return (
		<output>
			{waiting === undefined ? null : waiting.kind === "offline" ? (
				<span data-ultimate-reader-offline="">{t("offline")}</span>
			) : (
				<Button
					data-ultimate-reader-waiting={waiting.kind}
					hierarchy="secondary"
					onClick={() => showEntry(waiting.kind === "question" ? waiting.entry : undefined)}
				>
					{t(waiting.kind)}
				</Button>
			)}
		</output>
	);
}
