# Landing Page Project

A multi-section landing page with a navigation bar that **builds itself from the page content**. Add a `<section>` and it appears in the nav automatically. The section in view and its nav link are highlighted as you scroll.

![project Image](./Img/final.jpg)

## Table of Contents

- [Installation](#installation)
- [Features](#features)
- [How it works](#how-it-works)
- [Project structure](#project-structure)
- [Technologies](#technologies)
- [Credits](#credits)
- [Author](#author)

## Installation

No build step and no dependencies. Clone the repo and open `index.html` in a browser:

```bash
git clone https://github.com/hossam43/landing-page.git
cd landing-page
# open index.html, or serve it:
npx serve .
```

## Features

1. **Dynamic navigation bar** built with JavaScript from every `<section>` on the page
2. **Active section state**: the section in the middle of the screen gets `your-active-class`
3. **Active nav link** highlighted in sync with the section (`aria-current` for screen readers)
4. **Smooth scrolling** to sections, with the URL hash updated so links are shareable
5. **Responsive burger menu** that closes after picking a link or pressing `Esc`
6. **Nav background on scroll** and a **back-to-top button**
7. **Accessible**: real buttons and links, alt text, visible focus outlines, and support for `prefers-reduced-motion`

## How it works

| Step | Implementation |
|---|---|
| Build the nav | Loop over `main section`, read each section's `<h2>` (or `data-nav`), build `<li><a>` items in a `DocumentFragment` and append them once |
| Scroll to a section | One delegated click listener on the `<ul>` that calls `scrollIntoView({ behavior: "smooth" })` |
| Active state | An `IntersectionObserver` with `rootMargin: "-45% 0px -45% 0px"`, so a section is "active" when it crosses the middle of the viewport. This works for sections of any height. |

## Project structure

```
landing-page/
├── index.html
├── css/styles.css
├── js/app.js
└── Img/
```

## Technologies

HTML5, CSS3 (Flexbox, media queries), vanilla JavaScript (DOM API, IntersectionObserver) and Markdown.

## Credits

Landing Page is the first project in Udacity's Professional Front-End Web Development Nanodegree.

## Author

Hossam Ayman · [Portfolio](https://master--hossam-ayman.netlify.app/) · [LinkedIn](https://www.linkedin.com/in/hossam-ayman-)
