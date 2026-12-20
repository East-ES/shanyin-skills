const order = [7, 3, 5, 1, 6, 2, 4, 0];
const numbers = [
  [1, 43, 14, 34, 9, 5, 26, 11],
  [10, 58, 38, 54, 61, 60, 41, 19],
  [13, 49, 30, 55, 37, 63, 22, 36],
  [25, 17, 21, 51, 42, 3, 27, 24],
  [44, 28, 50, 32, 57, 48, 18, 46],
  [6, 47, 64, 40, 59, 29, 4, 7],
  [33, 31, 56, 62, 53, 39, 52, 15],
  [12, 45, 35, 16, 20, 8, 23, 2],
];
const titles =
  '乾 坤 屯 蒙 需 讼 师 比 小畜 履 泰 否 同人 大有 谦 豫 随 蛊 临 观 噬嗑 贲 剥 复 无妄 大畜 颐 大过 坎 离 咸 恒 遁 大壮 晋 明夷 家人 睽 蹇 解 损 益 夬 姤 萃 升 困 井 革 鼎 震 艮 渐 归妹 丰 旅 巽 兑 涣 节 中孚 小过 既济 未济'.split(
    ' ',
  );
const images = '天 泽 火 雷 风 水 山 地'.split(' ');
function identify(lines) {
  const trigram = i => order.indexOf(lines[i]%2 + 2*(lines[i+1]%2) + 4*(lines[i+2]%2));
  const lower = trigram(0), upper = trigram(3);
  const number = numbers[lower][upper];
  return {number, name:titles[number-1], lower:images[lower], upper:images[upper]};
}
function run(args) {
  if (args.length !== 6 || args.some(n => !/^[6789]$/.test(n)))
    throw Error('Expected six bottom-to-top lines, each one of 6 7 8 9');
  const lines = args.map(Number);
  const moving = lines.flatMap((n,i) => n===6 || n===9 ? [i+1] : []);
  const changed = lines.map(n => n===6 ? 7 : n===9 ? 8 : n);
  return {original:identify(lines), moving, resulting:identify(changed)};
}
