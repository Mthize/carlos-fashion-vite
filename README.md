# Carlos Fashion

Carlos Fashion is a luxury fashion portfolio website with a bold editorial feel. It is built as a React, TypeScript, and Vite frontend, with a matching WordPress theme version included in the same codebase.

The project is designed for a high-end fashion brand or creative portfolio, with strong typography, dark visuals, portrait-led layouts, soft blush accents, and magazine-style sections.

## Preview

![Carlos Fashion preview](./screenshot.png)

## About the Project

Carlos Fashion is a single-page portfolio experience. Instead of using multiple pages, the site is built around smooth section-based navigation, making it feel more like a premium landing page or digital fashion editorial.

The design focuses on:

- A bold hero section with oversized typography and a central portrait
- Luxury fashion-inspired spacing, contrast, and visual rhythm
- Editorial image layouts and carousel sections
- Custom badges, decorative details, and animated elements
- A responsive layout that works across desktop and mobile

The codebase includes two versions of the same visual concept:

- A React version inside `src/`
- A WordPress theme version using PHP templates and theme assets

The React version is the main development setup for running the project locally.

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS v4
- `lucide-react`
- Custom CSS animations
- WordPress theme templates
- Vanilla JavaScript for WordPress interactions

## Features

- Responsive single-page fashion portfolio
- Fixed navigation with anchored section links
- Mobile menu overlay
- Large luxury hero section with editorial typography
- Custom badge and stamp elements
- Scroll reveal animations using `IntersectionObserver`
- About section with image-led editorial cards
- Skills section with visual highlights
- Horizontal creations carousel with navigation controls
- Circular quote section using SVG text paths
- Testimonials section with custom card styling
- Footer with social links, navigation, and back-to-top action
- Matching React and WordPress implementations

## Project Structure

```text
carlos-fashion/
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── images/
│   │   ├── lady-1.png
│   │   ├── lady-2.png
│   │   └── lady-3.png
│   └── js/
│       └── theme.js
├── src/
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── template-parts/
│   ├── hero.php
│   └── sections.php
├── footer.php
├── front-page.php
├── functions.php
├── header.php
├── index.html
├── package.json
├── screenshot.png
├── style.css
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts