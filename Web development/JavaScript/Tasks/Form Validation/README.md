# Form Validation

A vanilla JavaScript demo that checks a username, email address, Qatar phone number, and password as you type. All checks run in the browser. The demo does not submit or store entries.

## Run locally

Open [index.html](index.html) in a browser. No dependencies or build step are required.

Try entering `1mohamed` in the username field. The border turns red and a message explains the rule. Remove the leading digit to clear the message and turn the border green. Clear the field to see the required-field message.

## Validation rules

| Field | Rule | Accepted | Rejected |
| --- | --- | --- | --- |
| Username | Use 4–16 characters. Start with an English letter, then use letters, digits, or underscores. | `mohamed_22` | `1mohamed` |
| Email | Use letters, digits, underscores, plus signs, or hyphens before `@`. Dots may separate groups. The domain must end in a dot followed by at least two letters. | `a.b+work@example.co.uk` | `a..b@example.com` |
| Phone | Start with `+974` and enter eight digits. One space is optional after the country code and after the first four digits. | `+974 1234 5678` | `+974 12 345678` |
| Password | Use at least eight characters. Include uppercase and lowercase English letters, a digit, and a symbol from `!@#$%^&*`. Spaces and other symbols are excluded. | `Abcdef1!` | `abcdef1!` |

The email and phone patterns check formatting only. They cannot confirm that an address or number exists.

## How it works

[main.js](main.js) pairs each regular expression with an error message in the `rules` object. Each field calls the same `validateField(input)` function on every `input` event.

```js
const rule = rules[input.id];
const error = document.getElementById(input.id + "-error");
const isValid = rule.pattern.test(input.value);
```

For example, the field with ID `phone` uses `rules.phone` and displays feedback in `phone-error`. The password pattern uses positive lookaheads to check each required character type in any order.

The function updates `aria-invalid` and the field’s error message. [style.css](style.css) uses that attribute to color the border. Each message has `aria-live="polite"` so screen readers can announce changes.
