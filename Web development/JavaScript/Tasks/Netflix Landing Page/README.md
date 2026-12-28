# Netflix Landing Page

A responsive, bilingual frontend demo inspired by [Netflix Qatar](https://www.netflix.com/qa-en/). Built with HTML, CSS and vanilla JavaScript, it lets visitors browse ten ranked titles, open a preview and switch between English and Arabic.

## Run locally

Open [index.html](index.html) in a modern browser with JavaScript enabled. No installation, build step or API key is required. The page loads its images and title data locally. External links require internet access.

## Try the demo

| Action | Expected behavior |
| --- | --- |
| Choose Arabic in the header or footer | Both language selectors stay in sync. The text, layout direction and carousel controls switch to right-to-left. |
| Browse **Trending Now** | Use the arrows or swipe to scroll. Select a poster to see a larger image, release year, age rating and synopsis. |
| Press **Escape** in a preview | The dialog closes and you return to the carousel. |
| Expand an FAQ | The answer appears and the previously open answer closes. |
| Submit an empty email field, then try `viewer@example.com` | The form shows an inline error first, then a confirmation dialog for the valid format. |

## Implementation

- [index.html](index.html) defines the page sections, two email forms, native dialogs and expandable FAQ entries.
- [CSS/style.css](CSS/style.css) uses Grid, Flexbox, media queries and logical properties to adapt the layout to screen size and reading direction.
- [JS/main.js](JS/main.js) renders the carousel from an array of objects, updates the navigation arrows, populates the preview dialog and handles language changes and form validation.

### Updating the catalog

The titles and prices are a static snapshot. Each title's Netflix ID determines its external link, while its position in the array determines which images appear. For example, the fourth entry uses [poster-4.jpg](Img/trending/poster-4.jpg) and [still-4.jpg](Img/trending/still-4.jpg). Keep both files in sync with the array when reordering titles.

## Demo scope and credits

This independent educational project is unaffiliated with Netflix. The forms validate email format in the browser without storing or transmitting addresses. Sign-in and membership links lead to Netflix. The demo does not create accounts, process payments or stream video.

The design reference, branding and title artwork come from [Netflix Qatar](https://www.netflix.com/qa-en/). Trademarks and artwork belong to their respective owners.
