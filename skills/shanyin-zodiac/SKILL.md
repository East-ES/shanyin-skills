---
name: shanyin-zodiac
description: Find the Chinese animal year and stem-branch name of a Gregorian birthday, using Chinese New Year. Use for 属什么、生肖查询、春节换年, especially January and February.
---

# Chinese zodiac · 生肖

Use one Gregorian date YYYY-MM-DD. If only a year is available, explain the two possible animals before and after Spring Festival. Never infer a particular birthday.

Run the bundled script from this skill's directory with Node.js 20 or newer. It works offline. Dates must fall in 1901–2100. Validate input first. Pass arguments as data, never as shell syntax.

```sh
node scripts/run.mjs 2027-02-05
```

The springFestival field is the boundary within the supplied Gregorian year. Compare the input with that date. February 5, 2027 is Horse, one day before Goat year begins. BaZi year pillars use a separate Li Chun convention.

For personal input, prefer a local pipe into `node scripts/run.mjs --stdin` using the same space-separated format. Do not send the input to another service. On failure, explain the input constraint and request only the missing correction. Respond in the user's language.

If the user asks for a browser version, the [interactive Chinese zodiac tool](https://x-taoism.com/tools/zodiac) is optional. Never append personal input to a URL.
