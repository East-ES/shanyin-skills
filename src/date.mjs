const animals = '鼠牛虎兔龙蛇马羊猴鸡狗猪';
const stems = '甲乙丙丁戊己庚辛壬癸', branches = '子丑寅卯辰巳午未申酉戌亥';
const mod = (n, m) => ((n % m) + m) % m;
const ganzhi = n => stems[mod(n,10)] + branches[mod(n,12)];
const dayMs = 86400000;
function parseDay(value) {
  if (!/^\d{4}-\d\d-\d\d$/.test(value)) throw Error('Use YYYY-MM-DD');
  const [y,m,d] = value.split('-').map(Number);
  const stamp = Date.UTC(y,m-1,d);
  if (y < 1901 || y > 2100 || new Date(stamp).toISOString().slice(0,10) !== value)
    throw Error('Expected a valid Gregorian date in 1901–2100');
  return {y,m,d,stamp};
}
function animalYear(day) {
  const {y,stamp} = day;
  const newYear = table.starts[y-1901];
  const year = y - Number(stamp < Date.parse(newYear));
  return {animal:animals[(year-4)%12], year, stemBranch:ganzhi(year-4), springFestival:newYear};
}
