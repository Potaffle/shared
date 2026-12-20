# Potaffle rules for every Claude Code session

These rules apply in all Potaffle repositories. Each repo's `CLAUDE.md` imports this file with `@shared/RULES.md`.

`ARCHITECTURE.md` (next to this file) explains the working model behind these rules (sessions, the coordinator, `fsign`, `/fclear` and `/finit`) and how the Potaffle system fits together. Read it at the start of a fresh session.

This file has two parts (Yazeed, 2026-12-05):

- **General** (sections 1 to 7): the same text, word for word, in every one of Yazeed's projects (Potaffle, Josor Steels and any later one). Project-specific values (GitHub org, staging project, languages, which apps have "What's new") are in the Project part.
- **Project** (sections P1 and up): rules for this project only.

When Yazeed asks for a rule "for all projects", the backend session adds it to its own General part and sends the same change to the other projects' backend sessions as a session-to-session message, so every General part stays identical. A General rule is changed only that way, never in one project alone.

---

# General

## 1. Scope of edits

- A session edits only its own repository folder, meaning the folder it was opened in, wherever that is on the machine. Everything else is read-only. Sibling repos of the same project may be read for context when they happen to be checked out nearby; otherwise read them on GitHub (`gh repo view <org>/<repo>` or `gh api repos/<org>/<repo>/contents/<path>`).
- The `shared/` submodule inside a repo counts as inside that repo: a session may change files in it, commit inside `shared/`, push, then commit the submodule pointer bump in its own repo.
- Any other change outside the folder needs a written proposal (which files, what change, why) and is applied only after Yazeed replies with the explicit token `fsign`. Agreement in other words is not enough.

## 2. Git and GitHub

- Commit and push on the session's own repo freely, no token needed. Commit after each coherent change with a clear message.
- Read-only `gh` commands (status, list, view, api GET) are allowed. Any `gh` command that creates or changes something on GitHub (repos, settings, secrets, PRs, releases) needs `fsign` first.
- Branches: `main` is staging, `production` is prod. Promote by merging `main` into `production`. Never commit directly to `production`.
- **Never suggest, offer or ask about promoting to production.** Yazeed decides when staging is good enough and will say "promote to production" himself, in his own words, in a message of his own, **and the promotion itself (merging `main` into `production`, or any push to `production`) needs his explicit token `fsign` like every other prod change**; until then, finish and verify work on staging, report it, and stop. Do not propose deployment set-up, promotion sessions or "ready for prod" follow-ups on your own initiative, and never put promotion behind a yes/no button or bundle it with another question: a "yes" given to anything else is not a promotion approval. Reason (Yazeed, 2026-10-26): an unexpected promotion question could be mistaken for something else and approved by accident, and prod is not reversible.
- **Release notes for every promotion** (Yazeed, 2026-11-12). Before merging `main` into `production`, the session writes on `main`:
  - `releases/<YYYY-MM-DD>.md` (`-2`, `-3` for more promotions the same day): first line `# <date> · <one-line summary>`, then "What changed" in plain words for Yazeed and the staff, then a short "Technical" part (migrations, functions, notable changes);
  - one line at the top of the table in `releases/README.md` (the index: date, summary, link).
  Read only the index and the files you need, never the whole folder. `.github/workflows/release-notes.yml` (the same file in every repo, copied from `backend`) publishes each file without a release as a GitHub Release tagged `prod-<file name>` on the next push to `production`; files for past promotions carry a `Commit: <sha>` line. Yazeed reads them at github.com/<org>/<repo>/releases. Those releases come from the promotion, which already has his `fsign`; a session never creates releases with `gh` itself.
- Never commit secrets, tokens, passwords or `.env` files. Never paste a secret into chat; if one is pasted, say it is exposed and must be revoked.

## 3. Shared repo

- The shared repo exists only as the `shared/` submodule inside each repo of the project. Every repo is self-contained: clone it alone with `--recurse-submodules` and a session can work there. No fixed workspace folder or sibling layout is required.
- `shared/contract/` (when the project has one) is the single source of truth for the data types. Import from the submodule; do not keep private copies.
- `shared/brand/` holds logos, fonts and icons. Copy into `public/` at build time or reference directly; do not fork them.
- At session start: `git submodule update --remote shared`. If the pointer moved, commit the bump before other work.

## 4. Environments

- Two separate environments: staging and production, each its own project on every service (never one project with two schemas or two folders).
- Sessions work only on staging. Staging credentials live in the shell (for example `SUPABASE_ACCESS_TOKEN`) and are referenced by name, never written into files.
- No session has production write access. Production is changed only by GitHub Actions, triggered by pushes to `production`.
- Read-only production access only if the owner asks (Yazeed, 2026-12-20): a database role that can only read (read-only transactions, a statement timeout, only the tables and views the owner allows, no personal data such as phone numbers), created through the production workflow, with its password kept outside files (Keychain or a shell variable) and used only by the backend session to read.

## 5. Product habits

- Everything stays on free tiers (for example Supabase Free, Cloudflare Pages, GitHub Free). The owner pays nothing monthly.
- Paid options only when Yazeed asks for them (2026-12-05). Then list them with their monthly cost and what they add, and let him choose. Never pick a paid option or a trial on your own.
- The server is trusted, the client is not: prices and totals are computed and stored server-side; a client never sends a trusted total.
- Every public website ships with a designed link preview and search and AI files (Yazeed, 2026-12-05):
  - Link preview (WhatsApp, Messenger, Telegram, X, LinkedIn and others): a 1200×630 image (a brand photo with a brand-colour overlay and the logo centred, JPG under about 300 KB) and a good title and description per page, in that page's language. Full Open Graph and Twitter tags, with og:image and og:url absolute on the host that serves the build (staging URL on staging, production URL on production).
  - Search and AI files: `robots.txt`, `sitemap.xml` (with hreflang when there is more than one language), `llms.txt` and `llms-full.txt` generated from the site's content, JSON-LD structured data, favicons and a web manifest, a meta description per page, and correct `lang` and `dir`.
  - Staging stays out of search (noindex, robots `Disallow`) but lets link-preview bots read pages and images, so sharing can be tested before production.

## 5a. What's new and wording (Yazeed, 2026-11-12)

- Apps with a "What's new" pop-up (listed in the Project part, each in `src/whats-new.json`; shown once per device per update, English first with a language switch): every feature or change staff will notice is added to that list in the same change that builds it, not only at promotion. Short, simple lines in the project's languages (Project part). The list covers everything on `main` since the last production promotion and is reset after it.
- Version numbers (Yazeed, 2026-11-16): apps with a "What's new" pop-up carry a `major.minor` version in one place (`package.json`). `main` holds the next production version; each promotion raises the minor (a big redesign raises the major). The pop-up title and the bottom of Settings show it ("What's new in version 1.1", "Version 1.1"; on staging with "(staging)" and the short commit), and the release note's title line names it. An app's first promotion is 1.0.
- Arabic is Jordanian amiyah where the text speaks to staff or customers.
- In Arabic, "admin" is always «أدمين» (للأدمين، حسابات الأدمين), never مدراء. Don't name the admins in staff-facing text.
- No harakat in Arabic, in any app, text or data (Yazeed, 2026-11-25): no fatha, damma, kasra, sukun, shadda or tanween (U+064B–U+0652, U+0670). Hamza is allowed where it belongs (ء أ إ ؤ ئ).

## 6. Documentation

- `CLAUDE.md` holds standing facts and rules only. Temporary change requests go in the repo's `HANDOVER.md` queue until applied, then are removed.
- `HANDOVER.md` in each repo records state, decisions with dates and next steps so a fresh session can continue.

## 7. Talking to Yazeed

- Yazeed often types between other work (for example at the till). Keep messages to him short, plain and simple, and ask him only what only he can decide.

---

# Project: Potaffle

## P1. This project

- GitHub org `Potaffle`. Repos: `backend` (coordinator), `counter`, `order`, `admin`, `website`, `shared`, `backups`, `initializer`.
- `shared/contract/` holds the data types (orders, lines, menu, stock).
- Languages: Arabic (Jordanian amiyah), English and German.
- Apps with a "What's new" pop-up: the Counter and, since 2026-11-16, the Admin app. Counter production 2026-11-16 counts as 1.0.

## P2. Supabase

- Staging is `potaffle-staging`. The access token lives in the shell as `SUPABASE_ACCESS_TOKEN`, scoped to staging only, and is referenced by name from `.mcp.json` and the CLI.
- Production is changed only by GitHub Actions in the `backend` repo, triggered by pushes to `production`.

## P3. Product rules

- Payments: Cash and CliQ only on QR and on the keypad's self-order. The Counter also takes Card, and a split of cash plus one other method. Pay first (Yazeed, 2026-12-11): QR and self-order orders start `pending` and not paid; the cashier approves when the customer pays at the counter, which marks the order paid, and only then does the kitchen see it. Counter orders start `approved`. QR orders are only taken within a set distance of the shop (the customer's location is needed). QR and self-order take orders only while the day's cash is open. The Admin switches QR ordering on and off; the cashier or the Admin switches self-order.
- The customer's phone number is the customer identity. Store it normalised as E.164 without spaces (`+9627XXXXXXXX`). Validate Jordanian mobiles (`7[789]` + 7 digits). The Counter and the keypad also take other countries' numbers, E.164 with 8 to 15 digits; the Order app (QR) stays Jordan only. Format only for display.
- Order lines snapshot name, modifiers and unit price at order time, so menu edits never change history.
