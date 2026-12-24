// The way down to the conversation on screen, marked for `reader.css`. `:has()` could say all of it, but one such rule over
// the conversation makes the browser do three times the style work while an answer is written.
import { useLayoutEffect, useState } from "react";

const WAY = "data-ultimate-reader-way";
const KEPT = "data-ultimate-reader-kept";
const BARE = "data-ultimate-reader-bare";

const ERRORS = '[data-notice="warning"], [data-notice="negative"], [role="alert"]:not(:empty)';
/** What Pi Roam draws on the line above the message box. */
const LINE = "[data-coding-here], [data-subagents-bar]";

/** Whether a conversation shows; while `active` it is marked, also as the page around it changes. */
export function useConversationMarked(active: boolean): boolean {
	const [shown, setShown] = useState(false);
	useLayoutEffect(() => {
		const root = document.getElementById("root");
		if (!active || root === null) return;
		const look = () => setShown(mark(root));
		look();
		const observer = new MutationObserver((records) => {
			if (records.some(({ target }) => !isInConversation(target))) look();
		});
		observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ["hidden"] });
		return () => {
			observer.disconnect();
			for (const name of [WAY, KEPT, BARE]) put(root, name, new Set());
			setShown(false);
		};
	}, [active]);
	return shown;
}

function isInConversation(node: Node): boolean {
	return (node instanceof Element ? node : node.parentElement)?.closest("[data-transcript-scroller]") != null;
}

/** Marks what leads to the conversation on screen, and what beside it says an error; false: there is none. */
function mark(root: HTMLElement): boolean {
	const all = [...root.querySelectorAll("[data-transcript]")].filter((each) => each.closest("[hidden]") === null);
	// Two show side by side on a phone turned on its side: the one that is read stays.
	const conversation = all.find((each) => each.parentElement?.hasAttribute(WAY)) ?? all[0];
	const way = new Set<Element>();
	for (let at = conversation?.parentElement; at != null; at = at === root ? null : at.parentElement) way.add(at);
	const kept = new Set<Element>();
	for (const each of way)
		for (const beside of each.children)
			if (!way.has(beside) && beside !== conversation && (beside.matches(ERRORS) || beside.querySelector(ERRORS)))
				kept.add(beside);
	// A helper's tab has no such line. The chat's own comes a moment after the message box, and room made for the button
	// until then would push the list off its end.
	const tab = conversation?.closest("[data-coding-strip-body]:not([data-coding-strip-body=transcript])");
	const bare = tab?.querySelector(`[data-main-foot]:not(:has(${LINE}))`);
	put(root, WAY, way);
	put(root, KEPT, kept);
	put(root, BARE, new Set(bare == null ? [] : [bare]));
	return conversation !== undefined;
}

/** Gives `elements`, and no others, the attribute `name`. */
function put(root: HTMLElement, name: string, elements: ReadonlySet<Element>): void {
	for (const old of [root, ...root.querySelectorAll(`[${name}]`)]) if (!elements.has(old)) old.removeAttribute(name);
	for (const element of elements) if (!element.hasAttribute(name)) element.setAttribute(name, "");
}
