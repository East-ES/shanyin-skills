import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, cpSync, rmSync, readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {Solar} from 'lunar-javascript';

const folder = id => 'skills/shanyin-'+id;
function invoke(id,args,input,root=folder(id)){
  return spawnSync(process.execPath,[join(root,'scripts/run.mjs'), ...args],{
    encoding:'utf8',input,timeout:5000,env:{...process.env,TZ:'America/Los_Angeles'}
  });
}
function run(id,...args) {
  const r=invoke(id,args);
  assert.equal(r.status,0,r.stderr);
  return JSON.parse(r.stdout);
}
test('every skill survives a standalone installation without the repository',()=>{
  const temp=mkdtempSync(join(tmpdir(),'shanyin-test-'));
  try {
    for(const [id,text] of Object.entries({bazi:'2027-02-05 12:00',wuxing:'2027-02-05',
      iching:'9 7 7 8 8 8', calendar:'2027-02-06',zodiac:'2027-02-06',
      'year-2027':'1996-04-18 life',compatibility:'龍 Rooster'})){
      const dest=join(temp,id);
      cpSync(folder(id),dest,{recursive:true});
      const r=invoke(id,['--stdin'],text,dest);
      assert.equal(r.status,0,r.stderr);
      assert.deepEqual(JSON.parse(r.stdout),run(id,...text.split(' ')));
    }
  } finally {rmSync(temp,{recursive:true,force:true})}
});
test('Chinese New Year and Li Chun are different boundaries',()=>{
  const exam=run('bazi','2027-02-05','12:00');
  assert.deepEqual(exam.variants[0].pillars,['丁未','壬寅','乙卯','壬午']);
  assert.equal(exam.lunarZodiac.animal,'马');
  assert.equal(run('zodiac','2027-02-06').animal,'羊');
  const edge=run('bazi','2027-02-04');
  assert.deepEqual(edge.variants.map(x=>x.pillars[0]),['丙午','丁未']);
  assert.equal(run('bazi','2027-02-04','09:46:17').variants[0].pillars[0],'丙午');
  assert.equal(run('bazi','2027-02-04','09:46:18').variants[0].pillars[0],'丁未');
  assert.equal(run('bazi','2000-01-07','23:00').variants[0].pillars[2],'乙丑');
});
test('unknown time never invents a fourth pillar',()=>{
  assert.deepEqual(run('wuxing','2027-02-05','12:00').variants[0].counts,{木:3,火:2,土:1,金:0,水:2});
  const v=run('wuxing','2000-02-29').variants[0];
  assert.equal(v.pillars.length,3);assert.equal(Object.values(v.counts).reduce((a,b)=>a+b),6);
});
test('calendar handles leap months and the December solstice',()=>{
  assert.deepEqual(run('calendar','2023-03-22').lunar,{year:2023,month:2,leap:true,day:1});
  assert.equal(run('calendar','2027-02-06').lunar.day,1);
  assert.equal(run('calendar','2027-12-01').termsInMonth[1].term,'冬至');
  for(const date of ['1901-01-01','2100-12-31','2033-12-28','1984-11-23']){
    const l=Solar.fromYmd(...date.split('-').map(Number)).getLunar();
    assert.deepEqual(run('calendar',date).lunar,{year:l.getYear(),month:Math.abs(l.getMonth()),leap:l.getMonth()<0,day:l.getDay()});
  }
});
test('200 annual boundaries and 4800 solar terms are consistent across skills',()=>{
  const data=id=>JSON.parse(readFileSync(join(folder(id),'scripts/calendar.json')));
  const {solar,months}=data('calendar'), {starts,cuts}=data('bazi');
  assert.equal(solar.length,200);assert.deepEqual(data('zodiac').starts,starts);
  for(let i=0;i<200;i++){
    const y=1901+i;
    const first=months.find(m=>m[1]===y&&m[2]===1);
    assert.equal(new Date(first[0]*86400000).toISOString().slice(0,10),starts[i]);
    assert.equal(solar[i].length,24);
    solar[i].forEach((t,j)=>{
      const time=new Date(t*1000);
      assert.equal(time.getUTCFullYear(),y);
      assert.equal(time.getUTCMonth(),Math.floor(j/2));
      if(j%2===0)assert.equal(time.getUTCDate()*86400+time.getUTCHours()*3600+time.getUTCMinutes()*60+time.getUTCSeconds(),cuts[i][j/2]);
    });
  }
});
test('all 64 hexagrams are distinct and changes use the bottom line first',()=>{
  const ids=new Set();
  for(let n=0;n<64;n++){
    const a=run('iching',...Array.from({length:6},(_,i)=>n>>i&1?'7':'8'));
    assert.deepEqual(a.original,a.resulting);ids.add(a.original.number);
  }
  assert.equal(ids.size,64);
  const x=run('iching','9','7','7','8','8','8');
  assert.equal(x.original.number,11);assert.deepEqual(x.moving,[1]);assert.equal(x.resulting.number,46);
});
test('traditional signs and seasonal prompts',()=>{
  assert.equal(run('compatibility','Dragon','雞').relation,'六合');
  assert.equal(run('compatibility','鼠','马').relation,'六冲');
  assert.equal(run('year-2027','1996-04-18','life').animal,'鼠');
});
test('malformed arguments exit before producing any result',()=>{
  for(const [id,...args] of [['calendar','1900-12-31'],['zodiac','2025-02-29'],['bazi','2027-12-12','24:00'],
    ['bazi','2027-12-12',''],['iching','0','7','8','9','7','6'],['compatibility','Rat','lion'],
    ['year-2027','1996-04-18','other']]){
    const r=invoke(id,args);assert.equal(r.status,2);assert.equal(r.stdout,'');
  }
});
