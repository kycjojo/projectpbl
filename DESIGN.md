---
name: Selasar Campus Sketchbook
description: Full Playful Doodle Art student forum built on warm dot-grid notebook paper, archival black ink outlines, and yellow, blue, and pink highlighters.
colors:
  sketchbook-paper: "#fdfbf4"
  dot-grid-pencil: "#cfc7b4"
  sheet-white: "#ffffff"
  notebook-cream: "#f7f3e7"
  archival-ink: "#16161a"
  charcoal-muted: "#4b4956"
  dashed-pencil: "#b8b09e"
  highlighter-yellow: "#ffe14d"
  yellow-wash: "#fff7cc"
  marker-blue: "#1e52d8"
  marker-blue-deep: "#1847b8"
  blue-ink: "#12348a"
  blue-wash: "#dce8ff"
  highlighter-pink: "#d62868"
  pink-deep: "#b51f56"
  pink-ink: "#8f1643"
  pink-wash: "#ffd9e7"
  mint-ink: "#0a5c3a"
  mint-wash: "#c7f5df"
  amber-ink: "#8a4b00"
  amber-wash: "#ffe8b3"
  crimson-ink: "#b41e32"
typography:
  headline:
    fontFamily: "Fredoka, Nunito, system-ui, sans-serif"
    fontSize: "1.65rem"
    fontWeight: 700
    lineHeight: 1.24
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Fredoka, Nunito, system-ui, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Nunito, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.96rem"
    fontWeight: 500
    lineHeight: 1.62
    letterSpacing: "normal"
  hand:
    fontFamily: "Patrick Hand, Fredoka, cursive, sans-serif"
    fontSize: "0.94rem"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "0.01em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.72rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0.02em"
rounded:
  sm: "10px"
  md: "16px"
  lg: "20px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "18px"
  lg: "24px"
components:
  button-accent:
    backgroundColor: "{colors.highlighter-pink}"
    textColor: "{colors.sheet-white}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-accent-hover:
    backgroundColor: "{colors.pink-deep}"
    textColor: "{colors.sheet-white}"
  button-brand:
    backgroundColor: "{colors.marker-blue}"
    textColor: "{colors.sheet-white}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-brand-hover:
    backgroundColor: "{colors.marker-blue-deep}"
    textColor: "{colors.sheet-white}"
  course-stamp:
    backgroundColor: "{colors.blue-wash}"
    textColor: "{colors.blue-ink}"
    rounded: "{rounded.md}"
    padding: "3px 8px"
  ledger-panel:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.archival-ink}"
    rounded: "{rounded.lg}"
    padding: "18px"
---

# Design System: Selasar Campus Sketchbook

## Overview

**Creative North Star: "The Illustrated Lecture Sketchbook"**

Selasar is a Full Playful **Doodle Art Web Design** system modeled on an Indonesian student's desk notebook. Every surface sits on warm dot-grid paper (`#fdfbf4`), framed in bold archival black felt-tip ink (`2px solid #16161a`) with tactile hard offset shadows (`4px 4px 0 #16161a`) and organic asymmetric corner curves. Three vivid campus highlighters—Yellow (`#ffe14d`), Marker Blue (`#1e52d8` / `#dce8ff`), and Highlighter Pink (`#d62868` / `#ffd9e7`)—plus Mint (`#c7f5df`) bring energy, hierarchy, and instant status clarity without sacrificing academic reading comfort.

Playful hand-drawn details make the interface unmistakable: pink translucent washi tape holding the pinned campus sticky board, a curly ink arrow swooping into the starred `+ Buat Thread` button, squiggly yellow SVG highlighter waves beneath page headings, tilted course-code stickers, coffee-mug & glowing-lightbulb margin doodles, and diagonal pen-hatched bars in Admin analytics. Dark mode flips cleanly into a **Chalkboard Sketchbook** (`#17171f` ground, `#22222d` surfaces, `#f4efe2` cream-chalk ink).

**Key Characteristics:**
- Warm dot-grid sketchbook ground (`22px` pitch) with crisp `2px` archival black ink frames and tactile hard offset shadows.
- Asymmetric hand-drawn organic corners (`18px 22px 15px 20px / 20px 15px 22px 18px`) and tilted sticker stamps.
- Expressive 4-voice typography: `Fredoka` display headings, `Patrick Hand` margin notes, `Nunito` body prose, and `JetBrains Mono` course/code stamps.
- Bespoke hand-drawn SVG doodles (curly arrow, coffee mug sticky note, lightbulb guide, squiggly yellow highlighter underline, pen-hatched bars).

## Colors

Warm sketchbook paper and dense black ink carry the structure so yellow, blue, pink, and mint highlighters pop joyfully while clearing WCAG AA contrast.

### Primary
- **Archival Ink** (`#16161a`): All structural borders (`2px`–`2.5px`), offset sketch shadows, primary text, and icon strokes (`#f4efe2` cream-chalk in dark mode).
- **Highlighter Yellow** (`#ffe14d`, wash `#fff7cc`): Active navigation stickers, active sort tabs, Pinned Campus Info sticky board header, squiggly `h1` highlighter underline, and Auth aside pane.

### Secondary
- **Marker Blue** (`#1e52d8`, wash `#dce8ff`, deep ink `#12348a`): Faculty/course stamps (`IF-204`, `FEB`), secondary brand buttons, inline code chips, comment section headers, and comment activity bars.
- **Highlighter Pink** (`#d62868`, wash `#ffd9e7`, deep ink `#8f1643`): Primary CTA (`+ Buat Thread`, `Kirim Komentar`), active upvote tally box, `Dipin` sticker badges, pending report alert cell, and thread activity bars.

### Tertiary
- **Mint Highlighter** (`#c7f5df`, deep ink `#0a5c3a`): Full-bleed Best Answer band and tilted `Terjawab` verification stickers.

### Neutral
- **Sketchbook Paper** (`#fdfbf4`) with **Dot-Grid Pencil** (`#cfc7b4`): Page background (`#17171f` / `#323242` in dark mode).
- **Sheet White** (`#ffffff`) and **Notebook Cream** (`#f7f3e7`): Main panels and subtle toolbars (`#22222d` / `#2b2b39` in dark mode).
- **Charcoal Muted** (`#4b4956`) and **Dashed Pencil** (`#b8b09e`): Secondary copy and internal dashed ink dividers (`1.5px–2px dashed`).

### Named Rules
**The Ink-First Contrast Rule.** Every interactive surface, button, badge, and input carries a crisp `1.8px–2px solid` archival ink boundary (`#16161a` light / `#f4efe2` dark) and uses darkened ink pairings (`#8f1643` on `#ffd9e7`, `#0a5c3a` on `#c7f5df`, `#12348a` on `#dce8ff`) to guarantee ≥5:1 readability.

**The Highlighter Role Rule.** Yellow marks active selection and campus notices, Blue marks courses and structure, Pink marks primary creation and votes/alerts, and Mint marks verified Best Answers.

## Typography

**Display Font:** Fredoka (`600`, `700`) with `Nunito, system-ui, sans-serif` fallback
**Handwritten Margin Font:** Patrick Hand (`400`) with `Fredoka, cursive, sans-serif` fallback
**Body Font:** Nunito (`500`, `600`, `700`, `800`) with `system-ui, sans-serif` fallback
**Code/Stamp Font:** JetBrains Mono (`500`, `600`) with `ui-monospace, monospace` fallback

**Character:** Rounded, friendly display geometry (`Fredoka`) and handwritten annotations (`Patrick Hand`) capture the playful energy of a student sketchbook, while `Nunito` ensures long academic answers remain effortlessly scannable at `68ch–72ch` measure.

### Hierarchy
- **Headline (`h1`)** (`700`, `1.5rem–1.65rem`, `1.24` line-height): Page headings underlined with a hand-drawn squiggly yellow SVG highlighter wave.
- **Section Heading (`h2`)** (`700`, `1.2rem`, `1.3` line-height): Panel titles and comment section headers.
- **Thread Title (`h3`)** (`600`, `1.08rem`, `1.35` line-height): Discussion titles with pink wavy underline on hover.
- **Body** (`500`, `0.96rem`, `1.62–1.72` line-height): Academic Q&A prose with `box-decoration-break: clone` on wrapped inline code pills.
- **Margin Note** (`400`, `0.9rem–0.98rem`, `Patrick Hand`): Timestamps, breadcrumbs, category names, and sketchpad tips.
- **Course Stamp** (`600`, `0.72rem`, `JetBrains Mono`): Course codes (`IF-204`) and hashtag chips.

## Layout

Desktop (`≥992px`) uses a calm 2-zone sketchbook workspace on Beranda: a compact 1-line dismissible yellow campus announcement banner across the top, followed by a `248px` left **Filter Kategori** rail paired with a fluid main **Diskusi Akademik** ledger (`minmax(0, 1fr)`). Below `992px`, zones stack into `minmax(0, 1fr)` with a horizontally scrollable filter chip strip featuring a right-edge fade mask, and below `768px` `+ Buat Thread` becomes a single bottom-right floating pink CTA. Detail Thread uses a focused single-column reading lane (`max-width: 840px`, centered) with grouped `⋯ Opsi` actions and related discussions tucked quietly below comments. Admin Dashboard orders work by priority inside a full-height (`height: 100%; min-height: 100vh`) `262px` sidebar layout: Urgent Moderation Banner → 3-column summary strip (`Thread`, `Komentar`, `Anggota`) → Pending Reports table → supporting pen-hatched charts below.

## Elevation & Depth

Depth is strictly tactile comic/sketchbook offset ink shadows—never soft blurred drop shadows or glowing halos. Pressing a button physically compresses its offset shadow into the paper.

### Shadow Vocabulary
- **Sticker Rest** (`box-shadow: 2px 2px 0 #16161a`): Active nav pills, vote boxes, compact buttons, and tag hovers.
- **Button & Stamp** (`box-shadow: 3px 3px 0 #16161a`): Primary/brand buttons, tilted margin notes, and demo login buttons; compresses to `1.5px 1.5px 0` on hover and `0 0 0` on active press.
- **Sketchbook Panel** (`box-shadow: 4px 4px 0 #16161a`): Main ledger sheets, sidebar modules, pinned sticky boards, and KPI strips.
- **Modal & Split Auth** (`box-shadow: 6px 6px 0 #16161a`): Report modal dialogs and login/register split cards.

### Named Rules
**The Tactile Press Rule.** Every shadowed interactive control translates along the diagonal (`+1.5px, +1.5px` on hover; `+3px, +3px` on active) while shrinking its ink shadow by the exact same offset so it feels physically stamped onto paper.

**The No-Nested-Card Rule.** Inside a bordered `.ledger-panel` or `.side-module`, separate sub-regions (such as `Ringkasan Forum` stats, Admin KPI cells, and the Best Answer band) using full-bleed highlighter fills and `1.5px–2px dashed` ink rules—never nest bordered/shadowed cards inside another card.

## Shapes

Organic asymmetric radii replace uniform mechanical corners:
- **Panels:** `18px 22px 15px 20px / 20px 15px 22px 18px`
- **Buttons:** `14px 18px 12px 16px / 16px 12px 18px 14px`
- **Inputs:** `14px 18px 13px 16px / 16px 13px 18px 14px`
- **Stickers & Stamps:** `18px 10px 16px 11px / 11px 16px 10px 18px` with subtle `-1.2deg` / `+1deg` organic rotation.
- **Avatars:** Organic hand-drawn circle (`52% 48% 54% 46% / 46% 54% 48% 52%`) with `2px solid` ink rim.

## Components

### Buttons
- **Primary CTA (`.btn-accent`):** `Highlighter Pink` (`#d62868`) fill, white `Fredoka` text, `2px solid` ink border, `3px 3px 0` ink shadow; navbar CTA pairs with a curly hand-drawn ink arrow and yellow star SVG.
- **Brand Action (`.btn-brand`):** `Marker Blue` (`#1e52d8`) fill with white text.
- **Ghost Action (`.btn-ghost`):** `Sheet White` fill turning `Yellow Wash` on hover.

### Stickers, Course Stamps & Vote Rail
- **Course Stamp (`.course-code-pill`):** Tilted `-1deg` monospace stamp in `Blue Wash` (or `Highlighter Yellow` for Campus Info) with `1.8px solid` ink outline and `1.5px` offset shadow.
- **Status Stickers:** Tilted `Terjawab` (`Mint Wash`), `Dipin` (`Pink Wash`), and `Terkunci` (`Amber Wash`).
- **Upvote Tally Box (`.vote-btn`):** `50px` inked tally box; toggles into `Pink Wash` with `Rose Ink` and a `280ms` bouncy doodle wobble (`doodleVoteWobble`).

### Pinned Sticky Board & Margin Doodles
- **Pinned Campus Board (`.concourse-strip`):** `Yellow Wash` sheet with solid `Highlighter Yellow` header, translucent pink dashed washi tape centered across the top edge, and a sketched megaphone icon.
- **Margin Vignettes:** Tilted coffee-mug `Tips Selasar` sticky note below the Faculty Directory and glowing lightbulb + check doodle inside `Panduan Menjawab`.

### Admin Charts & Tables
- **Pen-Hatched Bars:** Both category distribution bars and 7-day vertical activity bars use `2px` ink outlines with `-45deg` white diagonal pen-hatching; zero-activity days display crisp hollow dashed stubs (`.w-bar-empty`).

## Do's and Don'ts

### Do:
- **Do** load custom CSS (`variables.css`, `base.css`, `components.css`, `pages.css`) after Bootstrap 5 so overrides require zero `!important`.
- **Do** pair `box-decoration-break: clone` on inline code chips so multi-line formulas keep closed ink borders.
- **Do** keep Best Answer as a full-bleed mint-highlighter band with a dashed horizontal rule rather than a nested bordered card.
- **Do** escape every user-supplied text value through `SelasarUI.escapeHtml`.

### Don't:
- **Don't** replace tactile offset ink shadows with soft blurred shadows or colored neon glows.
- **Don't** mix generic Bootstrap `#0d6efd` styling or system emoji icons into the hand-drawn SVG icon language.
- **Don't** add eyebrow kickers above headings or hard-coded synthetic metrics that contradict live `localStorage` data.
