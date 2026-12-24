import { readerPlugin } from "./plugin.ts";

export const messages = readerPlugin.messages({
	en: {
		read: "Reader mode",
		leave: "Leave reader mode",
		hideSteps: "Hide steps",
		showSteps: "Show steps",
		question: "Question for you",
		failed: "Run failed",
		offline: "Offline",
	},
});
