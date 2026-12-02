# CS 350 Digital Wellbeing Project Portfolio

Project portfolio site for CS 350 Milestone 5, served with GitHub Pages.

**Live site:** TODO: `https://<username>.github.io/CS350-Digital-Wellbeing-Portfolio/`

## Turning on GitHub Pages
1. On GitHub, open **Settings → Pages**.
2. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to `main`, and folder to `/ (root)`.
3. Save. The site goes live at the URL above within a minute or two.

The site is plain HTML and CSS, so there is no build step. `.nojekyll` tells GitHub Pages to serve the files as they are.

## Structure
```
index.html          1. Overview (title, tagline, names, summary, hero, navigation)
research.html       2. Problem & Research
exploration.html    3. Design Exploration (ideation, six tasks, three sketches, storyboards)
prototyping.html    4. Prototyping & Iteration (paper prototype, HE, 2 test rounds, 3+ before/after, insight)
final-design.html   5. Final Design (Figma embed, walkthrough video, annotated screens)
reflection.html     6. Reflection (team + one per member)
team.html           7. Team page + AI use statement
css/style.css       Shared styles (colors and fonts are set at the top)
js/main.js          Optional draft word-count helper
assets/images/<section>/   Images for each page (filenames already used in the HTML)
assets/video/       Video files, if you host any (YouTube/Vimeo embeds are usually better; GitHub caps files at 100 MB)
assets/docs/        Optional PDFs or other supporting files
```

## How to fill it in
- Every yellow **TODO** box lists what that section needs, taken from the assignment. Replace each box with your content, then delete it.
- Gray dashed boxes are image placeholders. Each HTML comment shows the expected path (for example `assets/images/research/evidence-1.png`). Drop your image there and uncomment the `<img>` tag.
- Search the repo for `TODO` and `PROJECT TITLE` to find everything left to do.
- Remove the placeholder CSS block in `style.css` before submitting.
- `reflection.html` and `team.html` each have three member blocks, one per team member.

## Rubric checklist (100 pts)
**Overview (8)**
- [ ] Title, tagline, team names, course, semester
- [ ] Summary of 150–250 words: problem, solution, team contributions
- [ ] Hero image or teaser
- [ ] Navigation reaches every section

**Problem & Research (12)**
- [ ] Problem and why it matters for digital wellbeing
- [ ] Positive aspects of existing practices to keep
- [ ] Participants, methods, what you learned
- [ ] Key findings and at least two themes, tied to the chosen tasks
- [ ] Selected evidence (quotes, notes, photos), not a pasted report

**Design Exploration (10)**
- [ ] Selected ideation outputs
- [ ] Six tasks
- [ ] Three initial sketches
- [ ] Rationale for the direction and two primary tasks, and why you dropped the others
- [ ] Storyboards with captions

**Prototyping & Iteration (20)**
- [ ] Paper prototype: major components and both primary tasks
- [ ] Heuristic evaluation summary
- [ ] Usability test round 1 (methods, participants, findings)
- [ ] Usability test round 2 (methods, participants, findings)
- [ ] At least 3 before/after comparisons (issue, evidence, change)
- [ ] At least 1 higher-level insight that led to a larger revision

**Final Design (15)**
- [ ] Interactive Figma prototype, embedded or linked
- [ ] Walkthrough video (2–4 min, scenario-based, both primary tasks)
- [ ] Annotated screenshots: design decisions and how they support digital wellbeing

**Reflection (20)**
- [ ] Team reflection (300–500 words): learnings, process, how the design changed, future work
- [ ] Individual reflection per member (300–500 words, named): contributions, surprise, what you would change, HCD lessons, future application

**Team & AI Statement (5)**
- [ ] Name, picture, and role/contributions for every member
- [ ] AI use statement

**Site Quality (10)**
- [ ] Live on GitHub Pages with no broken links, images, or embeds
- [ ] Consistent, polished layout; concise writing that tells a story
- [ ] **Do not push changes after the deadline until grades are released**
