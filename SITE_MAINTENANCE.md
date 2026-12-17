# Site Maintenance

This file is a quick reference for common MENACOSE website maintenance tasks.

## Design System

All pages share one visual system. Use the existing building blocks instead of inline styles.

Styles live in `assets/scss/`:

- `_variables.scss` – brand tokens (navy, coral, gold, text colours, radii, shadows, fonts)
- `_typography.scss`, `_buttons.scss`, `_common.scss` – base elements, buttons, sections, eyebrows, chips
- `_theme.scss` – shared components: navigation, page header, home hero, cards, stats band, call-to-action, footer, article/prose
- `_pages.scss` – page-specific components (about, join, contact, certification, working groups, calendar, event landing page)
- `_overrides.scss` – small one-off fixes only

Reusable includes in `_includes/`:

- `page_header.html` – the navy header used on every inner page. Set `title`, `eyebrow`, `description`, and `header_image` in the page front matter. The image is automatically tinted to match the brand.
- `post_card.html` – the card used for news/event listings (`{% include post_card.html post=post %}`)
- `team_grid.html` – leadership portraits from `_data/homepage.yml`
- `call_to_action.html` – the closing banner (configured under `cta:` in `_config.yml`; hide with `hide_cta: true`)
- `article.html` – shared body for the `post`, `event`, and `newsletter` layouts

Useful classes: `section`, `section--surface`, `section-head`, `eyebrow`, `section-title`, `btn btn-primary`, `btn btn-outline-primary`, `feature-tile`, `callout`, `prose`.

### Posts

Give each post an `image` (used for cards and social sharing) and a one-sentence `excerpt` (used on cards). Event posts can set `event_date` (and optionally `event_end_date`) so they appear on the Events Calendar.

For a custom landing page (like the Summit), set `full_width: true` on an `event` post and compose the page from the components above.

### Leadership portraits

Portraits are square crops in `assets/images/team/portraits/` (480×480, head and shoulders). Add new ones in the same format and reference them from `team:` in `_data/homepage.yml`.

## Logo

The site uses a web-sized copy of the logo, `assets/images/logo-web.png` (640px wide). The full-resolution master is `assets/images/logo.png`.

If the logo changes, export a new web copy (about 640px wide) and update `_config.yml`:

```yml
logo: "/assets/images/logo-web.png"
logo_icon: "/assets/images/logo-web.png"
```

The logo is used in `_includes/header.html` and `_includes/footer.html`. Its size is set by `.site-logo` / `.site-logo-footer` in `assets/scss/_theme.scss`.

## Images

Keep images web-sized: header photos around 1920px wide as JPEG (quality ~80), typically under 400 KB. Very large photos slow the site down considerably.

The default social-sharing image is `assets/images/social-card.jpg`.

## Favicon

Favicon files:

- `assets/images/favicon.png`
- `assets/images/favicon.ico`

Referenced in:

- `_includes/head.html`

If you replace the favicon with a different filename, update the paths in `_includes/head.html`.

## Event Calendar Sync

The website calendar entries are managed in:

- `_data/homepage.yml`

Automatic Outlook sync is handled by:

- `.github/workflows/sync-calendar.yml`
- `scripts/sync_outlook_calendar.py`

Generated Outlook event pages are written into:

- `_posts/`

Important:

- Outlook-generated posts contain `sync_source: outlook`
- Manual event posts should not contain that field
- Manual `events:` entries in `_data/homepage.yml` can be overwritten by the sync workflow

## Event Post Pages

Manual event posts live in:

- `_posts/`

Example:

- `_posts/2026-02-15-Sub-Chapter-FrameworkWG.md`

To create a manual event page:

1. Add a new file in `_posts/`
2. Use the filename pattern:

```text
YYYY-MM-DD-your-event-name.md
```

3. Use front matter like:

```yml
---
layout: event
title: "Event Title"
date: 2026-05-03
tags: events
categories: [events]
author: "Your Name"
featured: true
---
```

## Local Build Check

To test the site locally:

```bash
bundle exec jekyll build
```

If that succeeds, the site should usually be safe to push.

## Recommended Workflow

For content/layout changes:

```bash
git status
git add <files>
git commit -m "Describe the change"
git push origin main
```

For Outlook calendar updates:

1. Create or update the event in Outlook
2. Wait for the GitHub Action to sync it, or run the workflow manually
3. Confirm `_data/homepage.yml` and the generated `_posts/` page were updated

