const elements = '木火土金水';
const terms = '小寒 立春 惊蛰 清明 立夏 芒种 小暑 立秋 白露 寒露 立冬 大雪'.split(' ');
function summarize(pillars) {
  const counts = Object.fromEntries([...elements].map(e => [e,0]));
  const stemElement = c => elements[Math.floor(stems.indexOf(c)/2)];
  for (const [a,b] of pillars) {
    counts[stemElement(a)]++;
    counts['水土木木土火火土金金土水'[branches.indexOf(b)]]++;
  }
  return {dayElement:stemElement(pillars[2][0]), counts};
}

function run(args) {
  const [date,clock] = args;
  if (args.length > 2 || (clock !== undefined && !/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(clock)))
    throw Error('Expected YYYY-MM-DD [HH:mm[:ss]] in UTC+8');
  const day = parseDay(date);
  const {y,m,d,stamp} = day;
  const [hour,min,sec=0] = (clock || '00:00').split(':').map(Number);
  // Store the Jie at the start of each solar month as seconds since day zero.
  const cut = table.cuts[y-1901][m-1];
  const sameDay = Math.floor(cut/86400) === d;
  const before = d*86400 + hour*3600 + min*60 + sec < cut;
  // 2000-01-07 is a Jia-Zi day. This convention changes the day at 23:00.
  const dn = (stamp-Date.UTC(2000,0,7))/dayMs + Number(hour===23);
  const variants = (!clock && sameDay ? [true,false] : [before]).map(prior => {
    const month = m - Number(prior);
    const year = y - Number(month < 2);
    const pillars = [ganzhi(year-4), ganzhi((year-4)*12 + 2 + mod(month-2,12)), ganzhi(dn)];
    if (clock) {
      const h = Math.floor((hour+1)/2)%12;
      pillars.push(stems[mod(2*dn+h,10)] + branches[h]);
    }
    return {period: prior ? 'before' : 'from', pillars, ...summarize(pillars)};
  });
  return {zone:'UTC+08:00',hourKnown:Boolean(clock),monthBoundary:terms[m-1],
    boundaryTimeOnDate:sameDay ? new Date((cut%86400)*1000).toISOString().slice(11,19) : null,
    lunarZodiac:animalYear(day),variants};
}
