# Portfolio maintenance and handover guide

Owner: Matilde Rodríguez. Baseline: 8 December 2026, commit 95aa96493bd7e9afd53df22f0fff3d0d8a4ff6da.
This guide records the established design and maintenance intent; the actual source files remain authoritative. It is not a request to redesign the site.

## Ownership and continuity
Repository: https://github.com/matilderodriguez/matilde-portfolio
Published site: https://matilderodriguez.github.io/matilde-portfolio/
Static HTML, CSS and JavaScript hosted through GitHub Pages. No ChatGPT account is needed to serve the site. Download a repository ZIP or clone the repository (including history) for independent backup. Never commit credentials. Pixel to Teach is a separate Lovable application; this repository's showcase is not a backup of that application's backend.

## Professional identity
Preserve the current positioning: Learning & Content Specialist | Technical Translator | Cambridge Exam Specialist. The connecting theme is turning complex information into practical training, professional English and accurate EN–ES technical content. Use British English for public copy. Distinguish demonstrated professional experience, simulated exercises and independent experiments. Do not invent metrics, credentials, clients or validation. CV and case studies complement one another; respect confidentiality. Matilde defines the learning and review requirements and reviews outputs, using AI development tools.

## Visual identity
The terminal-inspired home page uses a near-black background (#0a0a0a), panel #101010, text #d8d8d8, amber #c7923e, restrained borders, monospace typography, ASCII art and terminal prompts. Preserve the existing layout, proportions, responsive behaviour and deliberate differences between sections. Linguistic QA has its own dark palette: #0d0d0d, #161513, #e4d8c6, #ffad47 and #5e503c. System Notes and Research Atlas retain their distinct terminal/research aesthetics; alternate BIOS/CRT/Atlas/editorial views are intentional, not redundant templates. Green display accents include #39ff14. Read the actual CSS before any changes; these colours are examples, not a universal palette.

### Fonts and dependencies
Local assets: fonts/IBMPlexMono-Regular.ttf, fonts/IBMPlexMono-Bold.ttf, fonts/retro-bios.ttf, fonts/retro-vga.ttf, fonts/retro-crt.ttf, system-notes-modes/Anton-Regular.ttf. Home also requests IBM Plex Mono and Share Tech Mono from Google Fonts; preserve local fallbacks. See fonts/README.md and included licence files for retro font provenance; verify licences before redistribution or adding fonts. Do not replace fonts with approximations without approval. Audit font paths and external dependencies when moving hosting. The modes.css IBM Plex Mono path is ../fonts/IBMPlexMono-Regular.ttf, corrected after checking the repository tree.

The private redesign uses `approved-ux.css` on Teaching Lab, Linguistic QA Lab, System Notes Original, Research Atlas and Visual Notes. It keeps original IBM Plex Mono files and the display-specific fonts of the alternative modes. `ux-assets/` contains a shared set of line icons, a System Notes relationship illustration and first-page previews of the two original programme PDFs. The Aster entry comparison reads the existing case data in `linguistic-qa/case.js`.

## Site map and source files
- index.html, style.css, script.js: professional landing page, navigation, terminal identity, CV and case studies. Preserve the established headline and introduction.
- teaching-lab.html: training and curriculum design, Cambridge programme evidence, classroom/digital learning. C1 Programme Syllabus.pdf and C2 Programme.pdf are source materials. C1 key word transformations use three to six words.
- linguistic-qa.html, linguistic-qa.css, linguistic-qa.js, qa-navigation.js, bilingual-qa.js, linguistic-qa/case.js, linguistic-qa/glossary-case.js: applied QA cases and review workspace. Aster is simulated; source, draft and brief were created for the exercise, review decisions are Matilde's. Pixel to Teach glossary is AI-generated evidence, reviewed by Matilde with AI assistance; technical equivalents remain provisional pending specialist validation. Preserve original linguistic-qa/pixel-to-teach-glossary.md as evidence. Retain acceptable terminology variants unless brief/market/terminology resources require a change. MQM and ISO references are professional context, not certification or formal scoring.
- system-notes.html: source-linked learning, knowledge design and interactive decision maps. Verified means quoted source-text match, not independent semantic validation. Preserve the Language Pattern Engine and the Complete the picture wording on the home page.
- system-notes-display.css/js, system-notes-modes/modes.css/js, system-notes-bios.html, system-notes-atlas.html, system-notes-editorial.html and preview files: alternative display and reading experiences. Check mode navigation, internal links, mobile layout and original readers. Do not delete preview files without checking dependencies.
- research-atlas.html: independent personal research, not a professional credential or a section to homogenise. Keep the label Research Atlas · Independent Explorations.
- visual-notes.html and code-lab.js: inspect their current content and dependencies before editing.
- pixel-to-teach-showcase/README.md and docs/analysis-design.md: documentation of the independent application. Live app: https://pixel-to-teach.lovable.app/ . Keep the application and portfolio changes separate.
- Matilde_Rodriguez_Portfolio_Case_Studies.pdf: approved public PDF, replaced at baseline commit; original preserved at backups/Matilde_Rodriguez_Portfolio_Case_Studies.pdf. Uploaded revision also exists under Matilde_Rodriguez_Case_Studies_Revision.pdf. Preserve public filename and original backup.

## Interactive behaviour and privacy
The home terminal introduction runs once per session, approximately 2.5 seconds, can be dismissed by click or keypress, and is skipped for reduced-motion preferences. The overlay is hidden until JavaScript activates it. Preserve this accessible behaviour. The original font loading configuration is retained at the owner's request; do not change it without approval.

Review Workspace is intentionally retained as approved by Matilde. The Word reader accepts DOCX source and Spanish versions, including optional revised Spanish; local browser processing, direct yellow highlights and paragraph order, not a full Word rendering engine. Yellow highlighting is protected content only when the brief specifies it; do not imply a universal convention. Separate bilingual review and glossary review have distinct purposes. Inspect current code for exact supported formats and export behaviour. Do not upload confidential documents or add persistence/network transmission without explicit approval.
Glossary evidence is loaded on opening its disclosure; check all 15 entries, decision counts, rationale display and source links. System Notes uses hash-based navigation and interactive decision maps; test opening, back/exit and reset. Do not confuse static code inspection with real browser testing.

## Maintenance protocol
1. Read current main and the exact affected files, not stale previews or cached pages.
2. Agree a narrow change scope. Preserve layout, copy and unrelated features; avoid global redesigns or unnecessary dependencies.
3. Back up originals before replacing binaries. Use small commits with clear messages and verify the resulting diff. Never overwrite concurrent edits.
4. Test desktop and mobile layouts, navigation, PDF links, keyboard controls, interactive states and document handling using non-confidential samples. Verify actual browser behaviour and report untested areas explicitly.
5. Check GitHub Actions pages build and deployment for the exact commit, then check the public URL (cache-busting query if necessary). A commit is not proof of publication.
6. Follow AGENTS.md. Update CHANGELOG.md with every user-requested portfolio change, including small wording corrections, its reason and verification status. Update this guide only when enduring design, architecture, dependencies or maintenance rules change. Do not claim completed tests without evidence.

## Handover status
The approved PDF replacement and earlier copy edits were committed; GitHub reported successful deployment of the PDF baseline. Browser-level interaction tests remain outstanding. Independently recheck DOE handbook citations and Spanish terminology as needed; previous audit notes are not a substitute for source verification. No redesign or additional feature work is authorised by this guide.
