'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),boot=require('./helpers/boot-runtime');
module.exports=function schoolNotices() {
  const oldReviews={'n5-v-17-items-008':{rating:'good',due:'2030-06-03'},'n4-k-04':{rating:'again',due:'2030-06-04'},'n4-v-134':{rating:'good',due:'2030-06-05'}};
  const oldBest={'N4-rapat-penyambutan-reading':33,'N4-rapat-penyambutan-listening':67};
  const b=boot({storedProgress:{reviews:oldReviews,best:oldBest}}),c=b.context,d=b.data.jlpt,u=c.TENKA_N4_SCHOOL;
  const cards=d.N4.kanji.filter(k=>u.kanji.includes(k.id)),other=d.N5.kanji.map(k=>k.kanji);
  const index=[[66,11],[40,9],[149,13],[187,18],[30,11],[181,18],[118,12],[120,10],[124,11],[14,5]];
  assert.equal(Array.from(cards,x=>x.kanji).join(''),'教室試験問題答紙習写');
  assert.deepEqual(Array.from(u.vocab),['n4-v-134','n4-v-32','n4-v-33','n4-v-174']);
  const all=Object.values(d).flatMap(l=>[...l.vocab,...l.grammar,...l.kanji]);
  for(const id of [...u.kanji,...u.vocab])assert.equal(all.filter(x=>x.id===id).length,1,id);
  for(const [i,k] of cards.entries()){
    assert(!other.includes(k.kanji));assert.equal(d.N4.kanji.filter(x=>x.kanji===k.kanji).length,1);
    assert.deepEqual([k.bushu.number,k.strokeCount],index[i]);
    assert(k.bushu.symbol&&k.bushu.name&&k.onyomi.length&&k.mnemonic&&k.note&&k.components.length>=2);
    assert(k.words.length>=2&&k.words.every(x=>x.term.includes(k.kanji)&&x.reading&&x.meaning&&!/\p{Script=Han}/u.test(x.reading)));
    for(const f of ['example','extraExample'])assert(k[f].includes(k.kanji)&&k[f+'Meaning']&&k[f+'Reading']&&!/\p{Script=Han}/u.test(k[f+'Reading']));
    assert.notEqual(k.example,k.extraExample);
  }
  const full=JSON.stringify(b.data);vm.runInContext(fs.readFileSync('content-pack-v56.js','utf8'),c);assert.equal(JSON.stringify(b.data),full);
  for(const [id,otherId] of [['n4-k-13','n4-v-134'],['n4-k-12','n4-k-13'],['n4-k-14','n4-k-15'],['n4-k-17','n5-v-17-items-008'],['n4-k-19','n4-v-174']]){
    const x=all.find(k=>k.id===id),y=all.find(k=>k.id===otherId);assert(!c.TENKA_N4_QUIZ.allowed(x,y)&&!c.TENKA_N4_QUIZ.allowed(y,x));
  }
  for(const l of ['N5','N3','N2','N1']){c.openLevel(l);assert(!b.html.includes(u.title));c.openN4Practice(u.id,'cards');assert.equal(b.state.view,'level');}
  c.openLevel('N4');assert(b.html.includes(u.title));c.openN4Practice(u.id,'cards');
  assert.deepEqual(Array.from(b.state.cards,k=>k.id),[...u.kanji,...u.vocab]);
  for(const k of cards){assert.equal(b.state.cards[b.state.cardIndex].id,k.id);assert(b.html.includes(k.extraExampleReading)&&b.html.includes(k.mnemonic)&&b.html.includes('bukan etimologi')&&b.html.includes('./docs/N4_SCHOOL_NOTICES.md')&&!b.html.includes('N5_KANJI_SOURCES'));c.rateCard('good');}
  // Extract printed ranges, then solve for both boundary IDs; changing a sign changes the result.
  const ranges=Array.from(u.reading[0].jp.matchAll(/(\d+)～(\d+)は第([一二三])教室/g),m=>[+m[1],+m[2],m[3]]);
  const forId=id=>ranges.filter(([lo,hi])=>id>=lo&&id<=hi).map(x=>x[2]);
  assert.deepEqual(forId(120),['一']);assert.deepEqual(forId(121),['三']);assert.deepEqual(forId(141),[]);
  const room={'一':1,'二':2,'三':3};
  const keys={
    'ruang-ujian':['Membaca: ruang '+room[forId(121)[0]]+'; menyimak: ruang 2.','聞く試験だけ','全員第二教室'],
    'dua-lembar':['Di belakang lembar jawaban.','解答用紙の表には受験番号','名前を書くのは同じ紙の裏','問題用紙には、名前も番号も書かない'],
    'pr-kamis':['Ulangi soal bab 5 yang salah dan baca kata baru bab 6.','第五課で答えを間違えた問題だけ','第六課は次の授業','新しい言葉を読むだけ'],
    'halaman-kosong':['Menunggu lembar baru dengan tangan tetap terangkat.','新しい用紙を持っていきます','手を挙げたまま待って','まだ書き始めないで'],
    'salin-tugas':['Hanya judul PR dari sisi kanan papan.','写真ではなく、ノートに写して','左の例は写さなくていい','右の宿題の題名だけ'],
    'tanya-guru':['Bertanya tentang PR di ruang kelas setelah pelajaran.','今は職員室','宿題の質問は、授業のあとで教室で','試験の申し込みなら','宿題のことなので']
  };
  assert.equal(new Set([...u.reading,...u.listening].map(p=>p.jp)).size,6);
  for(const mode of ['reading','listening']){
    c.openLevel('N4');c.openN4Practice(u.id,mode);assert.equal(b.state.quiz.items.length,3);
    for(const [i,p] of u[mode].entries()){
      const q=b.state.quiz.items[i],[answer,...clues]=keys[p.id];assert(clues.every(x=>p.jp.includes(x)));assert.equal(q.choices[q.answer],answer);
      assert.equal(new Set(q.choices).size,4);assert(!b.html.includes(p.why)&&!b.html.includes(p.idn)&&!/\p{Script=Han}/u.test(p.kana));
      if(mode==='listening'){assert(!b.html.includes(p.jp)&&!b.html.includes(p.kana));c.replayPassage();assert.equal(b.spoken.at(-1),p.kana);}
      else assert(b.html.includes(p.jp)&&b.html.includes(p.kana));
      c.answerQuiz(mode==='reading'&&i===0?(q.answer+1)%4:q.answer);b.advance(720);
    }
    for(const p of u[mode])assert(b.html.includes(p.idn)&&b.html.includes(p.why));
  }
  const p=boot({storedProgress:JSON.parse(b.storage['tenka-progress'])}).state.progress;
  assert.equal(p.best['N4-pengumuman-sekolah-reading'],67);assert.equal(p.best['N4-pengumuman-sekolah-listening'],100);
  for(const [id,v] of Object.entries(oldBest))assert.equal(p.best[id],v);
  for(const [id,v] of Object.entries(oldReviews))assert.deepEqual(JSON.parse(JSON.stringify(p.reviews[id])),v);
  assert(cards.every(k=>p.reviews[k.id]));
  console.log('N4 school notices: ten canonical kanji with verified radical indices and counts, four reused words, six decisions, range boundaries, kana replay and saved progress passed.');
};
if(require.main===module)module.exports();
