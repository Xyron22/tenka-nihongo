'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),boot=require('./helpers/boot-runtime');
module.exports=function transitAudit(){
 const old={'n4-k-01':{rating:'good',due:'2030-05-01'},'n4-v-168':{rating:'again',due:'2030-05-02'}};
 const b=boot({storedProgress:{reviews:old,best:{'N4-taman-reading':67}}}),c=b.context,d=b.data.jlpt,u=c.TENKA_N4_TRANSIT;
 const targets=d.N4.kanji.filter(x=>u.kanji.includes(x.id)),baseTargets=d.N5.kanji.map(x=>x.kanji);
 assert.deepEqual(Array.from(targets,x=>x.kanji),[...'歩走通待発着運転']);assert(targets.every(x=>!baseTargets.includes(x.kanji)));assert.equal(d.N4.kanji.find(x=>x.id==='n4-k-01').kanji,'働');
 const prior=JSON.stringify(b.data);vm.runInContext(fs.readFileSync('content-pack-v52.js','utf8'),c);assert.equal(JSON.stringify(b.data),prior);
 const all=Object.values(d).flatMap(l=>[...l.vocab,...l.kanji,...l.grammar]);for(const id of [...u.kanji,...u.vocab])assert.equal(all.filter(x=>x.id===id).length,1,'unique canonical card '+id);
 for(const [i,x] of targets.entries()){
  assert.deepEqual([x.bushu.number,x.strokeCount],[[77,8],[156,7],[162,10],[60,9],[105,9],[109,12],[162,12],[159,11]][i]);
  assert(x.components.length>=2&&x.mnemonic&&x.note&&x.words.length>=2&&x.onyomi.length>0);
  for(const w of x.words)assert(w.term.includes(x.kanji)&&!(/\p{Script=Han}/u.test(w.reading))&&w.meaning);
  for(const prefix of ['example','extraExample'])assert(x[prefix].includes(x.kanji)&&x[prefix+'Meaning']&&x[prefix+'Reading']&&!/\p{Script=Han}/u.test(x[prefix+'Reading']));
  assert.notEqual(x.example,x.extraExample);
 }
 for(const l of ['N5','N3','N2','N1']){c.openLevel(l);assert(!b.html.includes(u.title));c.openN4Practice(u.id,'cards');assert.equal(b.state.view,'level');}
 c.openLevel('N4');c.openN4Practice(u.id,'cards');assert.deepEqual(Array.from(b.state.cards,x=>x.id),[...u.kanji,...u.vocab]);
 for(const x of targets){assert.equal(b.state.cards[b.state.cardIndex].id,x.id);assert(b.html.includes(x.extraExampleReading)&&b.html.includes(x.mnemonic)&&b.html.includes('bukan etimologi')&&!b.html.includes('N5_KANJI_SOURCES'));c.rateCard('good');}
 for(const [k,v] of Object.entries(old))assert.deepEqual(JSON.parse(JSON.stringify(b.state.progress.reviews[k])),v);
 for(const [k,w] of [['通','通る'],['着','付く'],['転','倒れる']]){const a=targets.find(x=>x.kanji===k),v=d.N4.vocab.find(x=>x.term===w);assert(!c.TENKA_N4_QUIZ.allowed(a,v)&&!c.TENKA_N4_QUIZ.allowed(v,a));}
 const clues=[['8:15 → 8:40','08.15'],['通ってから','setelah bank, ke kiri'],['川口駅の西口でバスに乗り換えて','bus di pintu barat'],['三番線でお待ちください','Menunggu di jalur tiga'],['待たないで歩いて行こう','Berjalan kaki sekarang'],['そこには止まらない','kantor pos, lalu seberangi jembatan']];
 const minute=s=>{const [h,m]=s.split(':').map(Number);return h*60+m;};
 const viable=Array.from(u.reading[0].jp.matchAll(/(\d+:\d+) → (\d+:\d+)/g),m=>m.slice(1,3)).filter(([a,b])=>minute(a)>=minute('8:10')&&minute(b)<minute('8:45'));
 assert.deepEqual(viable,[['8:15','8:40']]);
 const allPassages=[c.TENKA_N4_KITCHEN,c.TENKA_N4_PLAN,c.TENKA_N4_PARK,u].flatMap(g=>[...g.reading,...g.listening].map(p=>p.jp));assert.equal(new Set(allPassages).size,allPassages.length);
 let n=0;for(const mode of ['reading','listening']){
  c.openLevel('N4');c.openN4Practice(u.id,mode);
  for(const [i,p] of u[mode].entries()){
   const item=b.state.quiz.items[i],[jp,id]=clues[n++];assert(p.jp.includes(jp)&&item.choices[item.answer].includes(id));assert.equal(new Set(item.choices).size,4);
   assert(!b.html.includes(p.why)&&!b.html.includes(p.idn));
   if(mode==='listening'){assert(!b.html.includes(p.jp)&&!b.html.includes(p.kana));c.replayPassage();assert.equal(b.spoken.at(-1),p.kana);}
   c.answerQuiz(mode==='reading'&&i===0?(item.answer+1)%4:item.answer);b.advance(720);
  }
  for(const p of u[mode])assert(b.html.includes(p.why)&&b.html.includes(p.idn));
 }
 const saved=boot({storedProgress:JSON.parse(b.storage['tenka-progress'])}).state.progress;
 assert.equal(saved.best['N4-transportasi-reading'],67);assert.equal(saved.best['N4-transportasi-listening'],100);assert.equal(saved.best['N4-taman-reading'],67);
 assert(targets.every(x=>saved.reviews[x.id]));console.log('N4 transit: eight canonical kanji, radical/index evidence, independent timetable solution, six decisions, listening cues and saved progress passed.');
};
if(require.main===module)module.exports();
