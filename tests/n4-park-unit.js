'use strict';
const assert=require('node:assert/strict'),boot=require('./helpers/boot-runtime'),coverage=require('../docs/n4-kotoba-coverage.json');
module.exports=function parkAudit(){
 const prior={'N4-dapur-reading':67,'N4-dapur-listening':67,'N4-jadwal-kelas-reading':100,'N4-jadwal-kelas-listening':33};
 const b=boot({storedProgress:{best:prior}}),c=b.context,u=c.TENKA_N4_PARK,old=c.TENKA_N4_PLAN,byId=new Map(b.data.jlpt.N4.vocab.map(x=>[x.id,x]));
 const map=coverage.appliedUnits.find(x=>x.unitId===u.id),before=coverage.appliedUnits.find(x=>x.unitId===old.id),audit=[...map.reviewedRows,...map.outsideUnit].sort((a,b)=>a.row-b.row);
 assert.deepEqual(audit.map(x=>x.row),before.remainingRows175to212);assert.deepEqual(map.remainingRows175to212,[]);assert.deepEqual(map.outsideUnit.map(x=>x.term),['痩せる']);
 assert.deepEqual(new Set(u.vocab),new Set([...map.reviewedRows.map(x=>x.cardId),...map.reused]));assert.equal(new Set(u.vocab).size,13);
 for(const row of audit){
  const card=byId.get(row.cardId),entry=coverage.entries.find(e=>e.cardId===row.cardId);
  assert.equal(card.term,row.term);assert(card.extraExampleReading&&card.extraExampleMeaning&&card.extraExample!==card.example);
  assert.equal(b.data.jlpt.N5.vocab.filter(x=>x.term===card.term||x.reading===card.reading).length,0);
  assert(new Set(entry.referenceMatches.filter(x=>x.level==='N4').map(x=>x.source)).size>=2);
 }
 const full=coverage.referenceWindows.filter(x=>x.firstRow>=175&&x.lastRow<=212).flatMap(x=>x.rows);
 const selected=coverage.appliedUnits.filter(x=>['dapur','jadwal-kelas','taman'].includes(x.unitId)).flatMap(x=>[...x.reviewedRows,...(x.outsideUnit||[])]).sort((a,b)=>a.row-b.row);
 assert.deepEqual(selected.map(x=>x.row),Array.from({length:38},(_,i)=>175+i));assert.deepEqual(full,selected.map(({term,cardId})=>({term,cardId})));
 const byTerm=t=>b.data.jlpt.N4.vocab.find(x=>x.term===t);
 for(const [a,d]of [['捕まえる','釣る'],['止む','止める'],['揺れる','動く'],['喜ぶ','笑う']])assert(!c.TENKA_N4_QUIZ.allowed(byTerm(a),byTerm(d))&&!c.TENKA_N4_QUIZ.allowed(byTerm(d),byTerm(a)),a+' / '+d);
 for(const l of ['N5','N3','N2','N1']){c.openLevel(l);assert(!b.html.includes(u.title));c.openN4Practice(u.id,'reading');assert.equal(b.state.view,'level');}
 c.openLevel('N4');assert(b.html.includes(u.title));c.openN4Practice(u.id,'cards');assert.deepEqual(Array.from(b.state.cards,x=>x.id),Array.from(u.vocab));c.rateCard('good');c.go('level');
 const clues={kebun:['Membuat kertas nama di dalam ruangan.','雨なら','花は植えません','紙だけ'],kolam:['Ambil kertas kuning di pintu masuk, lalu serahkan kepada petugas kolam.','先に入口で','池のそばの係の人に渡します'],bola:['Pukul dua siang di lapangan barat.','午後一時から三時まで','西の広場'],berteduh:['Di toko di pintu masuk taman.','木の下で待つのはやめよう','入口の店','そこで会おう'],teman:['Dua anak kecil ke tempat menanam bunga.','小さい子を二人','池ではなく','花を植える場所'],foto:['Kirim kepadanya foto semua orang yang sedang tertawa.','みんなで笑っている写真','私にも送って']};
 for(const mode of ['reading','listening']){
  assert.deepEqual(Array.from(u[mode],x=>x.id),map[mode]);c.openN4Practice(u.id,mode);
  for(const [i,p]of u[mode].entries()){
   const item=b.state.quiz.items[i],[key,...facts]=clues[p.id];assert.equal(item.choices[item.answer],key);assert.equal(new Set(item.choices).size,4);
   for(const f of facts)assert(p.jp.includes(f),p.id+' cue '+f);
   assert(!/\p{Script=Han}/u.test(p.kana)&&p.kana&&p.idn&&p.why);assert(!b.html.includes(p.idn)&&!b.html.includes(p.why));
   if(mode==='listening'){assert(!b.html.includes(p.jp)&&!b.html.includes(p.kana));b.advance(80);assert.equal(b.spoken.at(-1),p.kana);const n=b.spoken.length;c.replayPassage();assert.equal(b.spoken.length,n+1);assert.equal(b.spoken.at(-1),p.kana);}
   else assert(b.html.includes(p.jp)&&b.html.includes(p.kana));
   c.answerQuiz(mode==='reading'&&i<2?(item.answer+1)%4:item.answer);b.advance(720);
  }
  for(const p of u[mode])assert(b.html.includes(p.idn)&&b.html.includes(p.why));c.go('level');
 }
 const saved=boot({storedProgress:JSON.parse(b.storage['tenka-progress'])}).state.progress;
 for(const [k,v]of Object.entries(prior))assert.equal(saved.best[k],v);
 assert.equal(saved.best['N4-taman-reading'],33);assert.equal(saved.best['N4-taman-listening'],100);assert(saved.reviews[u.vocab[0]]);
 console.log('N4 park: 13 canonical cards, six passage decisions, source rows 175–212 reconciled; hidden audio, review and saved scores passed.');
};
if(require.main===module)module.exports();
