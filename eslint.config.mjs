import { config } from "@n8n/node-cli/eslint";

export default [
	...config,
	{
		// n8n's community-package review rejects `usableAsTool` on trigger nodes,
		// which can't run as AI tools. The pinned lint plugin still asks every
		// node for it; drop this override once @n8n/node-cli exempts triggers.
		files: ["nodes/**/*Trigger.node.ts"],
		rules: { "@n8n/community-nodes/node-usable-as-tool": "off" },
	},
];
