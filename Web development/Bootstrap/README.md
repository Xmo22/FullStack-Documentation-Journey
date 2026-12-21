# Bondi

Bondi is a single-page website for a creative agency. I built it as a guided project with Elzero Web School to practice responsive layouts using Bootstrap 5 and custom CSS.

## Run locally

Open [index.html](index.html) in a browser. No installation or build step is required. Bootstrap and Font Awesome are included locally. The page loads Roboto from Google Fonts when an internet connection is available.

## Explore the page

- **Navigation** stays at the top of the page and collapses into a menu below 992px.
- **Our Work** displays eight portfolio images. Hover over an image to reveal a CSS overlay that reads its label from the `data-work` attribute.
- **About Us** stacks the text and laptop image on smaller screens. At 992px and above, the text takes four grid columns and the image takes eight.
- **Team, technology logos, and blog posts** use different column layouts to fit their content.

The portfolio filters, search icon, login link, and newsletter form are visual placeholders. The mobile menu uses Bootstrap's Collapse component.

## Responsive grid

Resize the browser to see how many items appear in each row.

| Viewport width | Portfolio images | Team members | Blog posts |
| --- | ---: | ---: | ---: |
| Below 576px | 1 | 1 | 1 |
| 576–767px | 2 | 1 | 1 |
| 768–991px | 3 | 2 | 2 |
| 992px and above | 4 | 4 | 3 |

## Implementation

- [index.html](index.html) contains the page markup, Bootstrap grid, components, and utility classes.
- [CSS/bondi.css](CSS/bondi.css) defines the color palette, button styles, section decorations, and hover transitions.
- [CSS](CSS/), [JS](JS/), and [webfonts](webfonts/) include Bootstrap 5.1.3 and Font Awesome Free 7.3.1 assets.
- [img](img/) contains the logo, illustrations, and photos.

## Credits

- **Original Bondi design** by [Graphberry](https://www.graphberry.com/)
- **Guided implementation** from [Elzero Web School](https://elzero.org/)
