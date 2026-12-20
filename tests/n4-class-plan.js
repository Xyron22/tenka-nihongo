'use strict';
const assert=require('node:assert/strict'),boot=require('./helpers/boot-runtime'),ledger=require('../docs/n4-kotoba-coverage.json');
module.exports=function classPlanAudit(){
 const seed={best:{'N4-dapur-reading':67,'N4-dapur-listening':100,'N4-listening':80},quizRuns:{'N4-dapur-reading':3,'N4-dapur-listening':2,'N4-listening':4},reviews:{'n4-v-32':{rating:'good',due:'2030-04-15'}}};
 const b=boot({storedProgress:seed}),c=b.context,u=c.TENKA_N4_PLAN,byId=new Map(b.data.jlpt.N4.vocab.map(x=>[x.id,x])),map=ledger.appliedUnits.find(x=>x.unitId===u.id),previous=ledger.appliedUnits.find(x=>x.unitId==='dapur');
 assert.deepEqual([...map.reviewedRows.map(x=>x.row),...map.remainingRows175to212].sort((a,b)=>a-b),previous.remainingRows175to212);
 assert.deepEqual(new Set(u.vocab),new Set([...map.reviewedRows.map(x=>x.cardId),...map.reused]));assert.equal(u.vocab.length,19);assert.equal(new Set(u.vocab).size,19);
 for(const {term,cardId}of map.reviewedRows){const card=byId.get(cardId),entry=ledger.entries.find(x=>x.cardId===cardId);assert.equal(card.term,term);assert(card.extraExample&&card.extraExample!==card.example);assert(new Set(entry.referenceMatches.filter(x=>x.level==='N4').map(x=>x.source)).size>=2);}
 const byTerm=t=>b.data.jlpt.N4.vocab.find(v=>v.term===t);
 for(const [a,d]of [['予定','予約'],['約束','予定'],['約束','予約'],['続く','続ける'],['伺う','訪ねる'],['伺う','尋ねる'],['伝える','知らせる']]){assert(!c.TENKA_N4_QUIZ.allowed(byTerm(a),byTerm(d))&&!c.TENKA_N4_QUIZ.allowed(byTerm(d),byTerm(a)),a+' vs '+d);}
 const open=mode=>c.openN4Practice(u.id,mode);
 for(const level of ['N5','N3','N2','N1']){c.openLevel(level);assert(!b.html.includes(u.title));open('cards');assert.equal(b.state.view,'level');}
 c.openLevel('N4');assert(b.html.includes(u.title)&&b.html.includes(c.TENKA_N4_KITCHEN.title));c.openN4Practice('unknown','cards');assert.equal(b.state.view,'level');
 open('cards');assert.deepEqual(Array.from(b.state.cards,x=>x.id),Array.from(u.vocab));c.rateCard('good');c.go('level');
 open('reading');b.advance(60000);assert.equal(b.state.quiz.i,0);c.go('level');assert(!b.state.progress.quizRuns['N4-jadwal-kelas-reading']);
 const evidence={
  ruang:['Langsung ke lantai dua untuk kelas pukul sepuluh.','二階へ直接','十時のまま'],
  daftar:['Mengirimkan nama lewat surel.','金曜日の午後五時までに','メールでお名前'],
  rute:['Gerbang barat, daftar di lantai dua, lalu ke lantai tiga.','西の門','名前を書いてから','三階の教室'],
  terlambat:['Mulai kelas tanpa menunggu peserta yang terlambat.','待たないで','先に始めて'],
  tempat:['Keduanya ikut kelas pukul dua siang.','あと一人だけ','午後二時','まだ二人'],
  jemput:['Pukul sembilan di depan toko buku di dalam stasiun.','九時','時間は変えずに','駅の中の本屋の前']
 };
 assert.equal(new Set([...u.reading,...u.listening,...c.TENKA_N4_KITCHEN.reading,...c.TENKA_N4_KITCHEN.listening].map(p=>p.jp)).size,12);
 for(const mode of ['reading','listening']){
  assert.deepEqual(Array.from(u[mode],p=>p.id),map[mode]);open(mode);
  for(const [i,p]of u[mode].entries()){
   const item=b.state.quiz.items[i],[answer,...facts]=evidence[p.id];for(const f of facts)assert(p.jp.includes(f),p.id+' cue '+f);
   assert.equal(item.choices[item.answer],answer);assert.equal(new Set(item.choices).size,4);assert(!/\p{Script=Han}/u.test(p.kana));assert(b.html.includes(p.question)&&!b.html.includes(p.why)&&!b.html.includes(p.idn));
   if(mode==='reading'){assert(b.html.includes(p.jp)&&b.html.includes(p.kana));}
   else{assert(!b.html.includes(p.jp)&&!b.html.includes(p.kana));b.advance(80);assert.equal(b.spoken.at(-1),p.kana);const n=b.spoken.length;c.replayPassage();assert.equal(b.spoken.length,n+1);assert.equal(b.spoken.at(-1),p.kana);}
   c.answerQuiz(mode==='listening'&&i<2?(item.answer+1)%4:item.answer);b.advance(720);
  }
  for(const p of u[mode])assert(b.html.includes(p.jp)&&b.html.includes(p.kana)&&b.html.includes(p.idn)&&b.html.includes(p.why));
  c.go('level');
 }
 const restored=boot({storedProgress:JSON.parse(b.storage['tenka-progress'])}),saved=restored.state.progress;
 for(const [key,value]of Object.entries(seed.best))assert.equal(saved.best[key],value);
 for(const [key,value]of Object.entries(seed.quizRuns))assert.equal(saved.quizRuns[key],value);
 assert.equal(saved.best['N4-jadwal-kelas-reading'],100);assert.equal(saved.best['N4-jadwal-kelas-listening'],33);
 for(const mode of ['reading','listening'])assert.equal(saved.quizRuns['N4-jadwal-kelas-'+mode],1);
 assert(saved.reviews[u.vocab[0]]);assert.deepEqual(JSON.parse(JSON.stringify(saved.reviews['n4-v-32'])),seed.reviews['n4-v-32']);
 console.log('N4 class registration: 19 canonical cards; 3 notices and 3 different spoken decisions; answer evidence, saved scores and kitchen progress passed.');
};
if(require.main===module)module.exports();
