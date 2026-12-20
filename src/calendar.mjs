function run(args) {
  if (args.length !== 1) throw Error('Expected one Gregorian date');
  const {y,stamp} = parseDay(args[0]);
  const ordinal = stamp/dayMs;
  const [start,year,signedMonth] = table.months.findLast(([from]) => from <= ordinal);
  const events = table.solar[y-1901].map((value,i) => ({
    term:table.labels[i], wallTime:new Date(value*1000).toISOString().slice(0,19)+'+08:00'
  }));
  return {lunar:{year,month:Math.abs(signedMonth),leap:signedMonth < 0,day:ordinal-start+1},
    termsOnDay:events.filter(e=>e.wallTime.startsWith(args[0])),
    termsInMonth:events.filter(e=>e.wallTime.startsWith(args[0].slice(0,7)))};
}
