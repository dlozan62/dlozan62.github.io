# Delivery metrics for the DineCheck portal (Sprints 1–4, Sprint 5 for reference)

Repository `dlozan62/dlozan62.github.io`. Data pulled Dec 1, 2026 from the GitHub REST API (Actions run log: 243 runs; Deployments: 192 records; pulls: 9) and `git log origin/main` (154 commits). All times Mountain (MDT through Oct 31, MST from Nov 1).

## Method

- **Sprint windows** (calendar dates of the live time; the instructor's due dates are Sep 21, Oct 5, Oct 19, Nov 2, Nov 16 at 11:59 PM): Sprint 1 Sep 10–21 (12 days, repo created Sep 10), Sprint 2 Sep 22–Oct 5, Sprint 3 Oct 6–19, Sprint 4 Oct 20–Nov 3 (15 days: it starts the day after the Sprint 3 deadline and includes the two Nov 3 publishes that put the Sprint 4 page and its homepage link live), Sprint 5 Nov 4–16 (13 days).
- **Publish** = one push to `main` with at least one successful deploy run (GitHub's `pages build and deployment`, or the Actions workflow `Build and deploy site` / `Validate and publish DineCheck`). Live time = completion time of the earliest successful run. 116 publishes. Cross-check: every publish SHA has a record in the Deployments API; the one Deployments SHA with no publish (`c164492`, Oct 5 22:15) had no successful run.
- **Deployment frequency** = publishes in the window ÷ days × 7.
- **Change lead time** = for every non-merge commit now in `main` (138), author time → live time of the first publish whose commit contains it (git ancestry). Reported as the median, and the longest. PR commits include the wait for the merge.
- **Change fail rate** = publishes that a later publish restored, reverted or explicitly fixed, or where the site validator failed, ÷ publishes in the window. Judgment from commit messages and diffs; each case is listed below.
- **Rework rate** = publishes that were unplanned fixes (Fix / Restore / Revert / reset) ÷ publishes. Judgment; each is listed below.
- **Recovery time** = failed publish live → fixing publish live. The repo has no issues or incident log, so "noticed" time does not exist: these are upper bounds of the Session 15 definition.

## Results

| Metric | Sprint 1 | Sprint 2 | Sprint 3 | Sprint 4 | Sprint 5 (reference) |
|---|---|---|---|---|---|
| Window (days) | 2026-09-10–2026-09-21 (12) | 2026-09-22–2026-10-05 (14) | 2026-10-06–2026-10-19 (14) | 2026-10-20–2026-11-03 (15) | 2026-11-04–2026-11-16 (13) |
| Publishes | 53 | 13 | 33 | 7 | 8 |
| Deployment frequency | 30.9/wk | 6.5/wk | 16.5/wk | 3.3/wk | 4.3/wk |
| Change lead time | median 0.8 min (n=58), longest 7123 min (4.9 d) | median 18.8 min (n=12), longest 91 min | median 0.7 min (n=34), longest 2 min | median 1.0 min (n=8), longest 27 min | median 10.9 min (n=24), longest 84 min |
| Change fail rate | 5/53 = 9% | 3/13 = 23% | 1/33 = 3% | 1/7 = 14% | 0/8 = 0% |
| Rework rate | 9/53 = 17% | 6/13 = 46% | 4/33 = 12% | 1/7 = 14% | 1/8 = 12.5% (see below) |
| Recovery time (broken live → fix live) | median 7 min, longest 12 (n=5) | median 6 min, longest 51 (n=3) | median 3 min, longest 3 (n=1) | median 30 min, longest 30 (n=1) | no failed publish |
| Validator failed but page still published | 5 | 2 | 0 | 0 | 0 |

The Delivery Dashboard names one decision per metric. Lead time, deployment frequency, and change fail rate share the error-budget rule. If either budget is exhausted, the next sprint publishes only through reviewed pull requests that pass the validator. If rework rate tops 30% in a sprint, the team adds a pre-publish link check (Sprint 2, at 46%, was the only sprint above that line). If a broken page stays live more than 30 minutes, the team reverts to the last good commit before fixing forward. Sprint 2’s 51-minute incident passed that line. Sprint 4’s incident lasted 30 minutes.

Sprint 5 rework: the only rework publish is `2656520` (PR #6, Nov 16 16:14 MST, "Portal final fixes"): a source-correction pass. No broken page, link or layout is identifiable in Sprint 5, so its change fail rate is 0.

## Failed publishes and recovery (strict)

| # | Failed publish | Live (MT) | Fixed by | Live (MT) | Recovery | Evidence |
|---|---|---|---|---|---|---|
| 1 | `effa40d` | Sep 15 15:02 | `857d6dd` | Sep 15 15:08 | 7 min | merge served wrong homepage; fix removed partner index.html |
| 2 | `15ee746` | Sep 15 13:14 | `b197bcb` | Sep 15 13:17 | 3 min | "Restore website to commit 7097a3c" |
| 3 | `8e04014` | Sep 15 16:04 | `6a7d6d6` | Sep 15 16:07 | 4 min | "Fix sprint 1 spacing" |
| 4 | `ed79f7e` | Sep 17 10:56 | `f3c9bc5` | Sep 17 11:08 | 12 min | validator FAILED on ed79f7e, 55c6c7e, b9fd815; passed at "Fix Sprint 1 page URL" |
| 5 | `f87507d` | Sep 17 11:17 | `45cdeff` | Sep 17 11:26 | 8 min | "Restore site to commit f3c9bc5" undid two layout fixes |
| 6 | `d5be6f5` | Sep 22 14:57 | `87cf070` | Sep 22 15:00 | 3 min | force-reset to 87cf070 and re-deploy |
| 7 | `746eb91` | Sep 29 15:34 | `59d19d0` | Sep 29 15:40 | 6 min | Revert "Publish Sprint 2 estimation work..." |
| 8 | `f8a39d8` | Oct 5 21:25 | `99d2a94` | Oct 5 22:16 | 51 min | validator FAILED on f8a39d8, 91e4af1, c164492; passed at 99d2a94 |
| 9 | `ecda8e0` | Oct 7 13:45 | `15c2a98` | Oct 7 13:48 | 3 min | "Restore the cleaner website design" |
| 10 | `4ef41e6` | Oct 20 12:35 | `6596c7b` | Oct 20 13:05 | 30 min | 4ef41e6 percent-encoded 17 Liquid hrefs (15 downloads + 2 nav) -> broken; fixed by "Fix Sprint 3 PDF downloads" |

Confirmed for the Sprint 4 incident with the Deployments API statuses: `4ef41e6` deployment 7207958125 success 18:35:03Z (12:35:03 MDT); `6596c7b` deployment 7208582702 success 19:05:06Z (13:05:06 MDT) = 30 min. The incident review on the page still says live recovery "must be confirmed from the deployment history"; this is that confirmation.

## Every publish

### Sprint 1

| SHA | Pushed (MT) | Live (MT) | Author | Message | Class |
|---|---|---|---|---|---|
| `8f31c2a` | Sep 10 15:59 | Sep 10 16:00 | dlozan62 | Initial commit |  |
| `40285cc` | Sep 10 16:05 | Sep 10 16:06 | dlozan62 | Create _config.yml |  |
| `a2e2dc7` | Sep 10 16:08 | Sep 10 16:08 | Salvador Rodarte | Update README for first deployment |  |
| `475f79f` | Sep 10 16:08 | Sep 10 16:09 | dlozan62 | Add theme and title to Jekyll configuration |  |
| `a0e919d` | Sep 10 18:06 | Sep 10 18:07 | zcarrejo03 | Move website files to repository root |  |
| `bdf2f44` | Sep 14 08:49 | Sep 14 08:50 | Salvador Rodarte | Replace placeholder with Salvador Rodarte details |  |
| `8cf2dbe` | Sep 14 08:51 | Sep 14 08:52 | Salvador Rodarte | Fix role capitalization and punctuation in index.html |  |
| `028a80b` | Sep 14 14:00 | Sep 14 14:01 | zcarrejo03 | Add PDF |  |
| `7097a3c` | Sep 15 10:42 | Sep 15 10:42 | zcarrejo03 | Cleaner page |  |
| `c83d4e7` | Sep 15 10:50 | Sep 15 10:50 | zcarrejo03 | Cleaner page again |  |
| `2416b98` | Sep 15 10:51 | Sep 15 10:52 | zcarrejo03 | Clean CSS page |  |
| `450c04c` | Sep 15 10:54 | Sep 15 10:55 | Daniel | Mergeranch 'main' of https://github.com/dlozan62/dlozan62.github.io |  |
| `0300802` | Sep 15 13:11 | Sep 15 13:12 | zcarrejo03 | Cleaner page again |  |
| `15ee746` | Sep 15 13:13 | Sep 15 13:14 | zcarrejo03 | Cleaner page again 2 | FAILED |
| `b197bcb` | Sep 15 13:16 | Sep 15 13:17 | zcarrejo03 | Restore website to commit 7097a3c | rework |
| `8182df5` | Sep 15 13:20 | Sep 15 13:21 | zcarrejo03 | Cleaner page again 2 |  |
| `0b69e00` | Sep 15 13:23 | Sep 15 13:23 | zcarrejo03 | Cleaner page again 2 |  |
| `6a852e7` | Sep 15 13:32 | Sep 15 13:33 | zcarrejo03 | yooo |  |
| `88364a1` | Sep 15 13:35 | Sep 15 13:36 | zcarrejo03 | deleted non needed code |  |
| `1697fe5` | Sep 15 13:40 | Sep 15 13:41 | zcarrejo03 | deleted / after the numbers |  |
| `ac0c91f` | Sep 15 13:44 | Sep 15 13:44 | zcarrejo03 | making code eaiser to understand |  |
| `3889bce` | Sep 15 13:44 | Sep 15 13:45 | zcarrejo03 | deleted / after the numbers |  |
| `8b1791a` | Sep 15 13:50 | Sep 15 13:50 | zcarrejo03 | Added a button for read more |  |
| `effa40d` | Sep 15 15:01 | Sep 15 15:02 | Salvador Rodarte | Merge branch 'build/sarodarte2' into main. | FAILED |
| `857d6dd` | Sep 15 15:08 | Sep 15 15:08 | Salvador Rodarte | Remove partner index.html so GitHub Pages serves the Jekyll homepage. | rework |
| `6df5a73` | Sep 15 15:12 | Sep 15 15:13 | zcarrejo03 | Added Zachs bio |  |
| `9333bc5` | Sep 15 15:17 | Sep 15 15:18 | Salvador Rodarte | Merge branch 'main' of https://github.com/dlozan62/dlozan62.github.io |  |
| `d3d4786` | Sep 15 15:22 | Sep 15 15:23 | Salvador Rodarte | Added Salvador Bio's. |  |
| `274b2d2` | Sep 15 15:34 | Sep 15 15:35 | zcarrejo03 | Make homepage image smaller |  |
| `074dc69` | Sep 15 15:58 | Sep 15 15:58 | Salvador Rodarte | Rebase to HTML and CSS |  |
| `8e04014` | Sep 15 16:03 | Sep 15 16:04 | Salvador Rodarte | Update sprint-1.html | FAILED |
| `6a7d6d6` | Sep 15 16:06 | Sep 15 16:07 | zcarrejo03 | Fix sprint 1 spacing | rework |
| `0d9f1a5` | Sep 16 10:30 | Sep 16 10:30 | Salvador Rodarte | Merge branch 'main' of https://github.com/dlozan62/dlozan62.github.io | validator failed |
| `954d3e6` | Sep 17 09:09 | Sep 17 09:10 | Salvador Rodarte | Add sprint accordion and site favicon | validator failed |
| `f802252` | Sep 17 09:21 | Sep 17 09:21 | Salvador Rodarte | Update README.md | rework |
| `3cf6eba` | Sep 17 09:30 | Sep 17 09:30 | Salvador Rodarte | Add Salvador Rodarte portrait to About page |  |
| `ed79f7e` | Sep 17 10:55 | Sep 17 10:56 | zcarrejo03 | Update Sprint 1 page | FAILED, validator failed |
| `55c6c7e` | Sep 17 11:00 | Sep 17 11:01 | zcarrejo03 | Add Zachary profile picture and improve team page | validator failed |
| `b9fd815` | Sep 17 11:06 | Sep 17 11:07 | zcarrejo03 | Fix Sprint 1 page layout and formatting | rework, validator failed |
| `f3c9bc5` | Sep 17 11:07 | Sep 17 11:08 | zcarrejo03 | Fix Sprint 1 page URL | rework |
| `f87507d` | Sep 17 11:17 | Sep 17 11:17 | zcarrejo03 | Fix home page spacing and disclosure layout | FAILED, rework |
| `61a6241` | Sep 17 11:23 | Sep 17 11:23 | zcarrejo03 | Fix AI disclosure spacing | rework |
| `45cdeff` | Sep 17 11:25 | Sep 17 11:26 | zcarrejo03 | Restore site to commit f3c9bc5 | rework |
| `26fce6c` | Sep 18 14:09 | Sep 18 14:10 | dlozan62 | Revise Daniel Lozano's profile information |  |
| `26fce6c` | Sep 18 14:10 | Sep 18 14:10 | dlozan62 | Revise Daniel Lozano's profile information |  |
| `fac5c09` | Sep 18 14:54 | Sep 18 14:54 | dlozan62 | Add files via upload |  |
| `4aa78f6` | Sep 18 15:11 | Sep 18 15:11 | dlozan62 | Add profile image for team member three |  |
| `bb4171e` | Sep 20 08:19 | Sep 20 08:19 | Jacob Ordonez | Add Jacob's photo, bio, and project role |  |
| `cca14a9` | Sep 21 22:40 | Sep 21 22:40 | Salvador Rodarte | Publish Sprint 2 research |  |
| `483d53a` | Sep 21 22:46 | Sep 21 22:47 | Salvador Rodarte | Revise Sprint 2 text and headings |  |
| `de2514c` | Sep 21 22:52 | Sep 21 22:52 | Salvador Rodarte | Revise website text and headings |  |
| `074ec33` | Sep 21 23:17 | Sep 21 23:18 | Salvador Rodarte | Update project charter and webpage |  |
| `a27b593` | Sep 21 23:30 | Sep 21 23:30 | Salvador Rodarte | Update Sprint 2 project charter download and page copy. |  |

### Sprint 2

| SHA | Pushed (MT) | Live (MT) | Author | Message | Class |
|---|---|---|---|---|---|
| `87cf070` | Sep 22 13:11 | Sep 22 13:12 | zcarrejo03 | Remove team photo placeholder from About page | rework |
| `d5be6f5` | Sep 22 14:57 | Sep 22 14:57 | zcarrejo03 | Improve team and AI disclosure sections | FAILED |
| `87cf070` | Sep 22 14:59 | Sep 22 15:00 | zcarrejo03 | Remove team photo placeholder from About page | rework |
| `95721f7` | Sep 24 13:40 | Sep 24 13:41 | Salvador Rodarte | Update Sprint 1 research and project site |  |
| `e424206` | Sep 28 09:49 | Sep 28 09:50 | Salvador Rodarte | Link original Team 10 estimation starter PDF |  |
| `746eb91` | Sep 29 15:33 | Sep 29 15:34 | Salvador Rodarte | Publish Sprint 2 estimation work and matching PDFs | FAILED |
| `59d19d0` | Sep 29 15:40 | Sep 29 15:40 | Salvador Rodarte | Revert "Publish Sprint 2 estimation work and matching PDFs" | rework |
| `f8a39d8` | Oct 5 21:24 | Oct 5 21:25 | Salvador Rodarte | Publish Sprint 2 for DineCheck | FAILED, validator failed |
| `91e4af1` | Oct 5 21:57 | Oct 5 21:58 | Jacob Ordonez | Update Jacob contribution statement | validator failed |
| `99d2a94` | Oct 5 22:15 | Oct 5 22:16 | Salvador Rodarte | Add Sprint 2 PDFs converted from the team's Word documents | rework |
| `9fb614d` | Oct 5 22:17 | Oct 5 22:17 | dlozan62 | Fix formatting in AI use section of sprint-1.html | rework |
| `89193e2` | Oct 5 22:52 | Oct 5 22:53 | dlozan62 | Fix formatting in AI use section of sprint-1.html | rework |
| `f40613d` | Oct 5 23:29 | Oct 5 23:29 | Salvador Rodarte | Replace the Sprint 2 ROI analysis with the one-page budget and refresh |  |

### Sprint 3

| SHA | Pushed (MT) | Live (MT) | Author | Message | Class |
|---|---|---|---|---|---|
| `16f4b68` | Oct 6 15:40 | Oct 6 15:41 | zcarrejo03 | changed % |  |
| `0e84c32` | Oct 6 15:42 | Oct 6 15:43 | zcarrejo03 | changed % |  |
| `dd0a388` | Oct 6 16:11 | Oct 6 16:11 | zcarrejo03 | Clean up DineCheck website design |  |
| `945949e` | Oct 7 13:42 | Oct 7 13:43 | zcarrejo03 | Improve report navigation, summaries, budget charts, and mobile layout |  |
| `ecda8e0` | Oct 7 13:44 | Oct 7 13:45 | zcarrejo03 | Apply website improvements to the correct folder | FAILED, rework |
| `15c2a98` | Oct 7 13:47 | Oct 7 13:48 | zcarrejo03 | Restore the cleaner website design | rework |
| `7c65be7` | Oct 7 14:18 | Oct 7 14:18 | zcarrejo03 | Rebuild DineCheck with a consistent professional design |  |
| `d17359e` | Oct 8 15:25 | Oct 8 15:26 | zcarrejo03 | fix ai disclousre | rework |
| `65d49e1` | Oct 8 15:52 | Oct 8 15:53 | zcarrejo03 | Improve DineCheck website and add interactive concept demo |  |
| `8ab24ef` | Oct 13 12:54 | Oct 13 12:54 | zcarrejo03 | Add Sprint 3 interviews and PDF download |  |
| `4c3bed2` | Oct 13 12:57 | Oct 13 12:58 | zcarrejo03 | Add Sprint 3 interviews and PDF download |  |
| `4a95f55` | Oct 13 12:59 | Oct 13 13:00 | zcarrejo03 | Add Sprint 2 completed sign |  |
| `e775748` | Oct 13 13:00 | Oct 13 13:01 | zcarrejo03 | Add Sprint 2 completed sign |  |
| `4abbb3a` | Oct 13 13:03 | Oct 13 13:04 | zcarrejo03 | moved the page to spriny 3 |  |
| `a0d230e` | Oct 13 13:07 | Oct 13 13:08 | zcarrejo03 | Add Sprint 3 homepage card |  |
| `0d33882` | Oct 13 13:10 | Oct 13 13:10 | zcarrejo03 | moved the page to spriny 3 |  |
| `f8e7fc4` | Oct 13 13:15 | Oct 13 13:16 | zcarrejo03 | Refine website color palette |  |
| `a93bc3d` | Oct 13 13:21 | Oct 13 13:21 | zcarrejo03 | deleted chat words |  |
| `317b5fd` | Oct 13 13:22 | Oct 13 13:23 | zcarrejo03 | Make Read Sprint 2 button white |  |
| `30f71e2` | Oct 13 20:02 | Oct 13 20:03 | zcarrejo03 | deleted chat words |  |
| `27ea9f7` | Oct 14 14:22 | Oct 14 14:23 | zcarrejo03 | Apply workflow replacement to website files |  |
| `885e379` | Oct 19 21:09 | Oct 19 21:10 | Zachary Carrejo | Merge pull request #2 from dlozan62/improve-document-navigation |  |
| `5a8ec71` | Oct 19 21:14 | Oct 19 21:14 | Zachary Carrejo | Merge pull request #3 from dlozan62/remove-concept-preview |  |
| `a13ead5` | Oct 19 21:30 | Oct 19 21:31 | Zachary Carrejo | Merge pull request #4 from dlozan62/add-sprint3-documents |  |
| `bc61c48` | Oct 19 21:35 | Oct 19 21:36 | zcarrejo03 | Improve Sprint 3 layout and site colors |  |
| `b95e209` | Oct 19 22:17 | Oct 19 22:17 | zcarrejo03 | Replace green theme with charcoal and gray |  |
| `28a8dbc` | Oct 19 22:19 | Oct 19 22:20 | zcarrejo03 | Remove old update package and shortcut |  |
| `9ef8c77` | Oct 19 22:23 | Oct 19 22:24 | zcarrejo03 | Add Sprint 3 evidence and synthesis documents |  |
| `f9cf05a` | Oct 19 22:26 | Oct 19 22:27 | zcarrejo03 | Organize interview notes by team member |  |
| `6d57743` | Oct 19 22:28 | Oct 19 22:28 | zcarrejo03 | Organize competitor analysis by team member |  |
| `83521e0` | Oct 19 22:31 | Oct 19 22:32 | zcarrejo03 | Group contradiction memos by team member |  |
| `abd07cc` | Oct 19 22:38 | Oct 19 22:39 | zcarrejo03 | Add dining photo to homepage |  |
| `d9f0c64` | Oct 19 22:45 | Oct 19 22:46 | zcarrejo03 | Fix site navigation and simplify student project wording | rework |

### Sprint 4

| SHA | Pushed (MT) | Live (MT) | Author | Message | Class |
|---|---|---|---|---|---|
| `2e4523e` | Oct 20 12:21 | Oct 20 12:22 | zcarrejo03 | Apply UTEP colors across the site |  |
| `e3fda18` | Oct 20 12:22 | Oct 20 12:23 | zcarrejo03 | Apply UTEP navy and orange theme |  |
| `d5418f1` | Oct 20 12:29 | Oct 20 12:29 | zcarrejo03 | Complete Sprint 3 research and document downloads |  |
| `4ef41e6` | Oct 20 12:34 | Oct 20 12:35 | zcarrejo03 | Improve Sprint 3 layout and navigation | FAILED |
| `6596c7b` | Oct 20 13:04 | Oct 20 13:05 | Salvador Rodarte | Fix Sprint 3 PDF downloads | rework |
| `6c6622b` | Nov 3 02:09 | Nov 3 02:10 | Jjake-08 | Merge pull request #5 from dlozan62/Jake |  |
| `7dc8876` | Nov 3 09:33 | Nov 3 09:33 | zcarrejo03 | Feature Sprint 4 on homepage and navigation |  |

### Sprint 5

| SHA | Pushed (MT) | Live (MT) | Author | Message | Class |
|---|---|---|---|---|---|
| `933ed79` | Nov 5 15:13 | Nov 5 15:13 | zcarrejo03 | Add improved DineCheck wireframe and Sprint 5 page |  |
| `d52e6b1` | Nov 5 15:23 | Nov 5 15:24 | zcarrejo03 | Add student dietary preferences and allergen filters |  |
| `9f30535` | Nov 12 18:05 | Nov 12 18:06 | zcarrejo03 | Clean up website and add document search |  |
| `2656520` | Nov 16 16:14 | Nov 16 16:14 | Salvador Rodarte | Merge pull request #6 from dlozan62/portal-final-fixes | rework |
| `9790ed5` | Nov 16 16:38 | Nov 16 16:38 | Salvador Rodarte | Merge pull request #7 from dlozan62/portal-final-fixes |  |
| `7aa3a09` | Nov 16 16:51 | Nov 16 16:51 | Salvador Rodarte | Merge pull request #8 from dlozan62/portal-final-fixes |  |
| `c9993ea` | Nov 16 17:41 | Nov 16 17:42 | zcarrejo03 | Refresh DineCheck with bold consistent campus styling |  |
| `aacc40d` | Nov 16 21:08 | Nov 16 21:09 | Jjake-08 | Merge pull request #9 from dlozan62/Jake |  |

## Lead time: commits behind the medians

Longest per sprint:

| Sprint | Commit | Authored | First publish containing it | Lead time | Message |
|---|---|---|---|---|---|
| Sprint 1 | `eec3914` | Sep 10 16:19 | `effa40d` Sep 15 15:02 | 7123.2 min | Create initial project homepage layout |
| Sprint 1 | `c4fd3d1` | Sep 10 17:46 | `a0e919d` Sep 10 18:07 | 20.2 min | Update site title and description |
| Sprint 1 | `5bb0e9a` | Sep 16 10:24 | `0d9f1a5` Sep 16 10:30 | 6.7 min | Simplify living project site and validate publishe |
| Sprint 2 | `f0b6eff` | Oct 5 21:22 | `89193e2` Oct 5 22:53 | 90.8 min | Publish Sprint 2 for DineCheck |
| Sprint 2 | `b7504bd` | Oct 5 21:43 | `89193e2` Oct 5 22:53 | 69.9 min | Add contribution and AI-use statement |
| Sprint 2 | `20b8016` | Oct 5 21:55 | `89193e2` Oct 5 22:53 | 57.3 min | Update Jacob contribution statement |
| Sprint 3 | `4499f99` | Oct 14 14:20 | `27ea9f7` Oct 14 14:23 | 2.2 min | Replace interactive demo with How it works page |
| Sprint 3 | `956846e` | Oct 19 21:08 | `885e379` Oct 19 21:10 | 2.1 min | Improve document navigation and mobile menu |
| Sprint 3 | `ffb0315` | Oct 19 21:13 | `5a8ec71` Oct 19 21:14 | 1.8 min | Remove homepage concept preview |
| Sprint 4 | `3f8fee7` | Nov 3 01:43 | `6c6622b` Nov 3 02:10 | 27.1 min | Add Sprint 4 page and supporting documents |
| Sprint 4 | `245cb99` | Nov 3 02:00 | `6c6622b` Nov 3 02:10 | 9.6 min | Finalize Sprint 4 page and update sprint index |
| Sprint 4 | `e3fda18` | Oct 20 12:22 | `e3fda18` Oct 20 12:23 | 1.3 min | Apply UTEP navy and orange theme |
| Sprint 5 | `04fbc16` | Nov 16 14:51 | `2656520` Nov 16 16:14 | 83.5 min | Remove Sprint 4 retrospective from public pages |
| Sprint 5 | `e9311d8` | Nov 16 14:59 | `2656520` Nov 16 16:14 | 75.1 min | Add Sprint 5 Figma placeholder, changelog, stateme |
| Sprint 5 | `7363efd` | Nov 16 15:02 | `2656520` Nov 16 16:14 | 72.2 min | Add Sprint 4 incident review, sketch image, roadma |

Notes: Sprint 1's 4.9-day maximum (`eec3914`, Sep 10 homepage layout) only reached a publish through the Sep 15 `effa40d` lineage after the history was rewritten; the Sprint 2 median is raised by the Oct 5 final-night batch that landed through the Jake branch merge (`89193e2`, 22:53).

## What cannot be measured, and the closest value

- **"Noticed" time for recovery** (all sprints): no issue tracker, incident log or chat record exists in the repo. Closest: broken-live → fix-live (above), an upper bound.
- **Whether any visitor hit a broken page**: GitHub Pages keeps no traffic log for this repo. Closest: the interval each broken version was live.
- **Change fail rate depends on judgment**: no CI check marks a page "broken". The measurable proxies are the validator failures (`validator failed` above) and later restore/revert/fix commits; both are listed per publish.
- **SLO attainment (portal availability, document downloads)**: scheduled one-minute and daily checks were never running, so no uptime or link-check history exists to count. Closest: validator results per publish (Sprint 1: 5 failed, Sprint 2: 2, Sprint 3: 0, Sprint 4: 0).
- **Publishes before the history rewrites** (Sep 22 reset to `87cf070`; Oct 5 `f8a39d8`, `91e4af1`, `99d2a94`, `9fb614d`, `c164492`): counted from the run log, which still holds those SHAs; they are not in current `main`, so their commits cannot be traced for lead time.
- **Velocity targets**: none were ever written (see the roadmap below).

## Agile roadmap

Objectives come from the Living Project Portal guidelines §3 for Sprints 1 and 2 ("Market Research… Business Strategy… Project Charter"; "Business Case — value analysis and go/no-go recommendation", "Estimation Appendix", "ROI Analysis"); from the published portal pages (`sprint-3.html`, `sprint-5.html` intros, and Sprint 5 class notes) for Sprints 3 and 5; and from Session 15 slide 42, the `sprint-4.html` intro, and the gap list for Sprint 4. Documents published are the PDFs linked from each sprint's pages (Sprint 1, 6; Sprint 2, 7; Sprint 3, 17; Sprint 4, 7; Sprint 5, 5; 42 in total, every PDF in `assets/pdfs/`). The team did not write numeric velocity targets before the sprints, so none are shown on the roadmap.

