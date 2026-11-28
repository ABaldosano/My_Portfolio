# SEO Audit Fixes Plan (2026-11-29)

Source: arthurr-seo-audit-report (Screaming Frog 25.2, PageSpeed mobile) of https://www.arthurr.gt.tc/. Do not edit the dated report. Re-measure after deploy and record new numbers here.

## 1. Findings and fixes

| # | Finding | Fix | Status |
|---|---------|-----|--------|
| 1 | contact.html has no H1 | `<h2 class="contact-page-title">` became `<h1 ...>` | Done |
| 2 | 5 titles over 60 characters | index 47, certifications 54, contact 55, featured 44, projects 56 | Done |
| 3 | 5 meta descriptions over 155 | articles 140, certifications 141, contact 150, projects 146, research 153 | Done |
| 4 | LCP is the hero paragraph, delayed by an opacity 0 fade | `.hero-desc` uses a transform-only `riseIn` animation | Done |
| 5 | 6.8 MB page weight, TBT 6,790 ms (Pyodide loads eagerly) | `docs/patches/lazy-pyodide.patch` | Owner applies |
| 6 | External PDF link may 404 | Check, then fix if needed (section 5) | Owner checks |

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
| H1 missing | 1 page | |
| Titles over 60 | 5 | |
| Metas over 155 | 5 | |
| Page weight (mobile) | 6.8 MB | |
| TBT (mobile) | 6,790 ms | |
| LCP element | hero paragraph | |
