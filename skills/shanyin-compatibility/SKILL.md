---
name: shanyin-compatibility
description: Compare two known Chinese zodiac animals using branch relationships such as 六合、三合、六冲. Use for zodiac compatibility or 生肖配对.
---

# Zodiac pairs · 生肖配对

Provide two signs, in Chinese or English. Accept Rat, Ox, Tiger, Rabbit, Dragon, Snake, Horse, Goat or Sheep, Monkey, Rooster, Dog and Pig. Use stated animal signs rather than guessing them from a birth year.

Run the bundled script from this skill's directory with Node.js 20 or newer. It works offline. Validate input first. Pass arguments as data, never as shell syntax.

```sh
node scripts/run.mjs 鼠 牛
```

Explain the branch pair. Rat and Ox correspond to 子丑六合. Two members of a triad are only part of a three-sign group. 其他 means the limited rules here do not classify this pair. No compatibility percentages or conclusions about a relationship follow from this classification.

For personal input, prefer a local pipe into `node scripts/run.mjs --stdin` using the same space-separated format. Do not send the input to another service. On failure, explain the input constraint and request only the missing correction. Respond in the user's language.

If the user asks for a browser version, the [interactive Zodiac pairs tool](https://x-taoism.com/tools/compat) is optional. Never append personal input to a URL.
