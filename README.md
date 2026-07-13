# Product Manager — CRUD App

A simple, modern product management app built with plain **HTML, CSS, and JavaScript** — no frameworks, no build step. Add products, search them live, and manage stock with a discount calculator, all in a clean, responsive UI with light/dark mode.

## Features

- **Create** — Add products through a focused modal (no cluttered inline form on the main page).
- **Read** — Browse products in a sortable-looking table showing quantity, original price, discount, and final price.
- **Update** — Edit any product via the same modal, pre-filled with its current values.
- **Delete** — Remove a product with one click.
- **Live search** — Results filter instantly as you type, with matched text highlighted.
- **Smart quantity handling** — Adding a product that already exists (same name + category) merges into the existing entry and increases its count instead of creating a duplicate row.
- **Discount calculator** — Live preview of original price vs. final price as you type the price and discount percentage.
- **Form validation** — Product name (letters only), category (letters/numbers), price (numeric), count (whole number > 0), and discount (0–100) are all validated with inline error messages. Description is optional.
- **Dark / Light mode** — Toggle from the top bar; the choice is saved in `localStorage` and persists across reloads.
- **Responsive design** — Works cleanly on desktop and mobile screen sizes.

## Why this project is useful

- **No dependencies to install** — open `index.html` in a browser and it works. Great for learning core DOM manipulation, form validation, and state management without a framework getting in the way.
- **Realistic CRUD patterns** — the duplicate-merging logic and discount calculator mirror real inventory-management concerns (avoiding duplicate SKUs, computing sale prices) rather than a toy to-do list.
- **Clean starting point** — small, readable codebase (`script.js`, `style.css`, `index.html`) that's easy to extend with persistence (e.g. `localStorage` or a backend API), sorting, pagination, etc.
- **UI/UX reference** — demonstrates a modal-based edit flow, live search-as-you-type, and a theme toggle — common patterns worth reusing in other vanilla-JS projects.

## Getting started

1. Clone the repo.
2. Open `index.html` directly in your browser (no server required).
3. Click **Add New Product** to create your first entry.

## Tech stack

- HTML5
- CSS3 (custom properties for theming, responsive grid/flex layout)
- Vanilla JavaScript (ES5+, no external libraries)

## Project structure

```
.
├── index.html   # Page structure and modal markup
├── style.css    # Styling, layout, and light/dark theme
└── script.js    # App logic: CRUD operations, validation, search, theming
```
