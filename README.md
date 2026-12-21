# Shanyin Skills · 山隐观

Seven standalone calculator skills for the Chinese calendar, BaZi and I Ching. Each includes a small Node.js command that returns JSON. No account, API key or network connection is required to run the calculations.

[中文说明](README.zh-CN.md) · [Try BaZi in your browser](https://x-taoism.com/en/tools/bazi?utm_source=github) · [Download individual skills](https://github.com/East-ES/shanyin-skills/releases/latest)

## Check an AI reading against its evidence

A reading says that someone will return in three months because they kept your number. Keeping a contact is observable. Neither intent nor a deadline follows from that observation. Try describing a different outcome that fits the same facts.

[**Check an AI reading**](https://x-taoism.com/en/tools/review?utm_source=github) · [Try a calendar case](https://x-taoism.com/tools/zodiacboundary?utm_source=github) · [Subscribe to public cases](https://x-taoism.com/review.xml)

We operate the linked site. Its optional deep mode sends a processed excerpt and chart to Alibaba Cloud for analysis. Remove personal details first. Further paid consultations are optional.

For a standalone checklist, install [shanyin-review](skills/shanyin-review/SKILL.md). It adds no web calls. Your assistant's own privacy settings still apply.

~~~sh
npx skills add East-ES/shanyin-skills --skill shanyin-review
~~~

## One birthday, two year boundaries

What happens on **5 February 2027**? The Four Pillars year is already 丁未, yet the lunar zodiac is still Horse (马). Li Chun falls on February 4 and the lunar new year begins on February 6. See the [Hong Kong Observatory calendar](https://www.hko.gov.hk/en/gts/time/calendar/pdf/files/2027e.pdf).

Run these examples with Node.js 20+ after cloning. No dependency installation is needed.

~~~sh
git clone https://github.com/East-ES/shanyin-skills.git
cd shanyin-skills
node skills/shanyin-bazi/scripts/run.mjs 2027-02-05 12:00
node skills/shanyin-zodiac/scripts/run.mjs 2027-02-05
node skills/shanyin-bazi/scripts/run.mjs 2027-02-04
~~~

The first command returns 丁未 壬寅 乙卯 壬午. The last gives two possible sets of three pillars because the time is unknown and Li Chun occurs that day.

## Add to your agent

Use the [Skills CLI](https://skills.sh/docs) to list skills or install one. You can also copy one complete directory from [skills](skills) into your agent's skills folder. Keep its scripts and data together.

~~~sh
npx skills add East-ES/shanyin-skills --list
npx skills add East-ES/shanyin-skills --skill shanyin-bazi
~~~

Try asking “I only know the date 2027-02-04 in UTC+8. Which pillars are certain and which change that day?”

| Skill | Example input | Output |
| --- | --- | --- |
| [shanyin-bazi](skills/shanyin-bazi) | 2027-02-05 12:00 | Four Pillars, day element, boundary variants |
| [shanyin-wuxing](skills/shanyin-wuxing) | 2027-02-05 | Visible element counts, without hidden stems or weighting |
| [shanyin-zodiac](skills/shanyin-zodiac) | 2027-02-05 | Lunar zodiac using Chinese New Year |
| [shanyin-calendar](skills/shanyin-calendar) | 2027-02-04 | Lunar date, leap month flag and solar terms |
| [shanyin-compatibility](skills/shanyin-compatibility) | 鼠 牛 | Traditional branch relation |
| [shanyin-iching](skills/shanyin-iching) | 9 7 7 8 8 8 | Hexagram 11 泰, changing line 1, resulting 46 升 |
| [shanyin-year-2027](skills/shanyin-year-2027) | 1996-04-18 life | A short 2027 reflection for life, relationships or work |

## Conventions and privacy

- Use Gregorian dates from 1901 through 2100 and standard UTC+8 time. Convert other zones separately. There is no historical daylight saving or true solar correction.
- BaZi years change at Li Chun, months at the twelve Jie and days at 23:00. A minute input assumes zero seconds. Omit uncertain times. Read lines of a hexagram from bottom to top.
- For private data, pipe a space-separated line into `node scripts/run.mjs --stdin` within the skill. Shell history, terminal logs and hosted AI conversations can retain input. Running locally avoids sending birth data to an agent.
- Treat these outputs as cultural information and reflection prompts. They cannot predict events or evaluate a relationship.

## Development

Run `npm ci --ignore-scripts` then `npm run check` to rebuild the bundled scripts and tables, run the tests and check for differences. Edit [src](src) and [tools/build.mjs](tools/build.mjs) for calculation changes. Use `npm run build` to regenerate. Tests include all 64 primary hexagrams, 200 lunar new years and 4,800 solar terms against the pinned calendar library.

[MIT](LICENSE) · Calendar tables are generated from [6tail/lunar-javascript](https://github.com/6tail/lunar-javascript) with [third-party notices](THIRD_PARTY_NOTICES.md). The license covers this repository. The separate [Shanyin website](https://x-taoism.com/) offers free tools and optional paid AI consultations. No site subscription is required here.
