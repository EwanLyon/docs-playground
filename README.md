# Docs Playground

This is a site to help me compare the differences between various documentation generators.

All documentation generators must be FOSS and self-hostable to be included here.

## Generators Tested

### JS Based

- [Docusaurus](https://docusaurus.io/)
- [Starlight](https://starlight.astro.build/)
- [VitePress](https://vitepress.vuejs.org/)
- [Docsify](https://docsify.js.org/)

### Python Based

- [MkDocs](https://www.mkdocs.org/)
- [Sphinx](https://www.sphinx-doc.org/)

### Ruby Based

- [Jekyll](https://jekyllrb.com/)

### Custom

- [Hugo](https://gohugo.io/)

### Disallowed

- [GitBook](https://www.gitbook.com/)
  - Not self-hostable in its current form.
- [Read the Docs](https://readthedocs.org/)
  - Not self-hostable and not free for private repos.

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
