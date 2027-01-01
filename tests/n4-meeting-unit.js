'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm');
const boot = require('./helpers/boot-runtime');
const ledger = require('../docs/n4-kotoba-coverage.json');

module.exports = function meetingUnit() {
  const oldReviews = {'n4-v-177':{rating:'again',due:'2030-01-01'},'n4-k-04':{rating:'good',due:'2030-03-20'}};
  const oldBest = {'N4-pindah-rumah-reading':100,'N4-pindah-rumah-listening':67};
  const b = boot({storedProgress:{reviews:oldReviews,best:oldBest}}), c = b.context, d = b.data;
  const u = c.TENKA_N4_MEETING, record = ledger.appliedUnits.find(x => x.unitId === u.id);
  const priorRows = ledger.appliedUnits.find(x => x.unitId === 'pindah-rumah').remainingEarlyRows;
  const newRows = record.reviewedRows.map(r => r.row);
  assert.deepEqual([...newRows,...record.remainingEarlyRows].sort((a,b)=>a-b), priorRows);
  assert.equal(record.remainingEarlyRows.length,45);
  const ids = record.reviewedRows.map(r=>r.cardId);
  assert.deepEqual(Array.from(u.vocab), [...ids,...record.reused]);
  assert.equal(ids.length,10); assert.equal(new Set(u.vocab).size,14);
  const n4 = new Map(d.jlpt.N4.vocab.map(x => [x.id,x])), n5 = d.jlpt.N5.vocab;
  for (const row of record.reviewedRows) {
    const x = n4.get(row.cardId), others = [...n5,...n4.values()].filter(y=>y.id!==x.id);
    assert.equal(x.term,row.term); assert.equal(x.reading,row.reading);
    assert(others.every(y=>y.term!==x.term && y.reading!==x.reading),x.term+' duplicates an installed objective');
    for (const k of ['example','extraExample']) {
      assert(x[k].includes(x.term) && x[k+'Reading'].includes(x.reading) && x[k+'Meaning']);
      assert(!/\p{Script=Han}/u.test(x[k+'Reading']));
    }
    assert.notEqual(x.example,x.extraExample); assert.notEqual(x.exampleMeaning,x.extraExampleMeaning);
    const e = ledger.entries.find(y=>y.cardId===x.id);
    assert.deepEqual(e.referenceMatches.map(s=>s.url),record.sourcePages);
  }
  const allow = c.TENKA_N4_QUIZ.allowed;
  for (const [a,y] of [[210,n4.get('n4-v-177')],[212,n4.get('n4-v-136')],[213,n5.find(x=>x.term==='授業')],[215,n4.get('n4-v-140')]]) {
    const x=n4.get('n4-v-'+a); assert(!allow(x,y)&&!allow(y,x),x.term+' / '+y.term);
  }
  const snapshot = JSON.stringify(d);
  vm.runInContext(fs.readFileSync('content-pack-v55.js','utf8'),c); assert.equal(JSON.stringify(d),snapshot);
  for (const l of ['N5','N3','N2','N1']) {
    c.openLevel(l); assert(!b.html.includes(u.title)); c.openN4Practice(u.id,'reading'); assert.equal(b.state.view,'level');
  }
  c.openLevel('N4'); assert(b.html.includes(u.title)); c.openN4Practice(u.id,'cards');
  for (const id of ids) {
    assert.equal(b.state.cards[b.state.cardIndex].id,id);
    assert(b.html.includes(n4.get(id).extraExampleMeaning)); c.rateCard('good');
  }

  // All time ranges are minutes after 13:00. Decide the key from the intersection, not the order of the choices.
  const windows = [[0,60],[20,60],[0,50]], duration = 30;
  const starts = Array.from({length:61},(_,n)=>n).filter(t=>windows.every(([a,z])=>a<=t && t+duration<=z));
  assert.deepEqual(starts,[20]);
  const clock = m=>'13.'+String(m).padStart(2,'0');
  const speaker = [{name:'Nakagawa',topic:'transport',guided:false},{name:'Mori',topic:'transport',guided:true},{name:'Hayashi',topic:'fish',guided:true}]
    .filter(x=>x.topic==='transport' && x.guided);
  assert.equal(speaker.length,1);
  const decisions = {
    'waktu-bersama':[clock(starts[0])+'–'+clock(starts[0]+duration)+'.','学生は十三時から十四時まで','先生は十三時二十分から十四時まで','十三時から十三時五十分まで','三十分かかります'],
    'hasil-rapat':['Peta akan diterjemahkan ke bahasa Inggris.','英語に翻訳することに決まりました','意見が出ましたが、まだ決まっていません','金曜日は地図を作る日','渡すのは月曜日'],
    narasumber:[speaker[0].name+'.','中川さんは町の交通を研究','案内の経験はありません','森さんも町の交通を研究していて、去年、留学生を案内','林さんも留学生を案内','川の魚'],
    'bagi-tugas':['Mencetak panduan bahasa Inggris yang sudah jadi.','英語の案内はもうできた','私はインドネシア語の案内を作る','英語の方は印刷してくれる？」「わかった'],
    'setelah-kuliah':['Berlatih percakapan bahasa Jepang berpasangan.','講義の間は先生の話を聞くだけ','そのあと二人ずつで日本語の会話','発音の練習は来週'],
    'tujuan-panduan':['Memasukkan foto tempat berbelok agar rute mudah diikuti.','迷わずに来てもらうため','店の紹介はその目的とあまり関係がない','曲がる所の写真','道が分かりやすくなるね。そうしよう']
  };
  assert.equal(new Set([...u.reading,...u.listening].map(p=>p.jp)).size,6);
  for (const mode of ['reading','listening']) {
    c.openLevel('N4'); c.openN4Practice(u.id,mode);
    assert.deepEqual(Array.from(u[mode],p=>p.id),record[mode]);
    for (const [i,p] of u[mode].entries()) {
      const q = b.state.quiz.items[i], [key,...clues] = decisions[p.id];
      assert(clues.every(clue=>p.jp.includes(clue)),p.id); assert.equal(q.choices[q.answer],key);
      assert.equal(new Set(q.choices).size,4); assert(!/\p{Script=Han}/u.test(p.kana));
      assert(!b.html.includes(p.idn) && !b.html.includes(p.why));
      if (mode==='listening') {
        assert(!b.html.includes(p.jp) && !b.html.includes(p.kana)); c.replayPassage(); assert.equal(b.spoken.at(-1),p.kana);
      } else assert(b.html.includes(p.jp) && b.html.includes(p.kana));
      c.answerQuiz(i<(mode==='reading'?2:1)?(q.answer+1)%4:q.answer); b.advance(720);
    }
    for (const p of u[mode]) assert(b.html.includes(p.idn) && b.html.includes(p.why));
  }
  const p = boot({storedProgress:JSON.parse(b.storage['tenka-progress'])}).state.progress;
  assert.equal(p.best['N4-rapat-penyambutan-reading'],33); assert.equal(p.best['N4-rapat-penyambutan-listening'],67);
  for (const [k,v] of Object.entries(oldBest)) assert.equal(p.best[k],v);
  for (const [k,v] of Object.entries(oldReviews)) assert.deepEqual(JSON.parse(JSON.stringify(p.reviews[k])),v);
  assert(ids.every(id=>p.reviews[id]));
  console.log('N4 welcome meeting: 10 new and 4 reused vocabulary IDs; six decisions, unique time slot and eligible speaker, distinct scores and retained progress passed.');
};
if (require.main===module) module.exports();
