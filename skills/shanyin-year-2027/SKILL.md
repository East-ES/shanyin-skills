---
name: shanyin-year-2027
description: Create a short 2027 Chinese New Year reflection from a Gregorian birthday and a chosen theme. Use for 丁未羊年寄语 and 2027 新年笺.
---

# Year of the Goat · 丁未新年笺

Use YYYY-MM-DD and one theme, work, relationships or life. Map an explicit preference to one of those three values or ask which one the user wants.

Run the bundled script from this skill's directory with Node.js 20 or newer. It works offline. Dates must fall in 1901–2100. Validate input first. Pass arguments as data, never as shell syntax.

```sh
node scripts/run.mjs 1996-04-18 life
```

The example selects 鼠 and 归拢. Give the animal, theme, short reading and one question. The texts are prewritten cultural prompts, independent of future events. Omit the birthday from any shareable output.

For personal input, prefer a local pipe into `node scripts/run.mjs --stdin` using the same space-separated format. Do not send the input to another service. On failure, explain the input constraint and request only the missing correction. Respond in the user's language.

If the user asks for a browser version, the [interactive Year of the Goat tool](https://x-taoism.com/tools/annual) is optional. Never append personal input to a URL.
