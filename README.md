# 1CAL: CS 350 Digital Wellbeing Project Portfolio

Project portfolio site for CS-350-01 Milestone 5 (Fall 2026), built as a plain HTML/CSS site and hosted on GitHub Pages.

**Team:** Andrew Thompson, Michael Pruett, Spencer Lenahan

**Live site:** https://andrew-s-thompson.github.io/CS350-Digital-Wellbeing-Portfolio/

---

## 3. How the site is organized

```
index.html          1. Overview (title, tagline, hero, summary, project details)   ✅ done
research.html       2. Problem & Research
exploration.html    3. Design Exploration
prototyping.html    4. Prototyping & Iteration
final-design.html   5. Final Design
reflection.html     6. Reflection (team + one per member)
team.html           7. Team + AI use statement
css/style.css       All styling (colors and fonts are set at the top in :root)
js/main.js          Drafting helper: shows a word count under each reflection
assets/images/<section>/   Images for each page
.nojekyll           Tells GitHub Pages not to run Jekyll (keep it)
```

**Editing content:**
- Remaining work is marked with yellow **TODO** boxes (`<div class="todo">…</div>`). Replace the whole box with your content.
- Write content as normal paragraphs: `<p>Your text here.</p>`
- To add an image, put the file in the right `assets/images/<section>/` folder and use `<img src="assets/images/<section>/file.jpg" alt="Short description">`.
- Quickest way to find what's left: search the project for `TODO`.

## 4. Tasks left

### Problem & Research (`research.html`)
- [ ] **What we learned:** your own summary of what the interviews and survey taught you (under Design Research)
- [ ] **How the themes shaped your tasks:** connect the three themes to the two primary tasks (under Key Findings & Themes)
- [ ] *(Optional)* **More evidence:** photos, notes, or other quotes (under Selected Evidence). Delete the box if not used.

### Design Exploration (`exploration.html`)
- [ ] **Chosen Direction & Primary Tasks rationale:** why you chose this direction and the two primary tasks, and why you didn't pursue the others. Milestone 2e's "Explanation" has the raw material, but write it fresh. The rubric penalizes pasted reports.

### Prototyping & Iteration (`prototyping.html`)
- [ ] **Heuristic evaluation takeaways:** 1–2 sentences under the table
- [ ] **Round 1 findings summary:** a short summary above the expandable findings table
- [ ] **Round 2 findings:** a short summary of Milestone 3c's "User Task Completion Review" (main issue: the edited time didn't update after saving, and the Save button hitbox was misaligned)
- [ ] **Higher-level insight:** at least one insight that led to a larger revision. Strong candidate: menu discoverability problems led to the always-visible 3-tab Calendar/Weekly/Priority switcher (Milestone 3c).

### Final Design (`final-design.html`)
- [ ] **Annotations for Task 1 screens:** design decisions + how they support digital wellbeing
- [ ] **Annotations for Task 2 screens:** same
- [ ] Confirm the Figma embed and walkthrough video work on the live site

### Reflection (`reflection.html`)
- [ ] **Team reflection** (300–500 words): what you learned about designing for digital wellbeing, what worked and what didn't, how the design changed, future work
- [ ] **Andrew's individual reflection** (300–500 words)
- [ ] **Michael's individual reflection** (300–500 words)
- [ ] **Spencer's individual reflection** (300–500 words)

Each individual reflection must cover: your contributions, a moment evidence changed your mind, a decision you'd make differently, what you learned about human-centered design, and how you'll apply it. Use concrete project examples.

### Team (`team.html`)
- [ ] **Photos for Andrew and Spencer:** save as `assets/images/team/andrew-thompson.jpg` and `assets/images/team/spencer-lenahan.jpg` (square works best), then in each card replace the `<div class="img-placeholder avatar">…</div>` with the `<img>` line in the comment just above it
- [ ] **Role + contributions** for all three members
- [ ] **AI use statement:** say whether and how AI tools were used. Note: Claude (Anthropic) was used to set up the site structure and layout and to place milestone material (images and existing text) into the pages; list any other AI use too.

## 5. Before submitting

- [ ] Search for `TODO`. There should be no matches.
- [ ] Delete the "Placeholders" block in `css/style.css` (marked with a comment), since nothing uses it anymore
- [ ] Optional: remove the word-count helper. Delete `js/main.js` and the `<script src="js/main.js"></script>` line from each page.
- [ ] Optional: delete the empty `.gitkeep` files in `assets/` (they only kept the empty folders in Git)
- [ ] Click through every page on the **live** site: no broken links, images, or embeds
- [ ] Submit the live URL
- [ ] **Do not push any changes after the deadline until grades are released.** The rubric requires the site to stay unchanged.
