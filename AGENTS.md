# Quire: calm editorial theme for blogs and magazines, Hotwired Turbo for instant page changes

## Tokens (tailwind.css)
- Colour roles: canvas, surface, ink, muted, line, accent, accent-ink, focus, success, warning, danger. Each maps to `--q-*`; palettes (`html.q-palette-warm|cool|neutral`) set `--q-*-l`/`--q-*-d` pairs; mode picks one set.
- Dark mode: `html[data-theme=dark|light]` = visitor choice (localStorage `quire-theme`, set before paint by assets/js/quire-scheme.js); none = `prefers-color-scheme`. Don't use `light-dark()`: the Tailwind compiler rewrites it and it then ignores data-theme.
- Type: serif display headings (Newsreader default, Fraunces, system serif) over a sans body (system default, Source Sans 3) or Newsreader for bookish sites. Classes `q-head-*`, `q-body-*` on html set `--q-font-head|body`. Scale: `text-display` (fluid 36-60px), `text-title` (28-40px), body 17px, content 18px / 1.7.
- One radius 4px, one shadow (`--shadow-menu`, menus only), motion 150-250ms `--ease-out-quire`. Warm off-white + near-black + one rust accent: reads like print, suits long reading.
- Contrast checked: muted on bg >= 6:1 in all palettes and modes; accent defaults 6.4:1 (light) and 7.3:1 (dark).

## Files
- `parts/base.html`: document, html option classes, head (scheme script, font preload, CSS, Turbo, quire.js), skip link, admin bar wrapped `data-turbo="false"`.
- `parts/header.html` (phone: nav is `display: contents` so DOM order is menu button → links → icons; more than 6 nav items adds `.q-many`: menu button at every width, open panel shows links in a row on desktop; logo = Settings › General site logo; nav with one sub level; search link, dark switch, menu button), `parts/footer.html` (footer_nav + footer_links option), `parts/icons.html` (Lucide, ISC, stroke 1.75).
- `parts/post-list.html`: featured lead + cards + "Load more" frames. `parts/card.html`, `parts/featured.html`, `parts/sidebar.html`, `parts/comments.html`.
- `templates/`: index (home, archives), search, singular (posts, pages), 404.
- `assets/css/blocks.css`: core block layouts (columns wrap below 18rem each, cover, media-text, gallery, buttons, alignments, .screen-reader-text); the core prints no block library CSS.
- `assets/css/components.css`: buttons (`q-btn-primary|secondary|ghost`), inputs (`q-input`), nav, cards, `.q-content` (post content), comments, sidebar, Turbo progress bar, view transitions.
- `assets/js/quire.js`: delegated handlers only (runs once per full load): dark switch, menu (Esc, outside click), live search, search status live region, frame-missing and fetch-error fallbacks to full loads, admin/login paths skip Turbo.
- `assets/js/turbo-8.0.23.js`: official build via add_library; update only with add_library.
- Fonts in `assets/fonts/` (OFL, from Google Fonts via add_font); @font-face in tailwind.css.

## Turbo
- Drive on when option `turbo` is on (default). Forms are opt-in: quire.js marks every submitted form without `data-turbo="true"` on the form itself `data-turbo="false"` (capture-phase submit), so plugin checkouts and contact forms post normally. Quire's search forms carry `data-turbo="true"`. Comments and password forms also have `data-turbo="false"` in markup.
- Landing page: a page shown as the front page gets no visible title or featured image (sr-only h1 only when the content has no h1), content class `q-landing`. Full-width blocks break out to the screen edges via `.q-bleed > .alignfull` (not beside a sidebar); html/body `overflow-x: clip` hides the scrollbar overflow.
- Load more: page N's cards sit in `<turbo-frame id="quire-more-N" target="_top" class="q-frame-contents">`; the button is a link inside frame N+1 with `data-turbo-frame`. Frames are `display: contents` so cards stay in the grid. Without JS it is a plain link to page N+1.
- Search: form targets frame `quire-results` (`data-turbo-action="replace"`), live submit 350ms after typing.

## Options (theme-options.json → used in)
- logo_dark → header.html (swapped in dark mode by CSS `.q-logo-dark`).
- palette → base.html html class. accent, accent_dark → `--opt-accent`, `--opt-accent_dark` in tailwind.css. dark_toggle → header.html.
- font_head, font_body → base.html html class + preload.
- list_layout → post-list.html/card.html. sidebar → index.html, singular.html (posts only). home_intro → index.html (blog home h1). turbo → base.html.
- footer_text, footer_links (repeater of `link`) → footer.html.

## Security notes
- `|safe` only on core-cleaned values (post title/content/excerpt, comments, hooks, `sidebar_html` and `sidebar.extra` = widget output, as in core theme twentyrust). `archive.description` prints with `|striptags` (author bios).
- Footer custom links print only for http(s) or `/` addresses. quire.js navigates only to same-origin URLs; admin, sign-in and `action=logout` links skip Turbo clicks and hover prefetch.

## Decisions
Reusable, MIT, Witsberry Ltd. No site-specific copy, IDs or addresses. Tailwind v4 compiled ahead of time.

## Changelog
- 1.0.1: SEO README (RustPress theme title, badges, requirements), CHANGELOG.md, Theme URI, Requires RustPress 0.1.36, footer link guard rejects tab/CR/LF.
- 1.0.0: first release.
- Owner-facing history lives in CHANGELOG.md (used for release notes).
