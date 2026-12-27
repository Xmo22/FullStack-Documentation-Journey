# New Year Countdown

A responsive countdown built with HTML, CSS Grid, and vanilla JavaScript. It shows the time remaining until **December 31, 2026 at 23:59:59** in the viewer’s local time zone.

![Countdown to 2027 with separate cards for days, hours, minutes, and seconds](Screenshot%202026-12-27%20at%203.18.00%E2%80%AFPM.png)

## Run locally

Open [index.html](index.html) in a browser. No dependencies or build step are required. The first update appears after about one second. If the target has passed, all four cards show zero.

## How it works

- [main.js](main.js) uses `setInterval()` to recalculate the remaining time from the system clock every second. This keeps the countdown accurate even if the browser delays an update.
- Division and the remainder operator (%) split the time into whole days, hours, minutes, and seconds. For example, 25 hours appears as 001 day and 01 hour.
- When the remaining time reaches zero or becomes negative, the script sets it to zero, stops the interval, and displays the final values.
- [style.css](style.css) arranges the four cards in one row and switches to a two-column grid at viewport widths of 600px or less.

## Change the target date

Set `countdownDate` in [main.js](main.js) to a future date. For example, to count down to midnight on January 1, 2028, use the following local time.

```js
let countdownDate = new Date("2028-01-01T00:00:00");
```

Update the page title, heading, and displayed date in [index.html](index.html) to match. These labels are static.
