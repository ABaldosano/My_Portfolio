# SEO Audit Fixes Plan (2026-11-29)

Source: arthurr-seo-audit-report (Screaming Frog 25.2, PageSpeed mobile) of https://www.arthurr.gt.tc/. Do not edit the dated report. Re-measure after deploy and record new numbers here.

## 1. Findings and fixes

| # | Finding | Fix | Status |
|---|---------|-----|--------|
| 1 | contact.html has no H1 | `<h2 class="contact-page-title">` became `<h1 ...>` | Done |
| 2 | 5 titles over 60 characters | index 47, certifications 54, contact 55, featured 44, projects 56 | Done |
| 3 | 5 meta descriptions over 155 | articles 140, certifications 141, contact 150, projects 146, research 153 | Done |
| 4 | LCP is the hero paragraph, delayed by an opacity 0 fade | `.hero-desc` uses a transform-only `riseIn` animation | Done |
| 5 | 6.8 MB page weight, TBT 6,790 ms (Pyodide loads eagerly) | `docs/patches/lazy-pyodide.patch` | Done |
| 6 | External PDF link may 404 | Check, then fix if needed (section 5) | Done (PDF was 404, now DOI link) |
| 7 | Chat toggle button has no accessible name (Accessibility 95, Agentic 1/2) | `aria-label` added in index.html | Done, verified: Accessibility 100, Agentic Browsing 2/2 |
| 8 | Cover images larger than displayed (est 136 KiB) | neuralgrid.webp and atlas-cover.webp resized to 1214x910 (about 33 KiB saved together) | Done, verified: image delivery savings 136 KiB to 102 KiB |

## 2. Files changed by the agent

index.html, pages/articles.html, pages/certifications.html, pages/contact.html, pages/featured.html, pages/projects.html, pages/research.html, assets/css/global.css, docs/steps.md, docs/plan.md, docs/seo-fixes-plan.md, docs/patches/lazy-pyodide.patch (new).
Not touched: assets/js/compiler.js (protected).

## 3. Owner steps (Windows, from the repo root)

1. Extract: `tar -xf "%USERPROFILE%\Downloads\repository.zip"`
2. Review: `git status` then `git diff --stat`
3. Apply the patch: `git apply --ignore-whitespace docs\patches\lazy-pyodide.patch`
4. Look at the home page locally: the Python editor should say "loading..." only after you scroll to it or click it.
5. Commit and push:
   `git add -A`
   `git commit -m "SEO audit fixes: H1, titles, metas, hero LCP, lazy Pyodide"`
   `git push`
6. Wait for deploy, then re-run Screaming Frog, Lighthouse and PageSpeed (mobile). Record numbers in section 6.

## 4. Lazy Pyodide behavior

Pyodide starts when the editor comes within 300px of the viewport, when the editor is focused, or after 15 seconds as a fallback. Browsers without IntersectionObserver start it immediately. initPyodide() is memoized, so there is never a double load. Revert with `git apply -R --ignore-whitespace docs\patches\lazy-pyodide.patch` if anything looks wrong.

## 5. Zenodo PDF link (unverified)

research.html: DOI link uses record 20751867, "Download PDF" uses record 20725146. Check:
`curl -I "https://zenodo.org/records/20725146/files/baldosano-et-al-2024-narrative-study-adenomyosis.pdf?download=1"`
If the result is not 200, point "Download PDF" to `https://doi.org/10.5281/zenodo.20751867` (or remove the button). Do this by hand or with a planner session. Not changed here.

## 6. Re-measure after deploy (fill in)

| Metric | Before | After |
|--------|--------|-------|
| H1 missing | 1 page | 0 pages (Screaming Frog) |
| Titles over 60 | 5 | 0 (Screaming Frog) |
| Metas over 155 | 5 | 0 (Screaming Frog) |
| Page weight (mobile) | 6.8 MB | total not measured (Lighthouse total byte weight not captured). Visible parts: 1st party 267 KiB, Google Tag Manager 298 KiB, Google Fonts 112 KiB. No Pyodide request in the dependency tree |
| TBT (mobile) | 6,790 ms | 40 ms (PageSpeed mobile, 3:28 PM, after C-22 fixes; earlier runs 30 to 80 ms) |
| LCP element | hero paragraph | hero paragraph (`p.hero-desc`). LCP 3.2 s at 3:28 PM; it varied between runs (0.9 s at 3:19 PM, 3.2 to 3.3 s at other times), so treat the 0.9 s run as an outlier. Breakdown seen: TTFB 10 ms, element render delay about 1,400 to 1,500 ms |


## Universal Prompt

You are working on my portfolio repo (attached repository.zip). Extract it and work inside it.

STRICT RULES
1. RETURN THE WHOLE REPO AS repository.zip FIRST. As soon as this step's edits are in place, build the zip of the entire repo and return it before doing anything else, including checks. Prioritize returning the zip over everything.
   Exclude: .git, node_modules, worker/, .env, *.log, .DS_Store. Keep docs/. The zip must stay under 30 MB.
2. If you change anything after returning the zip, return another full repository.zip.
3. If you are running low on tokens, stop, tick only the finished boxes in docs/steps.md, put a short HANDOFF note at the bottom of docs/steps.md (what is done, what is next, anything half-edited), and return the zip with that file included. Handoffs live in the file, not in chat.
4. DO NOT WRITE TESTS. No test files, no test frameworks, no test scripts. Verify only with the single search commands given in the step.
5. Conserve tokens. Read only the files and ranges the step names. Search by string, not by line number. After the zip, reply with a list of modified files with their paths and nothing else.
6. Copy comes from docs/plan.md. Do not invent facts, numbers, awards, metrics, or claims. If something is missing, leave the existing text and list it in your reply.
7. Style: no em dashes, no en dashes, no emojis, no gradients, no decorative additions. Use commas, colons, or "to". Match the existing code style, tokens (var(--gold), var(--muted), etc.), and class names. Do not add dependencies.
8. Do not touch: assets/js/compiler.js, assets/js/consent-*.js, assets/js/functions.js, assets/css/chatbot.css, assets/css/compiler.css, assets/css/consent.css, tools/, .gitignore, CNAME. If a fix needs one of these files, write a patch under docs/patches/ instead and tell me.
9. Preserve each file's line endings (compiler.js is CRLF). Edit files with exact-match replacements and confirm each replacement matched exactly once.
10. Read the corrections list in docs/steps.md (C-1 onward) before editing. Do not undo any correction.

START
1. Read docs/steps.md (status board, corrections, HANDOFF at the bottom) and docs/plan.md only where the step points.
2. If a HANDOFF note exists, continue from it. Otherwise do the step named below.
3. When the step is done, tick its box in docs/steps.md, add a correction line (C-n, with date) for any decision or deviation, return repository.zip, then list modified files.

STEP TO DO NOW: <write the step id here, for example "the next unticked agent step", or "E-06 Zenodo link: apply the prepared fix in docs/seo-fixes-plan.md section 5 after I confirm the curl result">
