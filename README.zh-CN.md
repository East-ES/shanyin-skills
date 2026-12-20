# 山隐观 · 七个离线民俗工具

[English](README.md) · [网页版工具](https://x-taoism.com/) · [分项下载](https://github.com/East-ES/shanyin-skills/releases/latest)

2027 年 2 月 5 日出生，为什么排盘显示丁未年，生肖却属马？[香港天文台年历](https://www.hko.gov.hk/tc/gts/time/calendar/pdf/files/2027.pdf)里，2 月 4 日立春，2 月 6 日才是正月初一。这里分别按立春换年柱、按春节换生肖。两个答案可以同时成立。

## 直接运行

安装 Node.js 20 或更高版本，下载仓库后即可离线使用，无需注册或配置 API 密钥。每条命令返回 JSON。

~~~sh
git clone https://github.com/East-ES/shanyin-skills.git
cd shanyin-skills
node skills/shanyin-bazi/scripts/run.mjs 2027-02-05 12:00
node skills/shanyin-zodiac/scripts/run.mjs 2027-02-05
node skills/shanyin-bazi/scripts/run.mjs 2027-02-04
~~~

第一条排盘得到丁未、壬寅、乙卯、壬午。最后一条只给立春当天的日期，会列出交节前后的两组可能结果，时柱留空。

## 让 AI 助手调用

~~~sh
npx skills add East-ES/shanyin-skills --list
npx skills add East-ES/shanyin-skills --skill shanyin-bazi
~~~

也可以把 [skills](skills) 下需要的整个子目录复制到兼容的助手技能目录，保留随附脚本和数据。安装后试问「只知道东八区 2027 年 2 月 4 日出生，哪些柱可以确定，哪些要看具体时间？」

| 独立技能 | 输入示例 | 用途 |
| --- | --- | --- |
| [四柱排盘](skills/shanyin-bazi) | 2027-02-05 12:00 | 按节气排年、月柱，标明交界时刻 |
| [五行计数](skills/shanyin-wuxing) | 2027-02-05 | 统计明见的天干地支，不计藏干和旺衰 |
| [生肖查询](skills/shanyin-zodiac) | 2027-02-05 | 按正月初一换生肖 |
| [农历节气](skills/shanyin-calendar) | 2027-02-04 | 查农历日期、闰月和本月节气 |
| [生肖关系](skills/shanyin-compatibility) | 鼠 牛 | 查传统地支关系 |
| [易经变卦](skills/shanyin-iching) | 9 7 7 8 8 8 | 自下而上输入六爻，得到泰卦、初爻动、升卦 |
| [2027 羊年](skills/shanyin-year-2027) | 1996-04-18 life | 选择生活、关系或工作主题，获得一条自省提示 |

## 使用边界与隐私

- 公历范围为 1901 至 2100 年，使用东八区标准时间。其他时区需自行转换，不校正真太阳时或历史夏令时。年柱以立春为界，月柱按十二节划分，日柱在 23 点切换。只写到分钟时秒数按零处理。
- 敏感资料建议直接在本机使用。可在技能目录下通过标准输入将一行空格分隔的数据传给 `node scripts/run.mjs --stdin`。终端历史、日志和在线 AI 对话都可能留存输入。
- 工具用于了解传统文化与自我反思，不能预测未来或判断关系好坏。[山隐观](https://shanyin.x-taoism.com/)另有可选的付费 AI 咨询，使用本仓库无需付费。

## 参与维护

修改 [src](src) 和 [构建脚本](tools/build.mjs)，执行 `npm ci --ignore-scripts`、`npm run build`、`npm test`。提交生成结果后，以 `npm run check` 核对构建一致性。测试将 200 个春节、4,800 个节气与锁定版本的历法库对照，并覆盖六十四卦。

本仓库按 [MIT 许可证](LICENSE) 发布。历表来自 [6tail/lunar-javascript](https://github.com/6tail/lunar-javascript)，详见[第三方许可](THIRD_PARTY_NOTICES.md)。网站的其他内容和服务不在本仓库授权范围内。
