# Prova: rules for agents

Experiments with the published Campo design system. `README.md` says how the
repo works and how to add an experiment.

- **Use Campo as it is on npm.** Never copy unreleased code from the Campo repo.
  A change to Campo itself is tried in Campo's playground.
- **Ask Campo before you build.** Run `npx @campo-design/recipes find "<what
  you're building>"` before combining components, and follow what it returns.
  With no shell, use the `campo` MCP server in `.mcp.json`.
- **Import components from `@campo-design/react/<name>`.** A type error on a
  prop means Campo doesn't support that combination. Pick another, don't cast it.
- **Style layout only, with semantic tokens** (`--campo-spacing-gap-flow`). No
  raw values, `--wa-*` overrides, `::part()` styles or `!important`.
- **Name a gap, don't patch it.** Say what Campo couldn't do, so it can become
  an issue there.
- **Use at least one Campo component on every page.**
- Run `npm run check` and `npm run build` before you push, and use the page with
  a keyboard, in all three themes.
