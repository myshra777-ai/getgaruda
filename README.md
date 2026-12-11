# getgaruda.in

The website for [Garuda](https://github.com/myshra777-ai/garuda), live at **https://getgaruda.in**.

Garuda checks every change your AI coding assistant makes against your system and your team's rules, before and after the edit. The engine, docs and issues live in the main repository: [myshra777-ai/garuda](https://github.com/myshra777-ai/garuda).

## What's here

| Path | What it is |
| :--- | :--- |
| `index.html` | Homepage (existing self-contained styles and script, product lab navigation) |
| `demo.html`, `use-cases.html` | Local fictional dashboard and eight interactive scenarios |
| `platform.html`, `vision.html` | Interactive product architecture and continuity |
| `benchmarks.html` | Dated, scoped results with research access request |
| `docs.html`, `pricing.html`, `request.html` | Documentation hub, published price models and email-based quote/evidence request |
| `experience.js`, `experience.css` | Dependency-free interaction and visual styles |
| `experience-data.json`, `experience.test.cjs` | Fixture source and Node state-machine tests |
| `WEBSITE_BLUEPRINT.md` | Information architecture, launch plan, evidence boundaries |
| `img/` | Logo mark, favicon and the social preview image |
| `journal/` | Engineering notes, test ledger, and release notes with independent RSS feeds |
| `CNAME` | Custom domain for GitHub Pages. Don't delete it |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

There is no build step. GitHub Pages serves the `main` branch as it is.

## Changing the site

1. Work on a branch and open a pull request; main is the live deployment source.
2. Run `node --test experience.test.cjs` (Node 18+), then `python3 -m http.server 8000` and open `http://localhost:8000`.
3. Review homepage, mock actions, mobile navigation, all charts and links. Merge only after approval.

The product lab is fictional and has no live backend. Quote and evidence request forms prepare an email for the visitor to send; no server-side collection or automatic access is implemented. Vendor pricing checked 11 December 2026 must be refreshed before launch. Final fresh-corpus benchmark results must be added only after the matched runs and release verification; keep full research records separately. See [website blueprint](WEBSITE_BLUEPRINT.md). If fixture data changes, update the embedded DATA in experience.js and run the matching-data test.

Two settings near the top of the page's `<script>` control the contact buttons:

- `CALL_URL`: a booking link (Cal.com or Google Calendar) for every "Book a demo" button. Empty sends an email instead.
- `WHATSAPP`: a WhatsApp business number, digits only, with country code. Empty makes "Ask us" open LinkedIn.

## Contact

- Questions and demos: contact@getgaruda.in
- Help using Garuda: support@getgaruda.in
- Security reports: see [SECURITY.md](https://github.com/myshra777-ai/garuda/blob/main/SECURITY.md) in the main repository

Site content © 2026 Garuda. The Garuda engine is open source under Apache-2.0.

## Maintaining the journal

- Add each dated weekly edition under `journal/`, then link it from `journal/index.html` and prepend it to `journal/engineering.xml` with a permanent link and the publication date.
- Add dated test completion entries and explicit corrections to `journal/tests.html`. Preserve original results and include revisions, fixtures/method, observed outcomes, known limitations, and public verification links. Do not promote private logs or unverified numbers.
- Add only published tags to `journal/releases.html` and `journal/releases.xml`; keep stable and candidate builds clearly distinct. Link the official release, tested platform/upgrade scope when available, and relevant caveats. Do not publish a release to create a newsletter issue.
- Run `node --test experience.test.cjs journal.test.cjs` and preview the homepage, Research → Journal, and both feeds before requesting review. Do not collect emails without an approved opt-in provider, consent language, and unsubscribe flow.
