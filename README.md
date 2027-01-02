# Parakandla Bharath — Developer Portfolio

A responsive React and TypeScript portfolio for presenting Java backend, full-stack and learning projects. The page is intentionally factual: project cards describe current repository scope and call out important unfinished integrations.

## Features

- Responsive dark layout with a compact mobile navigation.
- About, skills, selected projects, education, internship and contact sections.
- Project filters for Java & Spring, Full-Stack, AI & Tools, and Practice & Learning.
- Direct links to source repositories and résumé PDF.
- Reduced-motion support and lightweight IntersectionObserver reveal effects.
- Relative asset URLs so the Vite build can be hosted at a domain root or a project subpath.
- No backend service, API key or private environment variable is required.

## Technology stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4 and custom CSS
- Lucide React icons
- Node.js 22 for local development and CI

## Run locally

Requirements: Node.js 22 and npm.

    npm install
    npm test
    npm run lint
    npm run build
    npm run dev

Open the local Vite URL printed in the terminal. The production build is written to dist/.

## Project structure

- src/App.tsx — page layout, project filters and navigation.
- src/data/portfolioData.ts — factual profile, skill, education and project content.
- src/index.css — responsive visual system, breakpoints and reduced-motion styles.
- src/utils/portfolioLogic.ts — project filtering and scroll helper functions.
- src/utils/githubStats.ts — tested GitHub response normalisation utilities.
- src/components/ — reusable UI components retained from earlier iterations; the current page entry uses the simpler App implementation.
- src/assets/images/ — bundled profile and project artwork.
- public/resume.pdf — résumé PDF served as a static asset.
- public/favicon.svg — site icon.
- .github/workflows/ci.yml — dependency audit, tests, type-check and production build.
- .github/dependabot.yml — weekly dependency update checks.

## How it works

1. Vite loads the React entry point from src/main.tsx.
2. App reads the portfolio content from portfolioData.ts.
3. Project category buttons filter the project list in the browser.
4. Images are imported through Vite so their built URLs are rewritten correctly.
5. Resume and favicon URLs use relative paths, which support both Vercel root hosting and GitHub Pages subpaths.
6. Contact links use mailto, LinkedIn and GitHub URLs; no contact form service is connected.

## Content accuracy

- Mana Suraksha is a rule-based prototype, not a trained fraud model; its current main branch does not have connected database persistence.
- Task Collaboration uses WebSockets and JSON-file persistence; secure user authentication and project authorisation are not implemented.
- PricePulse does not have a verified retailer price provider; live retailer refresh is not implemented.
- Code Quest does not execute submitted code in a secure sandbox.
- Campus Placement Management is an academic Java/JDBC/MySQL console application without secure admin authentication.
- DSA Practice currently focuses on binary-search problems.
- Certifications and unverified leadership claims are not displayed.

## What I learned

- Building a React single-page application with reusable components.
- Organising content separately from presentation.
- Using TypeScript types for project and profile data.
- Creating responsive layouts and accessible navigation.
- Supporting reduced motion and optimising scroll-triggered effects.
- Running utility tests, TypeScript checks, dependency audits and production builds.

## Interview questions

**1. Why use React for this portfolio?**  
React lets the page be composed from reusable components and render project data from typed arrays.

**2. Why keep project content in a separate data file?**  
It separates content from presentation and makes it easier to update repository descriptions without rewriting the layout.

**3. What does Vite do?**  
Vite provides the development server and bundles the React/TypeScript source and static assets for production.

**4. How does project filtering work?**  
The selected category is stored in React state. The visible project array is derived by filtering the typed project data.

**5. How are images and résumé paths handled?**  
Images are imported so Vite can emit hashed assets. The résumé and favicon use relative paths to support root and subpath hosting.

**6. Does the contact section submit data to a backend?**  
No. It uses direct email, LinkedIn and GitHub links. No contact form backend is connected.

**7. How is accessibility considered?**  
The page uses semantic sections, navigation labels, button state, alt text, keyboard-accessible links and reduced-motion CSS.

**8. What checks run before deployment?**  
GitHub Actions runs utility tests, npm audit, TypeScript checking and the Vite production build.

## Deployment

The existing Vercel project is linked to this GitHub repository. Pushes to maintenance branches create Vercel previews; merging an approved pull request to main triggers the production deployment.

The current GitHub Pages URL was not reconfigured in this change. Vite uses a relative asset base so built assets can resolve under a project subpath. Verify the existing Pages URL after deployment before relying on it as the canonical public link.
