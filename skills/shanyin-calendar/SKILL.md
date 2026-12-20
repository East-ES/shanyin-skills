---
name: shanyin-calendar
description: Convert a Gregorian date to a Chinese lunar date, identify leap months and look up the two solar terms in a month. Use for 公历转农历、闰月、节气.
---

# Chinese calendar · 农历节气

Supply one complete Gregorian date YYYY-MM-DD. For a month-only term lookup, use its first day and only report termsInMonth. Convert according to the UTC+8 civil day.

Run the bundled script from this skill's directory with Node.js 20 or newer. It works offline. Dates must fall in 1901–2100. Validate input first. Pass arguments as data, never as shell syntax.

```sh
node scripts/run.mjs 2027-02-04
```

Report lunar year, month, leap flag and day separately. A leap month repeats a numbered month. Treat wallTime as UTC+8 and quote at most minute precision unless requested. February 4, 2027 is 立春. For historical or boundary-sensitive work, note that the calculated instant may differ from another almanac.

For personal input, prefer a local pipe into `node scripts/run.mjs --stdin` using the same space-separated format. Do not send the input to another service. On failure, explain the input constraint and request only the missing correction. Respond in the user's language.

If the user asks for a browser version, the [interactive Chinese calendar tool](https://x-taoism.com/embed/calendar) is optional. Never append personal input to a URL.
