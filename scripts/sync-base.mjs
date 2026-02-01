#!/usr/bin/env zx

import "zx/globals";
import fs from "node:fs/promises";
import path from "node:path";

const projectRoot = path.resolve(import.meta.dirname, "..");
const srcRoot = path.join(projectRoot, "base-docs");

const targets = [
	"sites/docusaurus/docs",
	"sites/vitepress/docs",
	"sites/starlight/src/content/docs",
	"sites/docsify/docs",
	"sites/mkdocs/docs",
	"sites/mkdocs-material/docs",
	"sites/zensical/docs",
	"sites/jekyll/docs",
	"sites/eleventy/docs",
	"sites/nextra/src/content",
	"sites/quartz/content",
];

const specialContent = [
	{
		path: "sites/starlight/src/content/docs/basic.md",
		prepend: `---\ntitle: Basic Markdown Formatting\n---\n\n`,
	},
	{
		path: "sites/starlight/src/content/docs/media.md",
		prepend: `---\ntitle: Media\n---\n\n`,
	},
	{
		path: "sites/jekyll/docs/basic.md",
		prepend: `---\ntitle: Basic Markdown Formatting\n---\n\n`,
	},
	{
		path: "sites/jekyll/docs/media.md",
		prepend: `---\ntitle: Media\n---\n\n`,
	},
	{
		path: "sites/eleventy/docs/basic.md",
		prepend: `---\ntitle: Basic Markdown Formatting\nlayout: libdoc_page.liquid\neleventyNavigation:\n  key: Basic Docs\n---\n\n`,
	},
	{
		path: "sites/eleventy/docs/media.md",
		prepend: `---\ntitle: Media\nlayout: libdoc_page.liquid\neleventyNavigation:\n  key: Media\n---\n\n`,
	},
];

const log = {
	info: (msg) => console.log(chalk.blue("ℹ"), msg),
	success: (msg) => console.log(chalk.green("✔"), msg),
	error: (msg) => console.error(chalk.red("✖"), msg),
	step: (msg) => console.log(chalk.dim("  →"), chalk.dim(msg)),
};

async function copyDocs(src, rel) {
	const dest = path.join(projectRoot, rel);
	const start = performance.now();
	await fs.mkdir(dest, { recursive: true });
	await fs.cp(src, dest, { recursive: true, force: true });
	const duration = (performance.now() - start).toFixed(0);
	return { target: rel, duration };
}

async function applySpecialContent() {
	for (const { path: relPath, prepend } of specialContent) {
		const fullPath = path.join(projectRoot, relPath);
		try {
			const original = await fs.readFile(fullPath, "utf-8");
			await fs.writeFile(fullPath, prepend + original, "utf-8");
			log.step(`Applied special content to ${relPath}`);
		} catch {
			log.error(`Failed to apply special content to ${relPath}`);
		}
	}
}

async function main() {
	console.log();
	log.info(`Syncing docs from ${chalk.cyan(path.basename(srcRoot))}`);
	console.log();

	try {
		await fs.access(srcRoot);
	} catch {
		log.error(`Source not found: ${srcRoot}`);
		process.exit(1);
	}

	const results = await Promise.all(targets.map((rel) => copyDocs(srcRoot, rel)));

	for (const { target, duration } of results) {
		log.step(`${target} ${chalk.dim(`(${duration}ms)`)}`);
	}

	console.log();
	log.success(`Copied to ${chalk.bold(results.length)} targets`);
	console.log();

	log.info(`Applying special content adjustments...`);
	console.log();
	await applySpecialContent();
	console.log();
	log.success(`Special content adjustments applied`);
	console.log();
}

await main();
