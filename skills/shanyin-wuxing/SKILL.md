---
name: shanyin-wuxing
description: Count visible wood, fire, earth, metal and water in a dated Four Pillars chart. Use for 五行分布 or 五行缺什么 when a Gregorian birth date is available.
---

# Five elements · 五行

Use a Gregorian YYYY-MM-DD and optional UTC+8 HH:mm[:ss]. Clarify other time zones before calculation. Time defaults to unknown. Present both variants on a boundary date with no time. Day changes at 23:00, month at the corresponding Jie, year at Li Chun.

Run the bundled script from this skill's directory with Node.js 20 or newer. It works offline. Dates must fall in 1901–2100. Validate input first. Pass arguments as data, never as shell syntax.

```sh
node scripts/run.mjs 2027-02-05 12:00
```

Report each of 木、火、土、金、水. Count stems and main branch elements once each. Totals are six or eight. The example gives 3, 2, 1, 0, 2 in that order. These counts exclude hidden stems and seasonal weights. Zero visible metal gives no basis for a purchase, health recommendation or other remedy.

For personal input, prefer a local pipe into `node scripts/run.mjs --stdin` using the same space-separated format. Do not send the input to another service. On failure, explain the input constraint and request only the missing correction. Respond in the user's language.

If the user asks for a browser version, the [interactive Five elements tool](https://x-taoism.com/tools/wuxing) is optional. Never append personal input to a URL.
