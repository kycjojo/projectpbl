# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML5 + Bootstrap 5 (overridden via native CSS custom properties and custom component classes) + Vanilla JavaScript (modular files) + static JSON seed data (`data/*.json`) persisted via browser `localStorage`. Deployable on static hosting (GitHub Pages, Netlify, Vercel).

## Users

- **Mahasiswa (Primary User):** University students across faculties, departments (jurusan), and cohorts (angkatan) who ask academic and campus questions, answer peers, search archived discussions, bookmark useful threads, upvote helpful replies, report abuse, and maintain a student profile.
- **Admin (Moderator):** Forum administrators who pin, lock, move, or remove threads; review and resolve reported threads/comments; manage academic and campus categories; and monitor forum activity statistics.

## Product Purpose

Provide a structured, searchable static web prototype of a student discussion forum so academic and campus discussions stop getting buried in ephemeral chat groups. Success means all MVP user and admin flows work smoothly in-browser without a backend, the interface does not look like default Bootstrap, and the codebase is clean enough to wire to a real API later.

## Positioning

A campus-native academic forum organized explicitly by faculty, department, and course (jurusan & mata kuliah) with verified Best Answer resolution, duplicate-thread suggestion during drafting, and pinned campus event notices—distinct from generic social feeds or unstructured chat apps.

## Operating Context

- Used on smartphones, tablets, and laptops during lectures, study sessions, lab assignments, and campus event planning (mobile-first, light and dark mode with saved preference).
- All data initializes from `data/*.json` and persists user/admin mutations in `localStorage`, with clear prototype transparency plus JSON export/import and reset controls.
- Demo accounts simulate authentication (student and admin roles) with strict client-side HTML escaping (`textContent`) to prevent XSS.

## Capabilities and Constraints

- **User MVP:** Simulated login/register, create/edit/delete own threads (title, category, tags, body, live preview, similar-thread suggestions), nested comments up to 3 levels, keyword/category/tag search & sorting (terbaru, populer, belum terjawab), user profile (avatar, name, jurusan, angkatan, bio, tabs for Threads/Comments/Saved), upvote threads & comments, Best Answer marking by thread author, report thread/comment with reason, bookmark threads, light/dark theme toggle.
- **Admin MVP:** Activity dashboard with summary stats & charts, thread management (pin, lock, move category, delete), report moderation queue (resolve/delete/dismiss), category CRUD (add, edit, archive/toggle).
- **Technical constraints:** No real backend or database; Bootstrap 5 is never edited directly—custom CSS (`variables.css`, `base.css`, `components.css`, `pages.css`) loads after Bootstrap 5 to override `--bs-*` tokens and define custom classes without `!important`.
- **Open decisions:** Synchronized with **Politeknik Elektronika Negeri Surabaya (PENS)** official departments (DTIK, DTE, DTME, DTMK), D3/D4 study programs, Online MIS/ETHOL/FRS terminology, and `@*.student.pens.ac.id` demo accounts under prototype working name **Selasar PENS**.

## Brand Commitments

- **Visual world & palette (user-pinned redesign):** Full Playful **Doodle Art Web Design** in a **Classic Campus Sketchbook** palette — warm dot-grid sketchbook paper (`#FDFBF4`), bold black ink outlines (`#16161A`) with tactile offset sketch shadows, organic asymmetric card silhouettes, margin doodles & stickers, and playful highlighter accents in yellow (`#FFE14D`), marker blue (`#2D6BFF`), and highlighter pink (`#D62868` / `#FFD9E7`).
- **Bootstrap non-default rule:** Must never look like stock Bootstrap (`#0d6efd`, default shadows, generic cards).

## Evidence on Hand

- Product Requirements Document: `d:\Downloads\PRD Forum Diskusi Online untuk Mahasiswa.md`
- No pre-existing visual assets or real campus datasets; all sample students, threads, comments, categories, and reports are authored as realistic Indonesian university demonstration data (clearly treated as prototype seed data).

## Product Principles

1. **Structured over ephemeral:** Organize discussions by faculty, course, tags, and solved state so answers stay findable.
2. **Clarity in daily academic work:** Students scan, filter, read long explanations, and write replies quickly across desktop and mobile.
3. **Earned trust through status:** Make solved threads, Best Answers, pinned campus announcements, and locked states unmistakable at a glance.
4. **Honest static prototype:** Persist actions reliably in `localStorage`, provide easy role switching / demo accounts and reset/export tools, and escape all user input.

## Accessibility & Inclusion

- Meet WCAG AA contrast (≥4.5:1 body text, ≥3:1 large text/UI components) in both light and dark themes.
- Full keyboard navigation, visible focus states, semantic landmarks, proper `alt` and `aria-*` attributes.
