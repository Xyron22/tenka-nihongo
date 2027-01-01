'use strict';
const assert=require('node:assert/strict'),boot=require('./helpers/boot-runtime'),ledger=require('../docs/n4-kotoba-coverage.json');
module.exports=function kitchenAudit(){
 const seed={reviews:{'n4-v-02':{rating:'good',due:'2031-02-01'}},best:{'N4-listening':80},quizRuns:{'N4-listening':3},grammarDone:{'n5-g-01':'old'},handoffDone:{'h-26':'old'}};
 const b=boot({storedProgress:seed}),c=b.context,u=c.TENKA_N4_KITCHEN,map=ledger.appliedUnits.find(x=>x.unitId===u.id),byId=new Map(b.data.jlpt.N4.vocab.map(x=>[x.id,x]));
 assert.deepEqual(new Set(u.vocab),new Set([...map.reviewedRows.map(x=>x.cardId),...map.reused]));assert.equal(new Set(u.vocab).size,u.vocab.length);
 assert.deepEqual([...map.reviewedRows.map(x=>x.row),...map.remainingRows175to212].sort((a,b)=>a-b),Array.from({length:38},(_,i)=>175+i));
 for(const {term,cardId} of map.reviewedRows){const card=byId.get(cardId),entry=ledger.entries.find(e=>e.cardId===cardId);assert.equal(card.term,term);assert(card.extraExample&&card.extraExample!==card.example);assert(new Set(entry.referenceMatches.filter(r=>r.level==='N4').map(r=>r.source)).size>=2);}
 const byTerm=t=>b.data.jlpt.N4.vocab.find(v=>v.term===t);
 for(const [a,d]of [['沸かす','沸く'],['焼く','焼ける']])assert(!c.TENKA_N4_QUIZ.allowed(byTerm(a),byTerm(d))&&!c.TENKA_N4_QUIZ.allowed(byTerm(d),byTerm(a)));
 for(const level of ['N5','N3','N2','N1']){c.openLevel(level);assert(!b.html.includes("openKitchen('"));c.openKitchen('cards');assert.equal(b.state.view,'level');}
 c.openLevel('N4');assert(b.html.includes('Di dapur kelas memasak'));c.openKitchen('cards');assert.deepEqual(Array.from(b.state.cards,x=>x.id),Array.from(u.vocab));
 const freshId=b.state.cards.find(x=>map.reviewedRows.some(y=>y.cardId===x.id)).id;b.state.cardIndex=b.state.cards.findIndex(x=>x.id===freshId);c.rateCard('good');c.go('level');
 c.openKitchen('listening');b.advance(60000);assert.equal(b.state.quiz.i,0);c.go('level');assert(!b.state.progress.quizRuns['N4-dapur-listening']);
 // Keys and decisive textual evidence are checked separately from the content's own answer field.
 const keys={bawaan:['Kantong untuk roti.','家から袋','教室で用意'],alat:['Pakai yang kecil, lalu tinggalkan di meja untuk guru.','小さいミキサー','先生が洗います'],titipan:['Menaruh jatah kuenya di kotak terpisah.','別の箱','明日、先生'],bungkus:['Menunggu roti matang lalu membungkusnya dua buah per bungkus.','焼けたら','二つずつ'],belanja:['Satu botol susu.','足りています','牛乳が一本足りません'],piring:['Enam piring putih.','青い皿が一枚','白い皿を六枚']};
 for(const mode of ['reading','listening']){
  assert.deepEqual(Array.from(u[mode],p=>p.id),map[mode]);c.openKitchen(mode);assert.equal(b.state.returnView,'level');
  for(const [i,p]of u[mode].entries()){
   const item=b.state.quiz.items[i],[right,...facts]=keys[p.id];for(const f of facts)assert(p.jp.includes(f),p.id+' cue '+f);
   assert.equal(new Set(item.choices).size,4);assert.equal(item.choices[item.answer],right);assert(b.html.includes(p.question)&&b.html.includes('Tanpa timer'));
   assert(!b.html.includes(p.idn)&&!b.html.includes(p.why));assert(!/\p{Script=Han}/u.test(p.kana));
   if(mode==='reading')assert(b.html.includes(p.jp)&&b.html.includes('Bantuan kana'));else{assert(!b.html.includes(p.jp)&&!b.html.includes(p.kana));b.advance(80);assert.equal(b.spoken.at(-1),p.kana);const n=b.spoken.length;c.replayPassage();assert.equal(b.spoken.length,n+1);assert.equal(b.spoken.at(-1),p.kana);}
   const total=b.state.progress.total;c.answerQuiz(i===0?(item.answer+1)%4:item.answer);c.answerQuiz(item.answer);b.advance(720);assert.equal(b.state.progress.total,total+1);
  }
  for(const p of u[mode])assert(b.html.includes(p.jp)&&b.html.includes(p.kana)&&b.html.includes(p.idn)&&b.html.includes(p.why));
  c.TENKA_CORE.render();assert.equal(b.state.progress.quizRuns['N4-dapur-'+mode],1);c.go('level');assert(b.html.includes('1 sesi selesai · terbaik 67%'));
 }
 const restored=boot({storedProgress:JSON.parse(b.storage['tenka-progress'])});restored.context.openLevel('N4');assert.equal((restored.html.match(/1 sesi selesai · terbaik 67%/g)||[]).length,2);
 assert(restored.state.progress.reviews[freshId]);assert.deepEqual(JSON.parse(JSON.stringify(restored.state.progress.reviews['n4-v-02'])),seed.reviews['n4-v-02']);assert.equal(restored.state.progress.best['N4-listening'],80);assert.equal(restored.state.progress.quizRuns['N4-listening'],3);assert.equal(restored.state.progress.grammarDone['n5-g-01'],'old');assert.equal(restored.state.progress.handoffDone['h-26'],'old');
 restored.state.settings.voice=false;restored.context.TENKA_CORE.render();restored.context.openKitchen('listening');assert(restored.html.includes('Aktifkan suara'));assert.equal(restored.state.view,'level');
 console.log('N4 kitchen: 16 canonical cards; 3 notices and 3 hidden messages, replay, evidence, distinct saved scores and legacy progress passed.');
};
if(require.main===module)module.exports();
