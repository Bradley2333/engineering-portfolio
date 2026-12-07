# Bradley Zeng | ENG 1P13 Fall Learning Portfolio

The local site has a homepage and one assessment page for Project 1, the Q-Arm Robotic Gripper. The project page documents Bradley’s CAD iterations, debugging of the team’s integrated software, Q-Arm testing, and reflection on the final design. Three cleared CAD views show V1 and two show V2. A lab photo documents the plate’s approach to the tray. The source package contains the code and approved presentation assets needed to rebuild these pages.

## Where to make changes

| Change | Source |
| --- | --- |
| Homepage text and Project 1 entry | `content/profile.json` |
| Project narrative, testing, learning, reflection and figure captions | `content/projects/q-arm.json` |
| Shared layout and navigation | `scripts/layout.cjs` |
| Page generation | `scripts/build.cjs`, `scripts/build-projects.cjs` |
| Project layout and print styles | `content/case-study.css`, `content/print.css` |
| V1 assembly, top and side CAD views | `dist/assets/cad-renderings/q-arm-v1-assembly.png`, `q-arm-v1-top.png`, `q-arm-v1-side.png` in the same folder |
| Lab photo of the approach angle | `dist/assets/photographs/q-arm-approach-angle.jpg` |
| V2 assembly image | `dist/assets/cad-renderings/q-arm-v3-assembly.png` |
| V2 cropped exploded drawing | `dist/assets/drawings/q-arm-v3-exploded.png` |

From the source root, run `node scripts/build.cjs` after an edit. No package installation is required. Open `dist/index.html` directly or run `python -m http.server 8000 --bind 127.0.0.1 --directory dist` and visit `http://127.0.0.1:8000/`. The site uses static HTML, CSS and JavaScript with relative paths compatible with GitHub Pages. Only Project 1 is enabled for this Fall build. Other project records are reserved for a future release.

## Sources and attribution

Bradley supplied his account of the design work, team input, debugging, tests and proposed improvement. He created the CAD iterations and incorporated teammates’ suggestions for a sloped contact face and an extended compliant rubber pad. Team members shared the original software functions. Bradley identified and fixed 25 issues in the integrated program. The `sign_up` invalid-ID check and incorrect return values are separate examples. Bradley operated the Q-Arm during testing.

Use Bradley’s personal account as the primary source for Reflection. As team manager, he chose to redesign with one week remaining. Some teammates believed V1 was close to working. He identified unresolved questions about sliding stability, assembly and arm angle, and later recognized that his emphasis on speed limited teammates’ participation.

His suggested minimum of approximately 0.6 mm applies to relevant mating parts made with this process and depends on the fit and manufacturing accuracy. He separately proposed testing smaller gear-tooth clearance for reliable engagement and smooth motion.

The recorded observations distinguish successful pickups and placements at levels 1–3 from the level 4 witch hat and bowl slipping during lift. There are no per-object trial counts, measured torque values or success percentages. Bradley’s explanation links bearing play with displacement at the end of the long jaw. His report proposes reducing gear backlash, testing the Q-Arm’s position function, flipping the bowl and witch hat, and exploring a basket with a single claw.

The three V1 CAD views show the four-sided concept. The privacy-safe lab photo shows the plate’s angle relative to the tray during approach. The angle is unmeasured. The report and portfolio call the final curved two-jaw gripper **V2**. Bradley named the CAD file set for that same design **V3**, which explains the `-v3-` in the assembly and exploded-view asset paths. The exploded drawing was cropped to remove its border, parts list and identifying title block. Bradley’s testing account is the source for the pickup and slip observations.

**Course requirements** were reviewed against ENG 1P13 Lecture 34 – Transferrable Skills (Learning Portfolio) and How-To Guide – Online Learning Portfolio (Notion). They guide the portfolio’s organization and submission format. The separate Avenue rubric was unavailable for independent review.

## Update the evidence

Keep original CAD files, uncropped drawings, private screenshots, course handouts, reports and worksheets outside the website and its downloadable source package. Add only approved derivatives to the relevant folder under `dist/assets/`. The asset folders include `photographs/`, `cad-renderings/`, `drawings/`, `graphs/`, and `other/`.

A project figure takes `src` relative to `dist/`, meaningful `alt` text and a visible `caption`. In `sections.design.iterations`, give each revision a `title`, `narrative` and main `figure`. The optional `contextFigure` displays the V1 lab photo alongside the main CAD evidence. Optional `additionalViews` holds extra angles inside a disclosure. Keep the design decision and main view visible. Use `heroFigure` for the opening image and `sections.testing.figures` for any cleared test evidence. Check pixels, metadata, captions and filenames before rebuilding.

Write each personal learning experience in `sections.learning.experiences` as a `title` and a `paragraphs` array. Older records can fall back to `sections.learning.rows`. Preserve the technical and non-technical transfer examples for courses, research and employment. Keep `sections.reflection.reflection` and `sections.reflection.improvements` as arrays of strings.

## Export and verify the Fall PDF

On Project 1, choose **Print / Save as PDF**. Select **Save as PDF**, all pages, portrait **US Letter (8.5 × 11 in)** and disable browser headers and footers. Export the whole project record to one file. The print view exposes supporting details and retains narrative, reflection, tables and evidence captions.

The existing PDF predates the website’s V1 views, lab photo and corrected V2 labeling. For the next requested PDF export, confirm Letter page size and inspect every page for missing text, clipped tables, split captions and unreadable graphics. Check the V1 and V2 figures, including any expanded views, against the site.

## Privacy and publication

Bradley approved publication of the reviewed Project 1 site. Keep the search-engine `noindex` directive and omit home addresses, phone numbers, student numbers and private contact information. Search directives cannot restrict access to a hosted URL. The public repository uses an explicit file list in `.gitignore`. Review new files, images and metadata before including them.

The Pages source is **GitHub Actions**. Each push to `main` runs `.github/workflows/pages.yml`, builds with `node scripts/build.cjs` and publishes `dist/`. The same workflow can be run manually from the Actions tab. After deployment, verify the homepage, direct project URL, media and print button in a signed-out browser. Avenue submission requires separate authorization.
