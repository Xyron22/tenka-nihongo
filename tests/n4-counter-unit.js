'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const boot=require('./helpers/boot-runtime'),ledger=require('../docs/n4-kotoba-coverage.json'),ref=require('../docs/n4-early-verbs.json');
module.exports=function counterUnit(){
 const oldReview={'n5-v-13':{rating:'good',due:'2030-05-01'},'n4-v-179':{rating:'again',due:'2030-05-02'}};
 const oldBest={'N4-transportasi-reading':67,'N4-taman-listening':100};
 const b=boot({storedProgress:{reviews:oldReview,best:oldBest}}),c=b.context,d=b.data.jlpt,u=c.TENKA_N4_COUNTER;
 const all=[...d.N5.vocab,...d.N4.vocab],byId=new Map(all.map(x=>[x.id,x])),map=ledger.appliedUnits.find(x=>x.unitId===u.id);
 const newIds=ref.addedAtThisStage.map(x=>x.cardId);
 assert.deepEqual(Array.from(u.vocab),[...newIds,...map.reused]);assert.equal(new Set(u.vocab).size,12);
 for(const rec of [...ref.priorN5,...ref.priorN4,...ref.addedAtThisStage]){
  const card=byId.get(rec.cardId);assert(card);assert.equal(card.term,rec.term);assert.equal(card.reading,rec.reading);
  assert.equal(all.filter(x=>x.term===rec.term&&x.reading===rec.reading).length,1,rec.term+' has one canonical card');
 }
 const dispositions=[...ref.priorN5,...ref.priorN4,...ref.addedAtThisStage].map(x=>x.row).concat(ref.openAtThisStage.flatMap(g=>g.rows));
 assert.deepEqual(dispositions.sort((a,b)=>a-b),Array.from({length:85},(_,i)=>i+1),'numbered source window has no holes or double counting');
 assert.deepEqual(ref.priorN5.map(x=>x.row),[1,15,30,55]);assert.equal(ref.priorN4.length,10);
 assert.deepEqual(map.reviewedRows,ref.addedAtThisStage.map(({row,term,cardId})=>({row,term,cardId})));
 assert.equal(byId.get('n5-v-19-verbs-b-001').reading,'あく');assert.equal(byId.get('n5-v-13').term,'帰る');
 assert.equal(byId.get('n5-v-19-verbs-b-024').term,'くれる');
 for(const [i,id]of newIds.entries()){
  const card=byId.get(id),entry=ledger.entries.find(x=>x.cardId===id);
  assert.deepEqual(entry.referenceMatches.map(r=>r.url),[ref.source,ref.comparisonSource]);assert(!d.N5.vocab.some(x=>x.term===card.term||x.reading===card.reading));
  for(const ix of ['example','extraExample']){assert(card[ix].includes(['注意','拾','返事','準備','故障','壊れ','壊','間違え'][i]));assert(card[ix+'Meaning']&&card[ix+'Reading']&&!/\p{Script=Han}/u.test(card[ix+'Reading']));}
  assert.notEqual(card.example,card.extraExample);assert.notEqual(card.exampleMeaning,card.extraExampleMeaning);
 }
 const before=JSON.stringify(d);vm.runInContext(fs.readFileSync('content-pack-v53.js','utf8'),c);assert.equal(JSON.stringify(d),before);
 for(const [a,k]of [[194,119],[195,178],[196,197],[197,198],[197,164]]){
  const x=byId.get('n4-v-'+a),y=byId.get('n4-v-'+k);assert(!c.TENKA_N4_QUIZ.allowed(x,y)&&!c.TENKA_N4_QUIZ.allowed(y,x),x.term+' / '+y.term);
 }
 for(const level of ['N5','N3','N2','N1']){c.openLevel(level);assert(!b.html.includes(u.title));c.openN4Practice(u.id,'cards');assert.equal(b.state.view,'level');}
 c.openLevel('N4');assert(b.html.includes(u.title));c.openN4Practice(u.id,'cards');
 assert.deepEqual(Array.from(b.state.cards,x=>x.id),Array.from(u.vocab));
 for(const [i,id]of newIds.entries()){assert.equal(b.state.cards[b.state.cardIndex].id,id);assert(b.html.includes(byId.get(id).extraExampleMeaning));c.rateCard(i===1?'again':'good');}
 const expected={
  loker:['Di loket.','一階のロッカーは故障中','大きい荷物は二階のロッカーに入りません','受付でお預かりします'],
  konfirmasi:['Saat loket membalas bahwa ruangannya sudah ditetapkan.','送っただけでは','部屋が決まりました','返事が来たら'],
  payung:['Nama yang tertulis di gagang payung.','青い傘を二本','持ち手に書いてある名前','色だけでは'],
  kotak:['Membawa kotak beserta isinya ke loket.','捨てないで','中に大事な紙','箱はそのまま受付に'],
  nomor:['Pukul dua ke ruang 305.','三〇二号室','番号を間違えて','三〇五号室です','時間は二時のまま'],
  perlengkapan:['Pena saja.','紙はもうこちらで用意しました','ペンだけ','机もこちらで']
 };
 const passages=[c.TENKA_N4_KITCHEN,c.TENKA_N4_PLAN,c.TENKA_N4_PARK,c.TENKA_N4_TRANSIT,u].flatMap(g=>[...g.reading,...g.listening].map(p=>p.jp));assert.equal(new Set(passages).size,passages.length);
 for(const mode of ['reading','listening']){
  assert.deepEqual(Array.from(u[mode],p=>p.id),map[mode]);c.openLevel('N4');c.openN4Practice(u.id,mode);
  for(const [i,p]of u[mode].entries()){
   const item=b.state.quiz.items[i],[correct,...cues]=expected[p.id];assert(cues.every(s=>p.jp.includes(s)),p.id);assert.equal(item.choices[item.answer],correct);assert.equal(new Set(item.choices).size,4);
   assert(!/\p{Script=Han}/u.test(p.kana)&&p.kana.length>0);assert(!b.html.includes(p.idn)&&!b.html.includes(p.why));
   if(mode==='listening'){assert(!b.html.includes(p.jp)&&!b.html.includes(p.kana));c.replayPassage();assert.equal(b.spoken.at(-1),p.kana);}
   else assert(b.html.includes(p.jp)&&b.html.includes(p.kana));
   c.answerQuiz(i<(mode==='reading'?1:2)?(item.answer+1)%4:item.answer);b.advance(720);
  }
  for(const p of u[mode])assert(b.html.includes(p.jp)&&b.html.includes(p.idn)&&b.html.includes(p.why));
 }
 const saved=boot({storedProgress:JSON.parse(b.storage['tenka-progress'])}).state.progress;
 assert.equal(saved.best['N4-loket-warga-reading'],67);assert.equal(saved.best['N4-loket-warga-listening'],33);
 for(const [key,score]of Object.entries(oldBest))assert.equal(saved.best[key],score);
 for(const [key,record]of Object.entries(oldReview))assert.deepEqual(JSON.parse(JSON.stringify(saved.reviews[key])),record);
 for(const id of newIds)assert(saved.reviews[id]);
 console.log('N4 counter: 85 source dispositions; 8 new and 4 reused cards, 16 examples, 6 evidence-backed decisions, distinct saved scores and retained SRS passed.');
};
if(require.main===module)module.exports();
