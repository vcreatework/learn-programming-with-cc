# Full-Stack Path

A free, step-by-step course site that takes you from the basics to a 2+ years developer level in
**React, NestJS, PostgreSQL, Docker Compose and GitHub Actions**, plus Git, TypeScript, API design,
testing, system design and interview prep.

Every lesson has four parts: **lesson → quiz → simple questions → your own test (exercise)**.
All answers are hidden in collapsed sections until you open them.

A **capstone project** (a public site plus a login-protected admin dashboard) runs alongside the
modules, so you finish with a real project to show in interviews.

## Open it

- Online: GitHub Pages (see `.github/workflows/pages.yml`)
- Locally: open `index.html` in a browser, or run `npx serve .`

## Add a lesson

1. Copy an existing file in `lessons/` and change its content and `data-lesson` id.
2. Add `file: "<name>.html"` to that lesson in `assets/course.js`.

The deploy workflow fails if a lesson listed in `course.js` is missing.
