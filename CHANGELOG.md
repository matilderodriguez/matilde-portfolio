# Portfolio changelog

Human-readable record of significant changes. Git history remains the authoritative technical record. Dates and commit IDs below identify known changes; this is a retrospective starting point, not an exhaustive history.

## 2026-12-08 — Handover and audit corrections
- `0058d7a`: Added PROJECT_GUIDE.md to preserve design intent, architecture, dependencies and maintenance rules.
- `95aa964`: Replaced the public Case Studies PDF with the approved revision. Original retained in backups. GitHub Pages deployment #433 succeeded.
- `6011c70`: Changed Research Atlas footer label to Independent Research · Research Atlas.
- `82c3b82`: Preserved the original Case Studies PDF in backups before replacement.
- `c46d2ca`: Added MQM and ISO professional context to glossary review, without claiming formal conformity.
- `da7e55c`: Clarified simulated Aster evidence and ownership of review decisions, terminology variant policy, seven glossary rationales, AI-assisted development contribution and meaning of source verification.
- `b61dd82`: Updated Teaching Lab heading to What does your team need to achieve?
- `2ac8263`: Clarified case studies, independent project and simulated QA wording.
- `aa76526`: Refined curriculum and source-linked learning descriptions and removed redundant caveats.

## 2026-12-08 — Cross-assistant maintenance instructions
- Added AGENTS.md as a repository-wide instruction file for AI assistants and maintainers. Updated the guide and changelog policy to include small user-requested wording changes. Documentation only; no website source changes.

## 2026-12-08 — Font path correction
- Corrected the IBM Plex Mono relative URL in system-notes-modes/modes.css for BIOS, Atlas and Editorial. Verified the target exists in the repository tree; live browser rendering and deployment remain unverified. Updated PROJECT_GUIDE.md. No layout or font assets changed.

## 2026-12-08 — Research Atlas label
- Changed the System Notes footer label to Research Atlas · Independent Explorations to avoid repetition while preserving its independent character. Updated PROJECT_GUIDE.md. Link and styling unchanged; deployment not yet verified.

## 2026-12-08 — Home accessibility and initial rendering
- Improved header text contrast from 3.85:1 to 4.86:1, deferred script.js, preloaded the existing local regular font, and shortened the terminal introduction from 6.15 s to 2.5 s nominal timing. Added reduced-motion support, click/keyboard dismissal and a hidden-by-default overlay so disabled JavaScript does not obscure content. Existing fonts, Google Fonts weights, layout and copy retained. JavaScript syntax checked; browser and PageSpeed retest pending. GitHub Pages cache policy unchanged.

## 2026-12-08 — Restore original home visual configuration
- Restored the original header grey and removed the added font preload at the owner's request. Original amber values and font families were already unchanged. Retained faster accessible boot and deferred script. Browser appearance and deployment pending verification.

## 2026-12-08 — Metadata, semantics and navigation
- Added sharing metadata to Teaching Lab and Linguistic QA Lab, including Teaching Lab favicon. Changed the home name to H1 with explicit zero margin to preserve styling. Linked three existing System Notes references to confirmed Research Atlas IDs. Updated README with lab links and maintenance documents. No teaching materials, colour values or font configuration changed. Static source checks completed; browser and deployment verification pending.

## Outstanding verification
- Real-browser tests of modified interactive features, including mobile navigation and glossary disclosure.
- Independent source verification of DOE references and specialist validation of provisional Spanish technical terminology. Earlier review notes alone are not proof.
- No further redesign is planned.

## Maintenance rule
For each user-requested portfolio change, including small wording corrections, add a dated entry describing what changed, why, affected files, and verification status. Update PROJECT_GUIDE.md only when enduring architecture, design intent, dependencies or maintenance rules change. Keep documentation updates in the same commit where practical; do not claim deployment or tests before verification. Minor fixes may be grouped. Do not record confidential information or credentials.


## 2026-12-08 — Work availability
- Home: explicitly include on-site roles alongside hybrid and remote roles. No layout changes.


## 2026-12-08 — Complementary terminology evidence
- Add Boulton Pumps ESN/ESH manual, printed p. 38 (PDF p. 40), as evidence of five Spanish component names. Preserve original glossary and provisional decisions.


## 2026-12-08 — Complementary terminology evidence
- Linguistic QA Lab: link to Boulton Pumps ESN/ESH manual, printed p. 38, for five attested Spanish component terms. Original glossary and decisions unchanged.

## 2026-12-11 — Conservative editorial lightening (review branch)
- Condensed 17 selected prose passages across system-notes.html, linguistic-qa.html, teaching-lab.html, research-atlas.html and visual-notes.html to reduce repetitive wording. HTML tag sequences unchanged; homepage untouched.
- Static checks only; browser testing and deployment pending. Further editorial review of remaining passages and alternate modes pending.

- Follow-up: five further prose replacements in system-notes-editorial.html, system-notes-atlas.html and linguistic-qa.html. Total: 22 replacements across seven pages. BIOS instructions retained. HTML tag sequences checked; no browser test or publication.

- Follow-up: eight shared visual research passages condensed consistently in research-atlas.html and visual-notes.html (16 replacements; cumulative total 38). Preserved historical attribution caveats, symbolic interpretations and HTML tag sequences. Browser testing and deployment pending.

- Follow-up: six selected prose replacements in teaching-lab.html and system-notes.html (44 cumulative). Preserved curriculum, exercise content and HTML tag sequences. Browser testing and deployment pending.

- Semantic review: refined eight existing replacements across System Notes (including Atlas and Editorial), Teaching Lab and Linguistic QA to retain specialist concepts, measurable objectives and terminology acceptance criteria. No additional passages edited. Main unchanged; browser tests pending.

- Visual research semantic review: compared all 23 edited passages against main; refined 12 existing replacements across Research Atlas and Visual Notes to preserve conceptual nuances. No new passages edited. HTML tag sequences unchanged; browser tests pending.

- Final static comparison: all seven edited HTML files retain identical tag/attribute sequences and inline CSS. Six pages retain identical scripts; Teaching Lab's edited inline script passes JavaScript syntax compilation. No browser interaction, visual regression or deployment tests performed. Main remains unchanged.

## 2026-12-11 — Integrated editorial and technical SEO review
- Combined the editorial review with six canonical URLs, homepage ProfilePage/Person JSON-LD and sitemap.xml. Verified that removing the added metadata restores the editorial files exactly. Existing titles and visible homepage unchanged. Alternative modes omitted from sitemap, not blocked. Browser and deployment verification pending; main unchanged.

## 2026-12-11 — Google Search Console verification
- Added the owner-provided public HTML verification file at the portfolio root. No existing website pages or settings changed. Google verification and deployment confirmation pending.

## 2026-12-12 — Approved portfolio redesign in the private review copy

- Teaching Lab now presents C1 and C2 as parallel programme records with their original document previews, direct curriculum and PDF links, separate lesson and practice actions, and expandable training context. Updated `teaching-lab.html`.
- Linguistic QA now opens to a comparison sourced from the Aster case. The Spanish draft, revision and English source remain distinct. The case library leads to the existing AI glossary review, while evidence, report and workspace routes remain available. Updated `linguistic-qa.html`, `linguistic-qa/case.js` and `qa-navigation.js`.
- System Notes now leads with a relationship map, project links and an independent research feature for Angulo. Interactive Code Lab pairs its editable input with its live result. Research Atlas and Visual Notes carry the Angulo comparison through their existing routes. Updated `system-notes.html`, `research-atlas.html` and `visual-notes.html`.
- Shared presentation in `approved-ux.css` and `ux-assets/`. The BIOS, Editorial and Atlas views retain the earlier navigation correction that names the return destination Portfolio.
- Local verification covered five viewport widths, 14 redesigned journeys and 12 selected regression checks. Tests include original programme PDFs, exercise reset, glossary loading, DOCX comparison, JSON export, display modes and photo return. The external application, physical devices and participant studies are outside this run. The review copy has no deployment.

## 2026-12-12 — Final refinement of the approved redesign

- Teaching Lab uses the section tabs as the single primary navigation on interior pages. The Overview sidebar links directly to the worked lessons. The original catalogue, planning tools, exercise data and document previews remain available. Updated `teaching-lab.html` and `approved-ux.css`.
- Linguistic QA gives visual priority to the original comparison and the findings. The case brief and rationale use disclosures. The case brief is expanded for printing and its state is restored afterwards. Updated `linguistic-qa.html`, `qa-navigation.js` and `approved-ux.css`.
- Visual Notes has a responsive archive index and a labelled Angulo triptych. The third plate uses a local preview with the exact original photo linked. Angulo connections open below the triptych. The Research Atlas dialog shares the image treatment and retains its return focus. Updated `visual-notes.html`, `research-atlas.html`, `approved-ux.css` and `ux-assets/angulo-poster-preview.webp`.
- Verified 55 route and viewport combinations, 18 primary interaction checks and 14 selected regressions in Chromium. Tested locally in the independent candidate. Physical-device checks and the GitHub Pages deployment remain pending.


## 2026-12-12 — Interactive Code Lab state correction
- `code-lab.js`: unify the restore button label and clear dependent conclusion feedback when either map connection changes. No layout or exercise content changes. Source inspection completed; browser regression and publication pending.

## 2026-12-12 — Visual research editorial refinement
- Replaced nine generic comparison questions and four repeated interpretation prompts in each of `research-atlas.html` and `visual-notes.html` with artwork-specific wording. Preserved attribution caveats, links, tags and scripts. Static tag comparison passed; browser and publication checks pending.


## 2026-12-12 — QA editorial refinement
- Clarified document reader and manual review limitations, consolidated repeated Boulton Pumps evidence while retaining revision and page details. Changed `linguistic-qa.html` only; no script or CSS changes. Exact source replacements checked; browser and deployment verification pending.


## 2026-12-12 — Teaching Lab planning refinement
- Added distinct observable language objectives for all nine practice exercises when imported into lesson planning; retained original follow-up tasks and added classroom procedure instructions. Original exercises, answer keys, layout and styles unchanged. Static replacement checked; browser regression and publication pending.


## 2026-12-12 — System Notes conceptual refinement
- Differentiated seven short notes through concrete hypothetical examples and distinct instructional, technical and maintenance purposes. Titles, diagrams, links, scripts, styles and personal essays unchanged. Exact text substitutions checked; browser and deployment verification pending.


## 2026-12-12 — Visual Notes mobile index
- Replaced standalone separators in selected research links with wrapping flex spacing. All four links and archive entries retained. Static source checked; final browser verification pending.

## 2026-12-25 — CV employment dates correction
- Replaced `Matilde_Rodriguez_ASCII_A4.pdf` with the corrected PDF approved in the owner's CV work: Accenture (Sep 2017–Sep 2018), Dancover (Sep 2017–present) and O2 Telefónica (Jan 2013–Jun 2017). Preserved the download filename and link, terminal design and all other CV text.
- Original retained in `backups/Matilde_Rodriguez_ASCII_A4_2026-12-25_previous.pdf`. Verified the corrected one-page vector PDF opens, renders and contains the intended dates; extracted text comparison confirms only the three dates changed. Both versions use the same A3 page size despite the existing filename. GitHub Pages deployment and live download to be checked after publishing.
