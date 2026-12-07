# Maintaining the ENG 1P13 Fall Learning Portfolio

## Current scope

Maintain a local, two-page portfolio for Bradley Zeng at McMaster University. The homepage leads directly to the approved Project 1 Q-Arm case study. Keep future project records, design-team collections and résumé pages outside the Fall build. Preserve public-readiness and `noindex`. Wait for fresh, explicit approval before uploading, publishing or submitting the work.

## Academic and design requirements

Use ENG 1P13 Lecture 34 – Transferrable Skills (Learning Portfolio) and How-To Guide – Online Learning Portfolio (Notion) for the Fall P1 structure. Check the separate Avenue rubric if Bradley supplies it. A homepage photo or biography is optional. Retain the two major groups **Project Narrative** and **Reflection**, with clear paths to outcomes, evidence, learning and future applications. Keep these eight subsections visible.

1. **Project Overview and Objectives** establishes the task, original objectives and outcome.
2. **Technical and Transferable Skills** connects each skill to a specific action and evidence.
3. **My Role and Individual Contributions** distinguishes Bradley’s decisions, implementation and testing from team suggestions and shared work.
4. **Design Process and Iterations** gives the observation and rationale behind each revision and illustrates it with cleared evidence where available.
5. **Technical Challenges and Solutions** explains the difficulty, attempted response and remaining limitation, including unsuccessful tests.
6. **Testing, Results, and Evaluation** compares observations with the original objectives and identifies the conditions and limits of the evidence.
7. **Learning Experiences** uses Bradley’s personal account as its primary source. Develop his decisions, mistakes and lessons in first-person paragraphs. Retain the technical and non-technical transfer examples for future courses, research and employment.
8. **Personal Reflection and Future Improvements** presents Bradley’s judgment, alternatives and proposed next evaluation in his own account.

Use concise paragraphs, informative headings, a consistent responsive layout, accessible navigation, meaningful captions and readable tables. Keep the assessed content visible and use disclosure controls only for optional detail. Describe what evidence demonstrates, explain the reason for a design change, and evaluate failures as well as successes.

## Attribution and evidence controls

- Bradley created and iterated the CAD designs. Credit teammates for suggesting the sloped wood-chip contact face and the extended compliant rubber pad. Use “I” for confirmed individual work and “we” for confirmed team work.
- With one week remaining, Bradley chose the redesign as team manager. Some teammates believed V1 was close to working. Preserve his acknowledgment that his emphasis on speed sometimes left too little room for their ideas.
- Attribute the approximate 0.6 mm minimum to Bradley’s experience with relevant mating parts, subject to fit and manufacturing accuracy. Reducing clearance specifically between gear teeth is a proposed experiment requiring checks for engagement and smooth operation.
- Attribute original software functions to the team’s division of work. Bradley fixed 25 issues in the integrated code. Keep the `sign_up` input-validation example distinct from separate return-value mismatches. Attribute operation of the Q-Arm during testing to Bradley.
- Preserve successful pickups and placements at levels 1–3 and the observed level 4 slips on lifting the witch hat and bowl. Trial counts, success percentages and torque measurements were unavailable. Keep the explanation about bearing play distinct from a measurement. Treat the report’s gear, positioning, object-orientation and basket ideas as proposed improvements.
- Use the five cleared PNGs identified in `README.md`. The V1 assembly, top and side views document the four-sided concept. Use the report’s name **V2** for the final curved two-jaw design in visible text, captions and alt text. Its assembly image and exploded drawing come from the CAD file set named **V3**. Preserve their `-v3-` asset paths. Attribute test observations to Bradley’s account.
- Use the privacy-safe lab photo at `dist/assets/photographs/q-arm-approach-angle.jpg` as V1’s visible `contextFigure`. It documents the plate’s orientation relative to the tray. Numerical angles and pickup results require separate evidence.
- Exclude names or identifiers belonging to collaborators, home addresses, phone numbers, student numbers, private metadata, unredacted originals, full worksheets, reports, original CAD and restricted course material from both the site and its source ZIP. Redact underlying pixels and remove embedded data before including any new image.
- The institution’s course guidance defines the assessment. Official general course descriptions can supply clearly attributed course context. Confirm any assertion about this particular project or Bradley’s personal role against his supplied account.

## Implementation and review

Maintain separate structured content, shared templates and CSS. Edit `content/projects/q-arm.json` for the project record and `content/profile.json` for the homepage. Preserve the asset folders and editable sources documented in `README.md`. Build with `node scripts/build.cjs`. Confirm that only the homepage and Project 1 are present as HTML in `dist/`. Follow every relative link and check every local image, stylesheet, script and anchor, including deep links under a GitHub Pages repository path.

Store each entry in `sections.learning.experiences` as a `title` and `paragraphs` array. Support `sections.learning.rows` as a fallback for older records. Preserve the transfer examples and both string arrays, `sections.reflection.reflection` and `sections.reflection.improvements`.

Store each revision’s title, narrative and main figure in `sections.design.iterations`. Use its optional `additionalViews` array for supplementary figures. Keep the main design decision and any `contextFigure` visible outside the disclosure. Check mobile layouts, keyboard operation, visible focus, heading order, image descriptions and captions. Verify individual and team attribution, objectives, results, failures, skill transfer and reflection against the approved record. Inspect all five CAD views and the lab photo at full size and check their metadata. Review the source archive separately.

The existing PDF is an earlier export. The V1 views, lab photo and corrected V2 labeling apply to the website. When a new PDF export is requested, export Project 1 as one US Letter PDF with all relevant content and optional views expanded. Inspect every rendered page for readable text, complete tables, caption placement and uncut images, and verify the 8.5 × 11 in page size.

Record review limitations in the handoff. A signed-out public URL can be verified only following authorized deployment. At that point check the homepage, direct project URL, every image and any downloads from an unauthenticated session. Use the verified Project 1 PDF and the portfolio URL in the Avenue submission comments when Bradley authorizes submission.
