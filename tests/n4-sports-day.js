'use strict';
const assert = require('node:assert/strict');
const boot = require('./helpers/boot-runtime');
const ledger = require('../docs/n4-kotoba-coverage.json');

module.exports = function sportsDay() {
  const old = {
    reviews:{'n4-v-132':{rating:'good',due:'2030-05-05'},'n4-v-239':{rating:'again',due:'2030-05-06'}},
    best:{'N4-hanami-senja-reading':67,'N4-hanami-senja-listening':100,'N4-cek-lintas-topik-1-reading':100,'N5-mix':80,'KAIGO-kaigo':70},
    quizRuns:{'N4-hanami-senja-reading':1,'N4-cek-lintas-topik-1-reading':2},
    diagnosticFirst:{'N4-cek-lintas-topik-1-reading':60}
  };
  const b=boot({storedProgress:old}), c=b.context, u=c.TENKA_N4_SPORTS_DAY;
  const previous=ledger.appliedUnits.find(x=>x.unitId==='hanami-senja'), record=ledger.appliedUnits.find(x=>x.unitId===u.id);
  const rows=record.reviewedRows, ids=rows.map(v=>v.cardId);
  assert.deepEqual([...rows.map(v=>v.row),...record.remainingEarlyRows].sort((a,b)=>a-b),previous.remainingEarlyRows);
  assert.equal(rows.length,8); assert.equal(record.remainingEarlyRows.length,15);
  assert.deepEqual(Array.from(u.vocab),[...ids,...record.reused]);assert.equal(new Set(u.vocab).size,11);
  const all=[...b.data.jlpt.N4.vocab,...b.data.jlpt.N5.vocab], card=id=>all.find(v=>v.id===id);
  const examples=new Set(all.filter(v=>!ids.includes(v.id)).flatMap(v=>[v.example,v.extraExample]).filter(Boolean));
  for(const row of rows) {
    const v=card(row.cardId), e=ledger.entries.find(x=>x.cardId===v.id);
    assert.equal(v.term,row.term);assert.equal(v.reading,row.reading);assert.equal(all.filter(x=>x.term===row.term).length,1);
    assert.equal(new Set(e.referenceMatches.map(r=>new URL(r.url).hostname)).size,2);
    assert(e.referenceMatches.every(r=>record.sourcePages.includes(r.url)));
    for(const field of ['example','extraExample']) {
      assert(v[field]&&!examples.has(v[field]));examples.add(v[field]);
      assert(v[field+'Reading']&&!/[\p{Script=Han}0-9]/u.test(v[field+'Reading'])&&v[field+'Meaning']&&v.note);
    }
  }
  assert(!c.TENKA_N4_QUIZ.allowed(card('n4-v-240'),card('n4-v-132'))); // competition vs match
  const allPassages=[...u.reading,...u.listening];
  const others=Object.values(c).filter(x=>x!==u&&Array.isArray(x?.reading)&&Array.isArray(x.listening)).flatMap(x=>[...x.reading,...x.listening]);
  for(const key of ['id','jp','kana','question']) {
    assert.equal(new Set(allPassages.map(p=>p[key])).size,6);
    assert(allPassages.every(p=>!others.some(o=>o[key]===p[key])));
  }

  // Reconstruct the flags and heats from the Japanese, without taking the correct option as an input.
  const board=u.reading.find(p=>p.id==='papan-poin').jp;
  const points=Object.fromEntries(Array.from(board.matchAll(/(赤組|白組)(\d+)点/g),m=>[m[1],Number(m[2])]));
  const delta=Number(board.match(/勝った組には(\d+)点を足します/)[1]);
  const [,subject,opponent,verb]=board.match(/(赤組|白組)が(赤組|白組)に(負けました|勝ちました)/);
  const victor=verb==='負けました'?opponent:subject,leader=()=>Object.keys(points).sort((x,y)=>points[y]-points[x])[0];
  assert.equal(Object.keys(points).length,2);const before=leader();points[victor]+=delta;
  const winner=leader();assert.notEqual(points['赤組'],points['白組']);assert.notEqual(before,winner,'the last game reverses the lead');
  const flag='Tim '+({'赤組':'merah','白組':'putih'}[winner])+', '+points[winner]+' poin.';
  const schedule=u.reading.find(p=>p.id==='giliran-start').jp;
  const [former,total]=schedule.match(/(\d+)人から(\d+)人に増えました/).slice(1).map(Number);
  const size=Number(schedule.match(/1組(\d+)人/)[1]),hour=Number(schedule.match(/1組目は(\d+)時に/)[1]),step=Number(schedule.match(/(\d+)分ごと/)[1]);
  assert(total>former&&total%size===0);const minutes=hour*60+(total/size-1)*step;
  const time='Pukul '+Math.floor(minutes/60)+'.'+String(minutes%60).padStart(2,'0')+'.';
  const decisions={
    'papan-poin':[flag,'負けた組の点は変わりません','点が多い組に旗を'],
    'giliran-start':[time,'全員が1回ずつ','次の組がスタート'],
    'pesan-sebelum-lomba':['Adik laki-laki mendoakan penulis sebelum lomba; siapa yang menang belum diketahui.','妹と競争する前に','弟が私に','勝てるように祈ってる','スタートの線に妹と並んだ'],
    'tugas-garis-akhir':['Ke garis akhir untuk membagikan air.','私は走らない','ゴールで水を渡す','入口にはミキさん'],
    'pujian-pelatih':['Karena Ken menyemangati temannya setelah tongkat estafet terjatuh.','チームは二番','バトンを落とした友だち','最後まで一緒に頑張ろう','先生が聞いていた'],
    'dua-pencatat':['Mereka ingin memakai satu-satunya pena lebih dulu.','二人が書いた点は同じ','ペンが一本しかなくて','どちらが先に使うか']
  };
  for(const other of ['N5','N3','N2','N1']) {
    c.openLevel(other);assert(!b.html.includes(u.title));c.openN4Practice(u.id,'reading');assert.equal(b.state.view,'level');
  }
  c.openLevel('N4');assert(b.html.includes(u.title));c.openN4Practice(u.id,'cards');
  assert.deepEqual(Array.from(b.state.cards,v=>v.id),Array.from(u.vocab));
  for(const id of ids){assert.equal(b.state.cards[b.state.cardIndex].id,id);assert(b.html.includes(card(id).extraExampleReading));c.rateCard('good');}
  for(const mode of ['reading','listening']) {
    c.openLevel('N4');c.openN4Practice(u.id,mode);
    assert.deepEqual(Array.from(u[mode],p=>p.id),record[mode]);
    for(const [i,p] of u[mode].entries()){
      const item=b.state.quiz.items[i],[answer,...clues]=decisions[p.id];
      assert(clues.every(s=>p.jp.includes(s)),p.id);assert.equal(item.choices[item.answer],answer);
      assert.equal(item.choices.length,4);assert.equal(new Set(item.choices).size,4);
      assert(p.idn&&p.why&&!b.html.includes(p.idn)&&!b.html.includes(p.why));
      assert(!/[\p{Script=Han}0-9]/u.test(p.kana));
      if(mode==='listening'){assert(!b.html.includes(p.jp)&&!b.html.includes(p.kana));c.replayPassage();assert.equal(b.spoken.at(-1),p.kana);}
      else assert(b.html.includes(p.jp)&&b.html.includes(p.kana));
      c.answerQuiz(mode==='listening'&&i===0?(item.answer+1)%4:item.answer);b.advance(720);
    }
    for(const p of u[mode])assert(b.html.includes(p.idn)&&b.html.includes(p.why));
  }
  const saved=boot({storedProgress:JSON.parse(b.storage['tenka-progress'])}).state.progress;
  for(const [kind,entries] of Object.entries(old))for(const [key,val] of Object.entries(entries))
    assert.equal(JSON.stringify(saved[kind][key]),JSON.stringify(val),'old progress '+kind+'/'+key);
  assert.equal(saved.best['N4-hasil-lomba-reading'],100);assert.equal(saved.best['N4-hasil-lomba-listening'],67);
  assert(ids.every(id=>saved.reviews[id]));assert.equal(saved.diagnosticFirst['N4-hasil-lomba-reading'],undefined);
  console.log('N4 sports day: 8 new words, 16 examples, 3 reused IDs, 6 distinct decisions; flag from final totals, start from entries per heat, kana replay and earlier scores passed.');
};
if(require.main===module)module.exports();
