# Pure JavaScript DOM Layout (Header, 15 Products Grid & Footer)

A clean UI layout built **100% with Vanilla JavaScript** (DOM creation and inline styling via `element.style` / `cssText`) without writing static HTML structure or external CSS files.

## Project Overview

The page is dynamically generated in JavaScript and divided into three main sections:

1. **Header (`header` & `navbar`):**
   - Displays the brand logo (`Elzero`) and navigation links (`Home`, `About`, `Service`, `Contact`).
   - Built dynamically using an array and `.forEach()` to avoid repetitive `createElement` blocks for each list item.
2. **Products Grid (`layout` / `cardsLayout`):**
   - Generates **15 product cards** (`1` to `15`) using a `for` loop (`i = 1` to `15`).
   - Each card has its own wrapper (`div`) containing a numeric counter element and a `"Product"` label element so each part can be styled independently.
   - Styled using **CSS Grid** (`display: grid`, `grid-template-columns: repeat(3, 1fr)`, and `gap`) for a clean 3-column layout.
3. **Footer (`footer`):**
   - Displays a centered copyright bar at the bottom of the page.

## Key DOM & Styling Notes Learned Along the Way

- **Appending to the DOM:** Creating elements with `document.createElement()` builds them in memory first; they must be appended to `document.body` (via `appendChild`) to appear in the browser.
- **`createTextNode()` vs `textContent`:** `createTextNode()` creates a standalone text node (`Node`), whereas `textContent` sets/replaces the text content of an existing element directly.
- **Flexbox vs. CSS Grid for Cards:** CSS Grid is well-suited for regular multi-row, multi-column card grids (`repeat(3, 1fr)`), while Flexbox works naturally for single-row alignment like the navigation bar.
- **`cssText` Syntax:** Requires an assignment operator (`=`) when setting styles via template literals (`element.style.cssText = \`...\``).
- **Eliminating Bottom Empty Space:** Setting `min-height: 100vh`, `display: flex`, and `flex-direction: column` on `document.body` with `flex: 1` on the main content container helps fill remaining vertical space and keep the footer anchored cleanly.

