---
name: shanyin-bazi
description: Calculate a BaZi chart from a Gregorian date and optional UTC+8 time. Use for 八字、四柱、日主 or a Li Chun year boundary. Use a zodiac calculator for a Spring Festival animal alone.
---

# BaZi · 四柱排盘

Use YYYY-MM-DD and optionally HH:mm or HH:mm:ss, on the UTC+8 standard clock. Ask which time basis applies if uncertain. Never supply an invented noon. With no time use the date alone and report three pillars. On a month boundary, show both variants and the boundary time, labelled before and from the transition. If the given minute contains the transition, explain the assumed zero seconds and run the date alone for comparison.

Run the bundled script from this skill's directory with Node.js 20 or newer. It works offline. Dates must fall in 1901–2100. Validate input first. Pass arguments as data, never as shell syntax.

```sh
node scripts/run.mjs 2027-02-05 12:00
```

Read pillars as year, month, day, hour. Year changes at Li Chun, months at the twelve Jie, and day at 23:00. Label the separate lunar zodiac only if relevant. The example returns 丁未 壬寅 乙卯 壬午 even though the animal year is still Horse. No historical daylight saving or true solar correction is applied.

For personal input, prefer a local pipe into `node scripts/run.mjs --stdin` using the same space-separated format. Do not send the input to another service. On failure, explain the input constraint and request only the missing correction. Respond in the user's language.

If the user asks for a browser version, the [interactive BaZi tool](https://x-taoism.com/tools/bazi) is optional. Never append personal input to a URL.
