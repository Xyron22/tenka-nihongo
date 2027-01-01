'use strict';
const assert = require('node:assert/strict');
const boot = require('./helpers/boot-runtime');

module.exports = function crossTopic() {
  const old = {
    reviews: {'n4-v-218': {rating:'good', due:'2030-02-01'}, 'n4-k-19': {rating:'again',due:'2030-02-02'}},
    best: {'N4-menerima-tamu-reading':100, 'N4-menerima-tamu-listening':33, 'N5-mix':80, 'KAIGO-kaigo':70},
    quizRuns: {'N4-menerima-tamu-reading':2, 'N4-menerima-tamu-listening':1},
    grammarDone: {'n5-g-01':true}, handoffDone: {'prior-case':true}
  };
  const first = boot({storedProgress:old}), c = first.context, u = c.TENKA_N4_CROSS_TOPIC;
  const guides = Object.values(c).filter(o=>o!==u && Array.isArray(o?.reading) && Array.isArray(o.listening));
  // The fixed diagnostic samples the original nine units. Keep comparing it against later material, too.
  const sourceIds = ['dapur','jadwal-kelas','taman','transportasi','loket-warga','pindah-rumah','rapat-penyambutan','pengumuman-sekolah','menerima-tamu'];
  const original = sourceIds.map(id=>guides.find(g=>g.id===id));
  assert(original.every(Boolean)); assert.equal(original.flatMap(g=>[...g.reading,...g.listening]).length,54);
  const prior = guides.flatMap(g=>[...g.reading,...g.listening]), fresh=[...u.reading,...u.listening];
  assert.equal(u.reading.length,5); assert.equal(u.listening.length,5);
  for(const field of ['id','jp','kana','idn','question']) {
    assert.equal(new Set(fresh.map(p=>p[field])).size,10,field);
    for(const p of fresh) assert(!prior.some(old=>old[field]===p[field]),'repeated '+field+': '+p.id);
  }
  for(const p of fresh) {
    assert.equal(new Set([p.correct,...p.wrong]).size,4);
    for(const k of ['title','jp','kana','idn','question','correct','why'])assert(p[k].trim().length>0,k);
    assert(!/[\p{Script=Han}0-9]/u.test(p.kana),p.id+' kana');
    assert(original.some(g=>g.id===p.revisit),p.id+' study target');
  }

  // Recover the latest feasible departure from the Japanese timetable, not the authored key.
  const timetable=u.reading.find(p=>p.id==='bus-panitia').jp;
  const minutes=(h,m)=>60*Number(h)+Number(m);
  const [,h,m]=timetable.match(/(\d+)時(\d+)分までに/), limit=minutes(h,m);
  const walk=Number(timetable.match(/歩いて(\d+)分/)[1]);
  const trips=Array.from(timetable.matchAll(/(\d+):(\d+)→(\d+):(\d+)/g),x=>({dep:minutes(x[1],x[2]),atGate:minutes(x[3],x[4])+walk}));
  const feasible=trips.filter(t=>t.atGate<=limit);
  assert.equal(trips.length,3); assert.equal(feasible.length,2);
  const latest=feasible.reduce((a,b)=>a.dep>b.dep?a:b);
  assert.equal(latest.atGate,limit); assert(trips.some(t=>t.atGate>limit));
  const fmt=n=>String(Math.floor(n/60)).padStart(2,'0')+'.'+String(n%60).padStart(2,'0');
  const lunch=u.listening.find(p=>p.id==='makan-panitia').jp, people={'十二':12,'二':2};
  const group=people[lunch.match(/([十二]+)人で申し込んだ/)[1]]-people[lunch.match(/([十二]+)人来られなく/)[1]];
  const decisions={
    'bus-panitia':['Bus pukul '+fmt(latest.dep)+'.','公園の入口','駅前発→公園前着'],
    'piring-basah':['Berdirikan piring basah di meja bawah jendela.','布でふかずに','窓の下の台に立てて','午後の係が、乾いた皿を棚に戻'],
    'alamat-kartu':['Tunjukkan kartu yang sekarang dan surat beralamat baru di loket.','図書カードと、新しい住所が書いてあるもの','窓口で見せて','新しい住所に届いた手紙'],
    'klub-baca':['Kertas dengan satu usulan judul buku.','集まってから','本はこちらで用意','次の読書会で読んでみたい本の名前を一つ、紙に書いて'],
    'papan-kebun':['Agar pengunjung bisa mengenali sayuran sambil berkeliling sendiri.','自分でゆっくり見たい','野菜の名前を書いた板','今までどおり学生に聞いて'],
    'daun-utuh':['Guru ingin menunjukkan bentuk daunnya terlebih dahulu.','もう洗いましたか。」「はい','まず葉の形をみんなに見せたい','包丁は後で'],
    'jalan-jembatan':['Belok kanan sebelum menyeberangi jembatan.','今日は門が閉まって','その橋を渡らないで','手前を右に'],
    'rak-sabtu':['Pemilik rak mengemas buku; rak menunggu untuk diangkat bersama.','本は私が朝のうちに箱に入れて','本棚は一人じゃ持てない','来るまで待つ'],
    'makan-panitia':['Laporkan '+group+' orang untuk pesanan bekal; biarkan kursinya.','いすはそのまま','お弁当を注文','来る人の数だけ'],
    'bel-kunjungan':['Di ruangan yang sedang dikunjungi.','一回鳴ったら、隣の部屋','二回鳴ったら、見学は終わり','受付に戻らずに、今いる部屋']
  };
  for(const level of ['N5','N3','N2','N1']) {
    c.openLevel(level); assert(!first.html.includes(u.title)); c.openN4Practice(u.id,'reading'); assert.equal(first.state.view,'level');
  }
  c.openLevel('N4'); assert(first.html.includes(u.title));
  c.openN4Practice(u.id,'cards'); assert.equal(first.state.view,'level');
  first.state.settings.voice=false; c.openN4Practice(u.id,'listening'); assert.equal(first.state.view,'level');
  first.state.settings.voice=true;
  const key=mode=>'N4-'+u.id+'-'+mode;
  // Leaving a partial session must not consume the first completed score.
  c.openN4Practice(u.id,'reading'); c.answerQuiz(first.state.quiz.items[0].answer); first.advance(720); c.go('level');
  assert.equal(first.state.progress.quizRuns[key('reading')],undefined);
  assert.equal(first.state.progress.diagnosticFirst[key('reading')],undefined);
  function finish(b,mode,correctCount){
    const ctx=b.context;ctx.openLevel('N4');ctx.openN4Practice(u.id,mode);
    const q=b.state.quiz;assert(q.diagnostic);assert.equal(q.items.length,5);
    for(const [i,p] of u[mode].entries()){
      const item=q.items[i],[answer,...cues]=decisions[p.id];
      assert.equal(item.sourceId,u.id+'/'+mode+'/'+p.id);assert(cues.every(t=>p.jp.includes(t)),p.id);
      assert.equal(item.choices[item.answer],answer,p.id);assert(!b.html.includes(p.idn)&&!b.html.includes(p.why));
      if(mode==='listening'){
        assert(!b.html.includes(p.jp)&&!b.html.includes(p.kana));ctx.replayPassage();assert.equal(b.spoken.at(-1),p.kana);
      }else{assert(b.html.includes(p.jp)&&b.html.includes(p.kana));}
      b.advance(31000);assert.equal(q.i,i,'untimed');
      ctx.answerQuiz(i<correctCount?item.answer:(item.answer+1)%4);b.advance(720);
    }
    assert.equal(q.score,correctCount);
    for(const p of u[mode])for(const display of [p.jp,p.kana,p.idn,p.why,guides.find(g=>g.id===p.revisit).title])assert(b.html.includes(display),display);
    const runs=b.state.progress.quizRuns[key(mode)];ctx.TENKA_CORE.render();assert.equal(b.state.progress.quizRuns[key(mode)],runs);
    ctx.go('level');
  }
  finish(first,'reading',0);finish(first,'listening',3);
  const reload=()=>boot({storedProgress:JSON.parse(first.storage['tenka-progress'])});
  const second=reload();
  assert.equal(second.state.progress.diagnosticFirst[key('reading')],0);
  assert.equal(second.state.progress.diagnosticFirst[key('listening')],60);
  finish(second,'reading',5);
  const third=boot({storedProgress:JSON.parse(second.storage['tenka-progress'])});third.context.openLevel('N4');
  assert(third.html.includes('2 sesi selesai · pertama 0% · terbaik 100%'));
  assert(third.html.includes('1 sesi selesai · pertama 60% · terbaik 60%'));
  const progress=JSON.parse(JSON.stringify(third.state.progress));
  for(const k of ['reviews','grammarDone','handoffDone'])assert.deepEqual(progress[k],old[k]);
  for(const k of ['best','quizRuns'])for(const [id,v] of Object.entries(old[k]))assert.equal(progress[k][id],v);
  console.log('N4 cross-topic check: 5 fresh readings, 5 distinct spoken texts, 10 evidence-backed decisions; first completed scores, retakes and earlier progress passed.');
};
if(require.main===module)module.exports();
