import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
	srcDir: "docs",

	title: "Docs Playground",
	description: "VitePress version of the Docs Playground sites",
	themeConfig: {
		// https://vitepress.dev/reference/default-theme-config
		nav: [
			{ text: "Home", link: "/" },
			{ text: "Examples", link: "/markdown-examples" },
		],

		sidebar: [
			{
				text: "Examples",
				items: [
					{ text: "Markdown", link: "/basic" },
					{ text: "Media", link: "/media" },
					{ text: "Runtime API Examples", link: "/api-examples" },
					{ text: "Review", link: "/review" },
					{ text: "VitePress Features", link: "/special-features" },
				],
			},
		],

		socialLinks: [{ icon: "github", link: "https://github.com/vuejs/vitepress" }],
	},
});
