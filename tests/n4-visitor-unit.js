'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const boot=require('./helpers/boot-runtime'),ledger=require('../docs/n4-kotoba-coverage.json');

module.exports=function visitorReception(){
  const reviews={'n5-v-21-greetings-013':{rating:'easy',due:'2030-02-10'},'n4-v-171':{rating:'again',due:'2030-02-11'},'n4-k-19':{rating:'good',due:'2030-02-12'}};
  const best={'N4-pengumuman-sekolah-reading':67,'N4-pengumuman-sekolah-listening':100};
  const b=boot({storedProgress:{reviews,best}}),c=b.context,d=b.data.jlpt,u=c.TENKA_N4_VISITORS;
  const rec=ledger.appliedUnits.find(x=>x.unitId===u.id),prev=ledger.appliedUnits.find(x=>x.unitId==='rapat-penyambutan');
  const rows=rec.reviewedRows.map(x=>x.row),ids=rec.reviewedRows.map(x=>x.cardId);
  const group=require('../docs/n4-early-verbs.json').openAtThisStage.find(x=>x.topic.startsWith('Requests, replies')).rows;
  assert.deepEqual(rows.slice().sort((a,b)=>a-b),group.filter(i=>prev.remainingEarlyRows.includes(i)));
  assert.deepEqual([...rows,...rec.remainingEarlyRows].sort((a,b)=>a-b),prev.remainingEarlyRows);
  assert.equal(rec.remainingEarlyRows.length,34);
  assert.deepEqual(Array.from(u.vocab),[...ids,...rec.reused]);assert.equal(new Set(u.vocab).size,15);
  const all=[...d.N4.vocab,...d.N5.vocab],get=id=>all.find(x=>x.id===id);
  for(const r of rec.reviewedRows){
    const k=get(r.cardId);assert.equal(k.term,r.term);assert.equal(k.reading,r.reading);
    assert(all.every(x=>x===k||(x.term!==k.term&&x.reading!==k.reading)),r.term+' duplicated');
    const refs=ledger.entries.find(x=>x.cardId===k.id).referenceMatches;
    assert.equal(new Set(refs.map(x=>new URL(x.url).hostname)).size,2);
    assert(refs.every(x=>x.topic===k.term&&rec.sourcePages.includes(x.url)));
    for(const f of ['example','extraExample'])assert(k[f]&&k[f+'Reading']&&k[f+'Meaning']&&!/\p{Script=Han}/u.test(k[f+'Reading']));
    assert.notEqual(k.example,k.extraExample);assert.notEqual(k.exampleMeaning,k.extraExampleMeaning);
  }
  for(const [a,y] of [['n4-v-220','n4-v-221'],['n4-v-222','n4-v-223'],['n4-v-223','n5-v-19-verbs-b-025'],['n4-v-222','n5-v-21-greetings-013'],['n4-v-228','n4-v-171']]){
    assert(!c.TENKA_N4_QUIZ.allowed(get(a),get(y))&&!c.TENKA_N4_QUIZ.allowed(get(y),get(a)));
  }
  const snapshot=JSON.stringify(b.data);
  vm.runInContext(fs.readFileSync('content-pack-v57.js','utf8'),c);assert.equal(JSON.stringify(b.data),snapshot);
  for(const level of ['N5','N3','N2','N1']){c.openLevel(level);assert(!b.html.includes(u.title));c.openN4Practice(u.id,'cards');assert.equal(b.state.view,'level');}
  c.openLevel('N4');assert(b.html.includes(u.title));c.openN4Practice(u.id,'cards');
  assert.deepEqual(Array.from(b.state.cards,x=>x.id),Array.from(u.vocab));
  for(const id of ids){
    assert.equal(b.state.cards[b.state.cardIndex].id,id);assert(b.html.includes(get(id).extraExampleReading));
    c.rateCard('good');
  }

  // Read the two rules on the sign and the actual arrival times in the question.
  const sign=u.reading[0],before=sign.jp.match(/午前(\d+)時より前に着いた方は([^で、]+)で/),from=sign.jp.match(/午前(\d+)時以降に着いた方は([^で、]+)で/);
  assert(before&&from);assert.equal(before[1],from[1]);
  const gate=m=>m<60*Number(before[1])?before[2]:from[2],label={'西口':'pintu barat','正面入口':'pintu utama'};
  assert.deepEqual([599,600,601].map(gate),['西口','正面入口','正面入口']);
  const times=Array.from(sign.question.matchAll(/(\d{2})\.(\d{2})/g),x=>Number(x[1])*60+Number(x[2]));
  assert.equal(times.length,2);
  const keys={
    'pintu-pagi':['Ayu di '+label[gate(times[0])]+'; Budi di '+label[gate(times[1])]+'.','予約のメールを拝見','画面でも構いません'],
    'izin-foto':['Pilih sudut yang hanya memuat karya, tanpa memindahkan apa pun.','作品の写真は撮っても構いません','名札が写る写真はご遠慮','作品も名札も動かさないで'],
    'hadiah-pinjaman':['Tawarkan buku merah; buku biru harus dikembalikan kepada Mori.','森先生が赤い絵本を二冊くださいました','子どもたちへのプレゼント','青い絵本は今日だけ先生からお借りした','先生にお返しします'],
    'dua-rombongan':['Hayashi menjemput di stasiun; Yamada menunggu di sekolah.','受付の林です','私が行くつもりでしたが','駅へは私が参ります','私は学校の入口で待ちます'],
    'denah-kursi':['Petugas melihat undangan, tamu melihat denah kursi; hanya penulisan nama yang diperbaiki.','招待状を拝見しても','座席表をご覧ください','名前の字が違います','席はそのままで、お名前を直します'],
    'pilihan-minum':['Sedikit air putih yang tidak dingin.','お茶は遠慮します','お水を少しいただきます','冷たくない方がいいです']
  };
  assert.equal(new Set([...u.reading,...u.listening].map(x=>x.jp)).size,6);
  for(const mode of ['reading','listening']){
    c.openLevel('N4');c.openN4Practice(u.id,mode);assert.equal(b.state.quiz.items.length,3);
    assert.deepEqual(Array.from(u[mode],p=>p.id),rec[mode]);
    for(const [i,p] of u[mode].entries()){
      const q=b.state.quiz.items[i],[key,...clues]=keys[p.id];
      assert(clues.every(x=>p.jp.includes(x)),p.id);assert.equal(q.choices[q.answer],key);assert.equal(new Set(q.choices).size,4);
      assert(!b.html.includes(p.idn)&&!b.html.includes(p.why)&&!/\p{Script=Han}/u.test(p.kana));
      if(mode==='reading')assert(b.html.includes(p.jp)&&b.html.includes(p.kana));
      else{assert(!b.html.includes(p.jp)&&!b.html.includes(p.kana));c.replayPassage();assert.equal(b.spoken.at(-1),p.kana);}
      c.answerQuiz(mode==='listening'&&i<2?(q.answer+1)%4:q.answer);b.advance(720);
    }
    for(const p of u[mode])assert(b.html.includes(p.idn)&&b.html.includes(p.why));
  }
  const restored=boot({storedProgress:JSON.parse(b.storage['tenka-progress'])}).state.progress;
  assert.equal(restored.best['N4-menerima-tamu-reading'],100);assert.equal(restored.best['N4-menerima-tamu-listening'],33);
  for(const [id,v] of Object.entries(best))assert.equal(restored.best[id],v);
  for(const [id,v] of Object.entries(reviews))assert.deepEqual(JSON.parse(JSON.stringify(restored.reviews[id])),v);
  assert(ids.every(id=>restored.reviews[id]));console.log('N4 visitor reception: 11 new and 4 reused cards, 6 evidence-backed decisions, inclusive arrival boundary, document roles, separate results and old progress passed.');
};
if(require.main===module)module.exports();
