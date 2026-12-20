const notes=[
 ['归拢','从桌上那叠散纸开始，把一直挂心的事写到一页上。'],
 ['松土','把计划里最费劲的一环拆小，留一块空地试试新办法。'],
 ['定向','从三件都想做的事里，只选一件作为开年的第一步。'],
 ['安顿','给自己留一个不被打断的傍晚，重新布置最常坐的角落。'],
 ['落笔','把想了很久的点子写成一页草稿，找一位信任的人读一读。'],
 ['留白','把日历里一项可去可不去的安排，换成一场自己的散步。'],
 ['换景','换条常走的路，给反复打转的问题找一个新视角。'],
 ['新章','本命年适合写一封给来年自己的信，记下今天珍惜的三件事。'],
 ['试水','先给新爱好一个下午，再决定要不要为它留出整个春天。'],
 ['精简','删去一条沿用已久却没什么帮助的规则，看看生活会怎样。'],
 ['相伴','约一位许久没见的朋友喝茶，把一句惦念变成具体日期。'],
 ['蓄力','把一件想学的事放进每周日程，先从十五分钟开始。']
];
function run(args) {
  if (args.length !== 2 || !['work','relationships','life'].includes(args[1]))
    throw Error('Expected YYYY-MM-DD and work, relationships or life');
  const {animal} = animalYear(parseDay(args[0]));
  const [theme,reflection] = notes[animals.indexOf(animal)];
  const prompt = {
    work:'找一件愿意试两周的小事。到时你想看到什么变化？',
    relationships:'哪一句话，你希望下次能直接告诉对方？',
    life:'挑出一段想留给自己的时间。什么事情可以稍后再做？'
  }[args[1]];
  return {year:2027,animal,theme,reflection,prompt,kind:'creative reflection'};
}
