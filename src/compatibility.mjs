function run(args) {
  const names = 'rat ox tiger rabbit dragon snake horse goat monkey rooster dog pig'.split(' ');
  const animal = raw => {
    const value = raw.toLowerCase();
    const english = names.indexOf(value === 'sheep' ? 'goat' : value);
    const ch = ({龍:'龙',馬:'马',雞:'鸡',豬:'猪'})[value] || value;
    const id = english >= 0 ? english : ch.length === 1 ? animals.indexOf(ch) : -1;
    if (id < 0) throw Error('Use one Chinese zodiac sign or English name per argument');
    return id;
  };
  if (args.length !== 2) throw Error('Expected two animal signs');
  const [a,b] = args.map(animal);
  const n = Math.abs(a-b);
  const relation = !n ? '同生肖' : (a+b)%12 === 1 ? '六合' :
    n%4 === 0 ? '三合中的两支' : n === 6 ? '六冲' : '其他';
  return {animals:[animals[a],animals[b]],branches:[branches[a],branches[b]],relation};
}
