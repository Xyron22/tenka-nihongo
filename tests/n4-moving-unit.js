'use strict';
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const boot=require('./helpers/boot-runtime'),coverage=require('../docs/n4-kotoba-coverage.json'),early=require('../docs/n4-early-verbs.json');
module.exports=function audit(){
 const old={'n5-v-13':{rating:'again',due:'2030-01-01'},'n4-k-08':{rating:'good',due:'2030-05-01'},'n4-k-04':{rating:'good',due:'2030-06-01'}},best={'N4-loket-warga-reading':67,'N4-loket-warga-listening':33};
 const b=boot({storedProgress:{reviews:old,best}}),c=b.context,d=b.data.jlpt,u=c.TENKA_N4_MOVING,map=coverage.appliedUnits.find(x=>x.unitId===u.id),cards=[...d.N4.vocab,...d.N5.vocab],byId=new Map([...cards,...d.N4.kanji].map(x=>[x.id,x]));
 const sort=a=>a.sort((x,y)=>x-y);
 assert.deepEqual(sort([...map.remainingEarlyRows,...map.reviewedRows.map(r=>r.row)]),sort(early.openAtThisStage.flatMap(g=>g.rows)));assert.equal(map.remainingEarlyRows.length,55);
 assert.deepEqual(Array.from(u.vocab),[...map.reviewedRows.map(r=>r.cardId),...map.reused]);assert.equal(new Set(u.vocab).size,12);
 for(const r of map.reviewedRows){const x=byId.get(r.cardId);assert.equal(x.term,r.term);assert.equal(x.reading,r.reading);assert.equal(cards.filter(y=>y.term===r.term&&y.reading===r.reading).length,1);
  for(const k of ['example','extraExample'])assert(x[k]&&x[k+'Meaning']&&x[k+'Reading']&&!/\p{Script=Han}/u.test(x[k+'Reading']));
  assert.notEqual(x.example,x.extraExample);assert.deepEqual(coverage.entries.find(e=>e.cardId===r.cardId).referenceMatches.map(s=>s.url),[early.source,early.comparisonSource]);}
 assert.equal(byId.get('n5-v-13').term,'帰る');assert.equal(byId.get('n4-v-206').reading,byId.get('n5-v-13').reading);
 for(const [a,k]of [['n4-v-206','n4-v-207'],['n4-v-206','n5-v-13'],['n4-v-205','n4-k-08'],['n4-v-205','n4-v-154'],['n4-v-202','n4-k-04']]){
  assert(!c.TENKA_N4_QUIZ.allowed(byId.get(a),byId.get(k))&&!c.TENKA_N4_QUIZ.allowed(byId.get(k),byId.get(a)));}
 const before=JSON.stringify(d);vm.runInContext(fs.readFileSync('content-pack-v54.js','utf8'),c);assert.equal(before,JSON.stringify(d));
 for(const l of ['N5','N3','N2','N1']){c.openLevel(l);c.openN4Practice(u.id,'cards');assert.equal(b.state.view,'level');assert(!b.html.includes(u.title));}
 c.openLevel('N4');assert(b.html.includes(u.title));c.openN4Practice(u.id,'cards');
 for(const r of map.reviewedRows){assert.equal(b.state.cards[b.state.cardIndex].id,r.cardId);c.rateCard('good');}
 const rooms=[['biru',10,false],['hijau',15,true],['putih',20,true]].filter(([,walk,heat])=>walk<=15&&heat);
 assert.equal(rooms.length,1);const prices=[['Sakura',4000+1000],['Sora',4500]].sort((a,b)=>a[1]-b[1]);
 const keys={
 'pilih-kamar':['Kamar '+rooms[0][0]+'.','徒歩十分。冷房だけ','徒歩十五分。冷房と暖房','徒歩二十分。冷房と暖房'],
 ongkos:[prices[0][0]+', lebih murah '+(prices[1][1]-prices[0][1])+' yen.','四千円','階段を使うと千円多く','階段を使っても四千五百円'],
 kunci:['Ambil kunci Sabtu pukul dua siang, masuk kamar Minggu.','土曜日の午後一時から四時','入れるのは日曜日から'],
 jemput:['Di rumah lama pukul sebelas.','十一時に変えてもいい','はい。新しい家ではなく','古い家で待てばいいですね'],
 berangkat:['Naik bus langsung, termasuk saat hujan.','前は電車','バス一本','雨の日も同じバス'],
 'barang-dahulu':['Membawa kursi merah ke dalam area pintu masuk.','本はあと','まず赤い椅子を玄関の中へ','もう一人来てから']};
 assert.equal(new Set([...u.reading,...u.listening].map(x=>x.jp)).size,6);
 for(const mode of ['reading','listening']){c.openLevel('N4');c.openN4Practice(u.id,mode);assert.deepEqual(Array.from(u[mode],x=>x.id),map[mode]);
  for(const [i,p]of u[mode].entries()){const item=b.state.quiz.items[i],[answer,...clues]=keys[p.id];assert(clues.every(s=>p.jp.includes(s)),p.id);assert.equal(item.choices[item.answer],answer);assert.equal(new Set(item.choices).size,4);assert(!b.html.includes(p.idn)&&!b.html.includes(p.why)&&!(/\p{Script=Han}/u.test(p.kana)));
   if(mode==='listening'){assert(!b.html.includes(p.jp)&&!b.html.includes(p.kana));c.replayPassage();assert.equal(b.spoken.at(-1),p.kana);}else assert(b.html.includes(p.jp)&&b.html.includes(p.kana));
   c.answerQuiz(mode==='listening'&&!i?(item.answer+1)%4:item.answer);b.advance(720);}
  for(const p of u[mode])assert(b.html.includes(p.idn)&&b.html.includes(p.why));}
 const saved=boot({storedProgress:JSON.parse(b.storage['tenka-progress'])}).state.progress;
 for(const [k,v]of Object.entries(best))assert.equal(saved.best[k],v);
 for(const [k,v]of Object.entries(old))assert.deepEqual(JSON.parse(JSON.stringify(saved.reviews[k])),v);
 assert(map.reviewedRows.every(r=>saved.reviews[r.cardId]));assert.equal(saved.best['N4-pindah-rumah-reading'],100);assert.equal(saved.best['N4-pindah-rumah-listening'],67);
 console.log('N4 moving home: 8 new and 4 retained vocabulary IDs, 6 evidence-based decisions, computed price and room constraints, distinct saved scores and legacy progress passed.');
};
if(require.main===module)module.exports();
