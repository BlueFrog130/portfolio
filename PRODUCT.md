# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: hiring teams (recruiters and engineering managers) deciding whether to interview Adam Grady.

Developers reading the blog and prospective clients may also visit, but neither was chosen as the primary audience.

## Product Purpose

Adam Grady's personal portfolio at adamgrady.dev. It presents experience, projects, skills, education and writing so a hiring team can judge fit and get in touch.

## Positioning

Adam finds a better way for a team to work, then gets people using it. He has done this with React and TypeScript, Figma, API testing and, most recently, AI tools, while building full products himself. This is the thing a visitor should remember most.

AI is the current example, not the headline. Adam does not want the main tagline to lead with it, because it sounds like a fad.

## Operating Context

- Home page sections, in order: hero, what Adam brought to teams, projects, experience, skills, education, contact, blog.
- Adam works at VaxCare (since April 2026), on the application architecture team, spearheading AI adoption and practices. Before that, Solarity.
- Other routes: project pages (`/project/:slug`), blog index and posts (`/blog`, `/blog/:slug`), RSS feed and sitemap.
- Pages are pre-rendered at build time and served from Cloudflare.

## Capabilities and Constraints

Must be preserved:

- AI chat about projects, on the home page and on every project page.
- The blog, including the nine-part series on building this portfolio.
- No meta-frameworks: plain React with the custom router and custom static site generation, and minimal dependencies.

Technical facts:

- React 19 (canary), TypeScript, Tailwind CSS v4, Vite 7, MDX, Cloudflare Workers with Hono, D1, Cloudflare AI.
- Resume and profile data has a single source of truth: `src/lib/data.ts`.
- Projects and posts are MDX files in `src/content/projects/` and `src/content/blog/`.

Confirmed decisions for the redesign:

- The landing page is a journey across South Dakota, west to east: the Black Hills, then the prairie, then Sioux Falls.
- The tagline is “Front end, back end, and the people in between.” Adam chose it because it sounds less cocky than the alternatives.
- Screenshots of the real projects may be used.
- Terminal mode (`/terminal`) is gone and redirects home.
- Keep employer details vague: describe the AI work without internal cost, accuracy or client details.

## Brand Commitments

- Name: Adam Grady. Title: Senior Software Engineer.
- Domain: adamgrady.dev.
- Location: Wichita, Kansas since 2026, with a plan to return to South Dakota. Say “from South Dakota”, not “in South Dakota”.
- Current job: Senior Software Engineer at VaxCare, since April 2026.
- Adam was the sole developer of wPap, which continues wMammogram for cervical cancer.

## Evidence on Hand

- Work history, education, skills and one IEEE publication: `src/lib/data.ts`.
- `resume.md` holds internal results from Adam's employer. Do not publish those figures on the site.
- Seven project write-ups: Composure, wPap, Volleyball Assist, Superstar Series, wMammogram, this site, Duke Apartments.
- No testimonials, client logos or press were found in the repository. Do not invent any.

## Product Principles

- Evidence over hype. It should sound like a person, not a company, and never like a template.
- Show early how Adam makes the teams around him better.
- Back claims with real projects, writing and plain description of the work.
- Let the site itself demonstrate engineering skill, without making visitors work to find the basics.
- Keep the stack understandable and dependencies few.
