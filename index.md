---
layout: default
title: Niche Blog Documentation
---

<div class="hero">
<h1>Niche Blog documentation</h1>
<p>Everything you need for the free Niche Blog theme and the optional Niche Blog PRO plugin: install, set up, and switch on only the extras you want.</p>
<a href="#install-the-theme">Start with the theme</a><a class="ghost" href="#install-pro">Jump to PRO</a>
</div>

<div class="cards">
<a class="card" href="#install-the-theme"><h3>Install the theme</h3><p>From the WordPress directory or a zip file, in a few clicks.</p></a>
<a class="card" href="#customizer-guide"><h3>Customizer guide</h3><p>Colors, layouts, buttons, images, SEO and speed.</p></a>
<a class="card pro" href="#install-pro"><h3>Install PRO</h3><p>Upload, activate, then turn on features one by one.</p></a>
<a class="card pro" href="#tutorials"><h3>PRO tutorials</h3><p>Navigation position, button styles, table of contents, WebP.</p></a>
</div>

<p class="part">Getting started</p>

## Overview {#overview}

**Niche Blog** is a clean, magazine-style WordPress theme for writers who want a fast, professional blog without a page builder. Posts show in a responsive card grid (1 to 4 columns) or a list. Everything is set in the WordPress Customizer and in one control center.

<div class="cards">
<div class="card"><h3>Niche Blog theme <span class="badge">FREE</span></h3><p>Layouts, color profiles, dark mode, SEO markup, speed options, 30 block patterns and WooCommerce styling.</p></div>
<div class="card"><h3>Niche Blog PRO <span class="badge pro">PLUGIN</span></h3><p>A separate, optional plugin with 60+ switches: reading tools, header styles, more colors, image conversion and more.</p></div>
</div>

The theme works fully on its own. PRO needs the Niche Blog theme to be active, and it never changes your design until you switch a feature on.

## Requirements {#requirements}

| Item | Theme | PRO plugin |
|---|---|---|
| WordPress | 5.5 or newer | 5.8 or newer |
| PHP | 7.4 or newer | 7.4 or newer |
| Other | None | Niche Blog theme 1.5.0 or newer, active |

<p class="part">Niche Blog theme</p>

## Install the theme {#install-the-theme}

Pick the method that suits you. Both end with the theme active.

### Option A: from the WordPress.org directory

<div class="steps" markdown="1">

1. In your dashboard, go to **Appearance → Themes → Add New**.
2. Search for **Niche Blog**, then click **Install**.
3. Click **Activate**.

</div>

### Option B: upload the zip file

<div class="steps" markdown="1">

1. Go to **Appearance → Themes → Add New** and click **Upload Theme**.

    {% include shot.html id="01-upload-theme" %}

2. Choose `niche-blog.zip` and click **Install Now**.

    {% include shot.html id="02-install-now" %}

3. When it finishes, click **Activate**.

    {% include shot.html id="03-activate-theme" %}

4. Open **Appearance → Customize** to set the theme up. See the [Customizer guide](#customizer-guide).

</div>

<div class="callout note" markdown="1">
**After activation**

A short message suggests a few useful plugins. Close it with the close button, and open the list any time from [Appearance → Plugin Installer](#suggested-plugins).
</div>

## The Niche Blog dashboard {#dashboard}

After activating, a **Niche Blog** entry appears in the admin menu. It is the control center: a site health score, a checklist of quick wins, and switches for the main features.

{% include shot.html id="04-dashboard" %}

- **Hero and score:** shows how many recommended settings are on, with buttons for the Customizer and the checklist.
- **Feature cards:** switch common options on or off without opening the Customizer. Each card has a small preview.
- **Site health checklist:** quick checks for things like a site icon, permalinks and an SEO setup.
- **Screen Options:** use the tab at the top right to show or hide the suggested-plugins message.

## Customizer guide {#customizer-guide}

Go to **Appearance → Customize**. Open **Niche Blog Options** to find the sections below. Changes preview live and apply when you click **Publish**.

{% include shot.html id="05-customizer-open" %}

### Colors & Design

Choose a skin (light, dark or auto, which follows the visitor's device), one of seven color profiles (Classic Blue, Dark Mode, Ocean Teal, Forest Green, Rose, Violet, Amber), body text size, content width and image corner radius. You can also add a dark mode toggle for visitors and a separate logo for dark mode.

{% include shot.html id="06-colors-design" %}

### Header & Navigation

Set the header layout (left, center or right), logo size and corners, and the header search panel. Under **Site Identity** you control logo width for desktop and mobile, logo beside or below the title, and title and tagline size.

{% include shot.html id="07-header-navigation" %}

### Blog & Archives

Choose card grid (1 to 4 columns) or list for the blog page, categories, tags, authors and search results, plus excerpt length and read-more text.

{% include shot.html id="08-blog-archives" %}

### Single Posts

Control the post layout, reading time, last-updated date, heading anchor links and the sidebar for single posts.

{% include shot.html id="09-single-posts" %}

### Buttons

One place to style every button: filled or outlined, hover effect (none, darken, lift or grow), shadow (none, soft or strong) and letter spacing. Block buttons you add in the editor keep the colors you pick there.

{% include shot.html id="10-buttons" %}

### Images

Pick the shape of featured images (for example 16:9 or square) for the blog, archives and search results, and set image corners.

{% include shot.html id="11-images" %}

### Content & Links

Open external links in a new tab and add `nofollow` to external links.

### Social Links

Add Facebook, X and YouTube profiles to the header, and drag the fields to change their order.

{% include shot.html id="12-social-links" %}

### SEO & Structured Data

Turn JSON-LD schema, meta descriptions, Open Graph and X cards on or off. They pause automatically when Yoast SEO, Rank Math or All in One SEO is active, so nothing is duplicated.

{% include shot.html id="13-seo" %}

### 404 Page

Customize the page visitors see when a link is broken.

### Performance

Defer theme scripts, prioritize the first image (LCP), skip Dashicons and emoji for visitors, turn off embeds and the default sitemap, and more.

{% include shot.html id="14-performance" %}

<div class="callout tip" markdown="1">
**Tip**

Each option has a small reset button, so you can return one setting to its default without touching the others.
</div>

## Menus, logo and widgets {#menus-logo-widgets}

- **Logo:** Appearance → Customize → Site Identity.
- **Menus:** Appearance → Menus. The theme has two locations: **Primary** and **Footer**.
- **Widgets:** five widget areas (Sidebar, Footer 1, Footer 2, Footer 3 and Before Footer CTA) and an About Me widget.
- **Page templates:** **Full Width** and **Landing Page** are in the page editor's Template setting.

## Writing posts {#writing-posts}

<div class="steps" markdown="1">

1. Go to **Posts → Add New** and write in the block editor.
2. Set a **Featured image**. It shows on cards and at the top of the post.
3. Add categories and tags so readers can browse.
4. Use **H2 to H4** headings. The theme adds shareable `#` anchor links to them when that option is on.
5. Click **Publish**. Reading time and the last-updated date appear automatically when enabled.

</div>

## Block patterns {#block-patterns}

The theme ships with 30 ready-made patterns, such as Author Bio Card, Comparison Table, Cover Image Hero, FAQ Accordion, Pricing Table, Timeline and Topic Cards. In the editor, click the **+** inserter, open the **Patterns** tab and choose a Niche Blog category.

{% include shot.html id="16-block-patterns" %}

There are also block styles: Fancy Paragraph, Rounded Image, Card Group and Highlight Quote.

## SEO and speed {#seo-and-speed}

- **Structured data:** linked JSON-LD for WebSite, BlogPosting, Author and Breadcrumb.
- **Social cards:** Open Graph and X (Twitter) tags.
- **Speed:** deferred scripts, first-image priority, locally hosted Google Fonts and minified assets.

Test the result with a speed tool such as PageSpeed Insights and the free Rich Results Test.

## WooCommerce {#woocommerce}

If you install WooCommerce, the shop, product, cart and checkout pages are styled automatically. The shop stylesheet loads only when WooCommerce is active. Product galleries support zoom, lightbox and slider.

## Suggested plugins {#suggested-plugins}

Go to **Appearance → Plugin Installer** for a card for each suggested plugin, with a **Details** link that opens the plugin description in a window, and an **Install now** or **Activate** button. WooCommerce-related suggestions appear only when WooCommerce is installed.

{% include shot.html id="15-plugin-installer" %}

<p class="part pro">Niche Blog PRO plugin</p>

## Install PRO {#install-pro}

PRO is a separate plugin. Keep the **Niche Blog** theme active, then:

<div class="steps pro" markdown="1">

1. Download the PRO zip from your purchase page at [fahimm.com/niche-blog](https://fahimm.com/niche-blog/).
2. Go to **Plugins → Add New → Upload Plugin**, choose the zip and click **Install Now**.

    {% include shot.html id="17-pro-upload" %}

3. Click **Activate Plugin**.

    {% include shot.html id="18-pro-activate" %}

4. Open **Niche Blog** in the admin menu to see the PRO dashboard.

</div>

<div class="callout note" markdown="1">
**Your design does not change**

On a new install every PRO feature starts **off**, so activating the plugin never changes how your site looks. Switch on only what you want. Sites that already used PRO keep their current settings.
</div>

## The PRO dashboard {#pro-dashboard}

The dashboard uses the same layout as the theme dashboard, in a violet and gold palette. Features are shown as cards with a preview picture and a switch, grouped by topic. A site health checklist tab and tools for export, import and reset are included.

{% include shot.html id="19-pro-dashboard" %}

{% include shot.html id="20-pro-switches" %}

## Feature groups {#feature-groups}

| Group | Examples |
|---|---|
| Cards and archives | Card hover lift, sticky post highlight, category badge style, read more button, post navigation cards, Masonry archive layout |
| Reading | Breadcrumbs, table of contents, reading progress bar, copy button on code blocks, drop cap, blockquote and table styling, reading width, AI readiness (llms.txt and Markdown) |
| Interface | Accent buttons, glass, shrinking and auto-hiding header, menu underline hover, pagination styles, 10 extra color profiles, round back-to-top, smooth scrolling |
| Engagement | Floating share bar, newsletter box, more from this author, follow box, post view counter, cookie notice, more social links and custom icons |
| Images and speed | WebP or AVIF conversion, keep originals, image lightbox, hover zoom, YouTube click-to-load, long browser cache, clean page head |
| Accessibility | Enhanced focus ring, reduced motion, skip link focus |
| Shop (WooCommerce) | Header cart icon, slide-out cart, sale and new badges, quick view, sticky add to cart bar, buy now, trust badges, delivery estimate |

Extra colors: Sunset Coral, Fresh Mint, Slate Gray, Coffee Brown, Berry Magenta, Sky Cyan, Graphite Mono, Lime Zest, Gold Luxe and Midnight Indigo, each with light and dark palettes.

## PRO in the Customizer {#pro-in-the-customizer}

PRO options do not have their own panel. Each one sits in **Niche Blog Options** next to the free options on the same topic, marked with a small **PRO** badge. Text fields, such as the newsletter or cookie notice wording, are in the **Content** area.

{% include shot.html id="21-pro-customizer" %}

## Tutorials {#tutorials}

### Move the navigation left, center or right

<div class="steps pro" markdown="1">

1. Go to **Appearance → Customize → Niche Blog Options → Header & Navigation**.
2. Choose **Navigation position**: follow the header layout, left, center or right (desktop).

    {% include shot.html id="22-pro-nav-position" %}

3. Click **Publish**.

</div>

### Choose a button style for each type of page

<div class="steps pro" markdown="1">

1. Open **Customize → Niche Blog Options → Buttons**.
2. Set the main button style (filled or outlined). Then, for the homepage and blog, archives and search, and single posts and pages, choose filled, outlined or follow the main style.

    {% include shot.html id="23-pro-buttons" %}

3. Click **Publish**.

</div>

Block buttons you style in the editor keep their own colors and their filled or outlined look.

### Turn on a table of contents and reading progress bar

<div class="steps pro" markdown="1">

1. Open the PRO dashboard from **Niche Blog** in the admin menu, then the **Reading** group.
2. Switch on **Table of Contents** and **Reading Progress Bar**.
3. Open any post with H2 and H3 headings to see them.

</div>

### Convert uploads to WebP or AVIF

<div class="steps pro" markdown="1">

1. Open the **Images** group in the PRO dashboard and switch on **WebP / AVIF Image Conversion**.
2. Choose the format and quality in **Customize → Images**.
3. Upload new images as usual. Existing images are not changed.
4. Leave **Keep Original Uploads** on if you want a JPEG or PNG backup on the server.

</div>

<div class="callout warn" markdown="1">
**Check your host**

Conversion needs WebP or AVIF support on the server. Test with one image before a big upload.
</div>

## Export, import and reset {#export-import-reset}

On the **Export and import** card you can download your PRO settings as a file, import them on another site, or **Reset PRO settings** to put every feature back to off.

{% include shot.html id="24-pro-export-reset" %}

<div class="callout warn" markdown="1">
**Reset cannot be undone**

Export your settings first if you may want them back.
</div>

<p class="part">Help</p>

## Troubleshooting {#troubleshooting}

<details markdown="1"><summary>My site changed after I activated PRO</summary>

On new installs every feature starts off. If an older install changed, open the PRO dashboard and switch off the features you do not want, or use **Reset PRO settings**.

</details>

<details markdown="1"><summary>PRO options are missing in the Customizer</summary>

Make sure the Niche Blog theme (1.5.0 or newer) is active and the PRO plugin is activated.

</details>

<details markdown="1"><summary>A style change does not show</summary>

Clear your caching plugin and browser cache, then hard reload the page.

</details>

<details markdown="1"><summary>Duplicate SEO tags</summary>

The theme pauses its own SEO output when Yoast SEO, Rank Math or All in One SEO is active. If you still see duplicates, switch off the theme's SEO options.

</details>

<details markdown="1"><summary>Image conversion does nothing</summary>

Your server may not support WebP or AVIF. Ask your host, and remember that only new uploads are converted.

</details>

## FAQ {#faq}

<details markdown="1"><summary>Is the theme free?</summary>

Yes. It works fully on its own. PRO is an optional, separate plugin that supports the developer.

</details>

<details markdown="1"><summary>Does it have dark mode?</summary>

Yes: light, dark and auto skins, a visitor toggle and a separate dark mode logo.

</details>

<details markdown="1"><summary>Does it work with page builders?</summary>

The Full Width and Landing Page templates work well with builders, but the theme has no builder of its own.

</details>

<details markdown="1"><summary>Is it translation and RTL ready?</summary>

Yes. Strings are translatable and an RTL stylesheet is included.

</details>

<details markdown="1"><summary>Can I use a child theme?</summary>

Yes. The theme is child-theme friendly.

</details>

## Support {#support}

Questions or bugs? Use the theme's support forum on WordPress.org, or contact the developer at [fahimm.com/contact](https://fahimm.com/contact).
