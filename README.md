# Quire

A calm editorial theme for blogs and magazines. Serif headings, generous white space and a single accent colour keep the focus on reading. Pages change instantly, without a full reload, thanks to Hotwired Turbo, and everything still works with JavaScript turned off.

![Blog home with the lead story](screenshot.webp)

![A post: serif title, reading time, wide image](screenshots/2.webp)

![A post on a phone](screenshots/3.webp)

## Features
- Instant page changes (Hotwired Turbo), with a soft fade between pages and a thin progress bar on slow connections.
- "Load more" posts without leaving the page. Without JavaScript it becomes a normal link to the next page.
- Search results that update as you type.
- Light and dark mode: follows the visitor's system setting, with a switch in the header that remembers their choice.
- Grid or list layout for posts, optional sidebar, lead story on the blog home.
- Landing pages: when a page is your front page, its title is hidden so your blocks start at the top. Blocks set to "Full width" stretch edge to edge.
- Reading time on posts, previous/next links, tags, threaded comments.
- Phone first, keyboard friendly, WCAG 2.2 AA colours and focus states, right-to-left ready, translatable (text domain `quire`).
- All fonts stored in the theme: nothing loads from other sites.

## Setup
1. Activate Quire in Appearance › Themes.
2. Set your logo in Settings › General › Site Logo (otherwise the site name is shown).
3. Recommended: turn off Settings › Reading › fetch pages ahead. Turbo already loads pages when visitors hover a link, so the core's prefetch would load them twice.
4. Pick colours, fonts and layout in Appearance › Theme Options.

## Theme options
| Option | What it does |
| --- | --- |
| Base colours | Warm paper, cool grey or neutral backgrounds and text, in light and dark mode. |
| Accent colour (light / dark mode) | Links, buttons and highlights. Keep the light one dark and the dark one light so text on them stays readable. |
| Dark mode switch | Show or hide the switch. Pages still follow the system setting without it. |
| Headings / Body text | Newsreader, Fraunces or system serif for headings; system sans, Source Sans 3 or Newsreader for text. |
| Post lists | Grid of cards, or a list with the image beside the text. |
| Sidebar | Your widgets (or search, recent posts, categories, archives) beside lists and posts. |
| Home page introduction | A short line shown large above the latest posts. |
| Instant page changes | Turn Turbo off if a plugin's pages misbehave. |
| Footer text and links | Text under the site name and extra links after the footer menu. |

## Plugins
No plugins are required. Forms from plugins (checkouts, contact forms) always post the normal way; only Quire's own search uses Turbo. Links to plugin pages that need a full page load can carry `data-turbo="false"`. If a plugin's page still misbehaves, turn off "Instant page changes".

## FAQ
**Does it work without JavaScript?** Yes. Links, search, comments and "Load more" all work as normal pages.

**Why does a plugin's script run only on the first page?** With Turbo, pages change without a full reload. Scripts written for full reloads may need to listen for `turbo:load`. Or turn off "Instant page changes".

## Credits
Hotwired Turbo (MIT), Lucide icons (ISC), Newsreader, Fraunces and Source Sans 3 (SIL OFL 1.1). Theme by Witsberry Ltd, MIT licence.
