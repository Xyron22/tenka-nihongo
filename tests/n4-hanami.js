'use strict';
const assert = require('node:assert/strict');
const boot = require('./helpers/boot-runtime');
const ledger = require('../docs/n4-kotoba-coverage.json');
const map = require('../docs/n4-early-verbs.json');

module.exports = function hanami() {
  const earlier = {
    best:{'N4-cek-lintas-topik-1-reading':100,'N4-cek-lintas-topik-1-listening':80},
    diagnosticFirst:{'N4-cek-lintas-topik-1-reading':60,'N4-cek-lintas-topik-1-listening':80},
    quizRuns:{'N4-cek-lintas-topik-1-reading':2,'N4-cek-lintas-topik-1-listening':1},
    reviews:{'n5-v-19-verbs-b-024':{rating:'good',due:'2030-03-01'}}
  };
  const b=boot({storedProgress:earlier}), c=b.context, u=c.TENKA_N4_HANAMI;
  const prev=ledger.appliedUnits.find(v=>v.unitId==='menerima-tamu'), rec=ledger.appliedUnits.find(v=>v.unitId===u.id);
  const rows=rec.reviewedRows.map(r=>r.row), ids=rec.reviewedRows.map(r=>r.cardId);
  const movement=map.openAtThisStage.find(g=>g.topic.startsWith('Getting around')).rows.filter(n=>prev.remainingEarlyRows.includes(n));
  assert.deepEqual(movement.filter(n=>!rows.includes(n)),[82]); // The train/service sense is deferred.
  assert(rows.every(n=>movement.includes(n))); assert.equal(new Set(rows).size,11);
  assert.deepEqual([...rows,...rec.remainingEarlyRows].sort((x,y)=>x-y),prev.remainingEarlyRows);
  assert.equal(rec.remainingEarlyRows.length,23);
  assert.deepEqual(Array.from(u.vocab),[...ids,...rec.reused]); assert.equal(new Set(u.vocab).size,14);
  const all=[...b.data.jlpt.N4.vocab,...b.data.jlpt.N5.vocab], get=id=>all.find(v=>v.id===id);
  const examples=new Set();
  for(const r of rec.reviewedRows){
    const word=get(r.cardId);
    assert.equal(word.term,r.term); assert.equal(word.reading,r.reading);
    assert.equal(all.filter(v=>v.term===word.term).length,1,'same written target: '+r.term);
    for(const k of ['example','extraExample']){
      assert(word[k+'Reading']&&!/[\p{Script=Han}0-9]/u.test(word[k+'Reading'])&&word[k+'Meaning']&&word.note);
      assert(!examples.has(word[k])); examples.add(word[k]);
    }
    const refs=ledger.entries.find(e=>e.cardId===word.id).referenceMatches;
    assert.equal(new Set(refs.map(v=>new URL(v.url).hostname)).size,2);
    assert(refs.every(v=>rec.sourcePages.includes(v.url)));
  }
  assert.equal(examples.size,22);
  const broadcast=ledger.entries.find(e=>e.term==='放送');assert(broadcast.referenceMatches.some(v=>v.source==='bunpro'&&v.level==='N3'));
  const dusk=get('n4-v-239'),give=get('n5-v-19-verbs-b-024');
  assert.equal(dusk.reading,give.reading);assert.notEqual(dusk.meaning,give.meaning);
  for(const [x,y] of [[dusk,give],[get('n4-v-229'),get('n4-v-230')],[get('n4-v-235'),get('n5-v-19-verbs-a-015')]]){
    assert(!c.TENKA_N4_QUIZ.allowed(x,y)&&!c.TENKA_N4_QUIZ.allowed(y,x),'ambiguous alternative '+x.term);
  }

  // Derive the only feasible choice from the three separate times on the Japanese notice.
  const notice=u.reading.find(x=>x.id==='lampu-gerbang'), parseJP=([,h,m])=>(12+Number(h))*60+Number(m||0);
  const times=[...notice.jp.matchAll(/午後(\d+)時(?:(\d+)分)?/g)].map(parseJP);
  assert.equal(times.length,3);const [sunset,lights,close]=times;assert(sunset<lights&&lights<close);
  const minutes=v=>{const [,h,m]=v.match(/(\d+)\.(\d+)/);return Number(h)*60+Number(m);};
  const choices=[notice.correct,...notice.wrong], feasible=choices.filter(v=>minutes(v)>=lights&&minutes(v)<close);
  assert.equal(feasible.length,1);assert(choices.some(v=>minutes(v)>=sunset&&minutes(v)<lights));
  const keys={
    'akar-sakura':['Memotret dari luar garis putih, lalu membuka tikar setelah menyeberangi jembatan.','白い線の外','橋を渡った先','手前の広場にはシートを広げない'],
    'lampu-gerbang':[feasible[0],'門を飾るライト','中で写真を撮りたい','それまでに外へ出て'],
    'tiket-pulang':['Budi ke pintu utara; Hana ke loket pintu selatan.','白い券の方は北口','券がまだない方は、まず南口の売り場'],
    'bekal-hujan':['Makan bekal di tempat beratap dahulu, lalu memotret setelah hujan reda.','先に屋根のある所でお弁当','雨がやんでから撮ろう'],
    'tas-kuning':['Datang ke pos di samping jembatan dan menyebutkan isi tas.','橋の横の案内所','中に何が入っているか','今日は六時まで'],
    'bunga-kertas':['Masukkan bunga merah ke kotak; biarkan bunga putih di meja.','赤い花は乾いた','白い花は裏がまだぬれている','机の上に置いたまま']
  };
  const passages=[...u.reading,...u.listening];assert.equal(new Set(passages.map(x=>x.jp)).size,6);
  const others=Object.values(c).filter(v=>v!==u&&Array.isArray(v?.reading)&&Array.isArray(v.listening)).flatMap(v=>[...v.reading,...v.listening]);
  assert(passages.every(p=>!others.some(y=>y.jp===p.jp||y.kana===p.kana)));
  for(const level of ['N5','N3','N2','N1']){c.openLevel(level);assert(!b.html.includes(u.title));c.openN4Practice(u.id,'cards');assert.equal(b.state.view,'level');}
  c.openLevel('N4');assert(b.html.includes(u.title));c.openN4Practice(u.id,'cards');
  assert.deepEqual(Array.from(b.state.cards,x=>x.id),Array.from(u.vocab));
  for(const id of ids){assert.equal(b.state.cards[b.state.cardIndex].id,id);assert(b.html.includes(get(id).extraExampleReading));c.rateCard('good');}
  for(const mode of ['reading','listening']){
    c.openLevel('N4');c.openN4Practice(u.id,mode);
    assert.deepEqual(Array.from(u[mode],p=>p.id),rec[mode]);
    for(const [i,p] of u[mode].entries()){
      const item=b.state.quiz.items[i],[answer,...clues]=keys[p.id]; assert(clues.every(q=>p.jp.includes(q)),p.id);
      assert.equal(item.choices[item.answer],answer);assert.equal(new Set(item.choices).size,4);
      assert(!/[\p{Script=Han}0-9]/u.test(p.kana)&&p.idn&&p.why&&!b.html.includes(p.why));
      if(mode==='listening'){assert(!b.html.includes(p.jp)&&!b.html.includes(p.kana));c.replayPassage();assert.equal(b.spoken.at(-1),p.kana);}
      else{assert(b.html.includes(p.jp)&&b.html.includes(p.kana));}
      c.answerQuiz(mode==='reading'&&i===0?(item.answer+1)%4:item.answer);b.advance(720);
    }
    for(const p of u[mode])assert(b.html.includes(p.idn)&&b.html.includes(p.why));
  }
  const saved=boot({storedProgress:JSON.parse(b.storage['tenka-progress'])}).state.progress;
  for(const [type,obj] of Object.entries(earlier))for(const [k,value] of Object.entries(obj))
    assert.equal(JSON.stringify(saved[type][k]),JSON.stringify(value),'old '+type+'/'+k);
  assert.equal(saved.best['N4-hanami-senja-reading'],67);assert.equal(saved.best['N4-hanami-senja-listening'],100);
  assert(ids.every(id=>saved.reviews[id]));assert.equal(saved.diagnosticFirst['N4-hanami-senja-reading'],undefined);
  console.log('N4 hanami: 11 new words, 22 examples, 3 reused IDs, 6 distinct evidence-based decisions; lamp time, kana replay, saved ratings and earlier diagnostic scores passed.');
};
if(require.main===module)module.exports();
