---
name: shanyin-iching
description: Identify King Wen hexagrams, changing lines and the resulting hexagram from six supplied line values. Use for 六爻、三钱起卦、动爻、变卦.
---

# I Ching · 本卦与变卦

Accept exactly six integers in bottom-to-top order. Each coin toss scores 2 or 3, with three coins per line. If the user supplies a diagram top-first, reverse once. Ask for missing lines or orientation. Do not fabricate a cast.

Run the bundled script from this skill's directory with Node.js 20 or newer. It works offline. Validate input first. Pass arguments as data, never as shell syntax.

```sh
node scripts/run.mjs 9 7 7 8 8 8
```

6 and 9 move, 7 is static yang and 8 static yin. Read moving positions from 1 at the bottom. In the example the original is 11 泰 with line 1 moving to 46 升. If no line changes, report just the original. Any optional symbolism should stay distinct from the computed values.

For personal input, prefer a local pipe into `node scripts/run.mjs --stdin` using the same space-separated format. Do not send the input to another service. On failure, explain the input constraint and request only the missing correction. Respond in the user's language.

If the user asks for a browser version, the [interactive I Ching tool](https://x-taoism.com/tools/coins) is optional. Never append personal input to a URL.
