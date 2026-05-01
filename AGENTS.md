# AGENTS.md

This repo is a Shopify theme (Ferreti Hats). Follow these notes when editing.

## Repo context
- Theme name: FERRETI CUSTOM V1
- Theme ID: 182557770001
- Store: minerva-jeans.myshopify.com
- CLI root: run commands from `ferreti-hats/`

## Build / lint / test commands
- Preview locally:
  - `shopify theme dev --theme 182557770001`
- Push theme (production workflow):
  - `shopify theme push --theme 182557770001 --force`
- Theme lint (Theme Check):
  - `shopify theme check`
- Theme lint single file (recommended for quick checks):
  - `shopify theme check --path sections/main-product.liquid`

## CI notes
- GitHub Actions runs:
  - `shopify/theme-check-action@v2`
  - `shopify/lighthouse-ci-action@v1`
- No local Lighthouse script is configured.

## Workflow rules (from protocol)
- Save all files before push.
- Do not run multiple `theme push` at once.
- Do not edit in Shopify Admin while pushing.
- Use `theme dev` only for preview.
- Back up before deleting theme files.
- After pushing, hard refresh (Ctrl+F5).

## Style and formatting
- Use 2-space indentation in Liquid, CSS, and JS.
- Keep lines reasonably short; wrap long Liquid tags for clarity.
- Prefer ASCII text unless file already contains accents.
- Avoid unnecessary comments; only explain non-obvious logic.

## Liquid conventions
- Use `-%}` / `{%-` trimming for tight markup where possible.
- Prefer `{% comment %}` blocks for long notes.
- Keep schema at bottom of section files.
- Use `render` for reusable snippets.
- Use `assign` for readability instead of deeply nested filters.
- Keep inline styles only when they are section-configurable.

## CSS conventions
- Prefer component classes with `ferreti-` prefix.
- Avoid fighting Dawn defaults unless required; use `!important` only to override theme defaults.
- Use `rem` for spacing and font sizes.
- Keep selectors scoped to sections to avoid global side effects.
- Use CSS variables for reusable sizes (e.g., `--ferreti-card-media-size`).

## JavaScript conventions
- Vanilla JS only; no framework.
- Wrap code in IIFE to avoid globals.
- Use `data-` attributes for hooks.
- Guard DOM lookups and exit early if missing.
- Avoid inline JS in templates unless required by Shopify.

## HTML / Accessibility
- Provide `alt` text for images.
- Use semantic elements (`section`, `article`, `button`).
- Preserve `aria-` attributes and labels.
- Keep focus states intact.

## Error handling
- Use `try/catch` around `localStorage` access.
- `console.warn` for recoverable issues; avoid noisy logs.
- Fail gracefully by hiding sections if data is missing.

## Naming conventions
- CSS classes: `ferreti-` prefix for custom components.
- Liquid variables: `snake_case` for locals.
- JS variables: `camelCase`.
- Section IDs: use `section.id` in selectors when needed.

## Imports and assets
- CSS files live in `assets/` and are loaded via `stylesheet_tag`.
- JS files live in `assets/` and load via `script_tag` or `asset_url`.
- Avoid adding external CDN dependencies unless required.

## Key files
- `assets/ferreti-related-products.css` (cards for related/recently viewed)
- `assets/ferreti-global-cards.css` (global card styles)
- `sections/related-products.liquid`
- `sections/recently-viewed.liquid`
- `snippets/card-product.liquid`
- `protocolo-de-subida.md` (push protocol)
- `.theme-check.yml` (Theme Check settings)

## Theme Check configuration
- `MatchingTranslations` disabled.
- `TemplateLength` disabled.
- Run `shopify theme check` before large pushes when possible.

## If you change CSS for cards
- Verify both Related Products and Recently Viewed.
- Ensure image containers are the same height.
- Check hover swap/zoom on desktop.

## If you change product media
- Verify `sections/main-product.liquid` and `snippets/product-media-gallery.liquid`.
- Check zoom, thumbnails, and variant image swap.

## If you add sections/snippets
- Update schema defaults carefully.
- Follow existing naming and class patterns.
- Keep styles in a dedicated CSS asset when possible.

## Store-specific notes
- Always push after any change per client request.
- Use the theme ID above unless instructed otherwise.

## Cursor/Copilot rules
- No `.cursor/rules`, `.cursorrules`, or `.github/copilot-instructions.md` found.

## Output expectations for agents
- Make small, focused edits.
- Avoid unrelated refactors.
- Do not delete user changes without explicit request.
- Confirm pushes and provide preview URL when done.
