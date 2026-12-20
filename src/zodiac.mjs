function run(args) {
  if (args.length !== 1) throw Error('Expected one Gregorian date');
  return animalYear(parseDay(args[0]));
}
