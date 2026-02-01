# Docs Playground

This is a site to help me compare the differences between various documentation generators.

## Setup

1. Clone this repository.
2. Run `pnpm install` to install dependencies.
3. To develop a specific site run:

- `pnpm run dev:<site>` (e.g. `pnpm run dev:docusaurus`)

### Special Setup

#### MKDocs

1. Make sure you have Python installed.
2. `pip install mkdocs`
3. In the mkdocs site folder, run `mkdocs serve` to start the development server.

## Generators Tested

Requirements:

- Self-hostable
- Free for private repositories and teams
- Active development and community
- Uses Markdown as the primary content format
- Simple to set up and use (a few commands or a single install executable)

### JS Based

- [Docusaurus](https://docusaurus.io/)
- [Starlight](https://starlight.astro.build/)
- [VitePress](https://vitepress.vuejs.org/)
- [Docsify](https://docsify.js.org/)
- [Nextra](https://nextra.site/)
- [Eleventy](https://www.11ty.dev/) / [Libdoc theme](https://eleventy-libdoc.netlify.app/)
- [Quartz](https://quartz.jzhao.xyz/)

### Python Based

- [MkDocs](https://www.mkdocs.org/)
  - [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/)
- [Zensical](https://zensical.org/)

### Ruby Based

- [Jekyll](https://jekyllrb.com/) / [Just the Docs theme](https://just-the-docs.com/)

### Custom

### Disallowed

- [GitBook](https://www.gitbook.com/)
  - Not self-hostable.
- [Read the Docs](https://readthedocs.org/)
  - Not self-hostable and not free for private repos.
- [Sphinx](https://www.sphinx-doc.org/)
  - Doesn't use Markdown as primary content format.
    - reStructuredText is close but not widely used enough. (I have been writing docs in Markdown for years now and this is the first time I've ever heard of RST.)
- [Hugo](https://gohugo.io/)
  - Annoying setup and configuration compared to other options.
    - This could just be me but seeing [strict instructions about quickstart if you are a windows user](https://gohugo.io/getting-started/quick-start/) is a turn off.
- [Mintlify](https://mintlify.com/)
  - Not self-hostable and not free for teams.
- [Fern](https://www.mintlify.com/)
  - Not self-hostable and not free.
- [Mint.sh](https://bump.sh/)
  - Not self-hostable and not free.
- [Wiki.js](https://js.wiki/)
  - Doesn't use Markdown as primary content format.
- [Obsidian Publish](https://obsidian.md/publish)
  - Not self-hostable and not free.
- [BookStack](https://www.bookstackapp.com/)
  - Doesn't use Markdown as primary content format and complex setup.

### Not using

- [VuePress](https://vuepress.vuejs.org/)
  - [VitePress is the successor to VuePress](https://vitepress.dev/guide/what-is-vitepress#what-about-vuepress), so no need to test both.

## Testing Criteria

All docs will have the same content and then will have pages for their relevant features.

### Base Content

- Home Page
- Basic Markdown Formatting
  - Text
  - Code Blocks
- Media
  - Images
  - Videos
- Short Review

### Advanced Features

- Custom Markdown Extensions
  - e.g. Mermaid, Admonitions, Tabs, etc.

## References

- [Diataxis documentation guide](https://diataxis.fr/)
