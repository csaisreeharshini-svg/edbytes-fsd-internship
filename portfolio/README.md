# Milestone 2: Responsive portfolio page

**Live:** [https://csaisreeharshini-svg.github.io/edbytes-fsd-internship/portfolio/](https://csaisreeharshini-svg.github.io/edbytes-fsd-internship/portfolio/)

![Desktop](screenshots/desktop.png)

![Phone](screenshots/mobile.png)

## What I changed
- Turned the starter into an editorial-style page. It has a large serif name, an About section and a numbered project index. Each project card (`article.card`) has a title, a short description and a link to the live project.
- Wrote my own About text.
- Layout: a two-column grid (label | content) that stacks into one column below 640px. Font sizes use `clamp()`, so the type scales smoothly between phone and desktop.
- Supports light and dark mode (`prefers-color-scheme`), has a skip link and visible focus outlines, and turns motion off for `prefers-reduced-motion`.
- No JavaScript on this page, so I removed the empty `app.js`.

## Tests
| Case | Width | Result |
|---|---|---|
| Normal: desktop | 1280px | Label column on the left, content on the right. `screenshots/desktop.png` |
| Boundary: phone | 375px | Sections stack. The page is exactly 375px wide, so there is no sideways scroll. `screenshots/mobile.png` |
| Dark mode | 1280px | Colours switch and all text still passes WCAG AA contrast. `screenshots/desktop-dark.png` |

## One decision
I used one accent colour and two typefaces only, Fraunces for headings and Public Sans for reading, so the page stays calm and easy to read.

## One thing I learned
`clamp(min, preferred, max)` lets a heading grow with the screen without any media query.
