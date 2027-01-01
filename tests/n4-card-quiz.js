const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const load=require('./helpers/load-content'),boot=require('./helpers/boot-runtime'),coverage=require('../docs/n4-kotoba-coverage.json');
require('./n4-kitchen-unit')();
require('./n4-class-plan')();
require('./n4-park-unit')();
require('./n4-transit')();
require('./n4-counter-unit')();
require('./n4-moving-unit')();
require('./n4-meeting-unit')();
require('./n4-school-notices')();
require('./n4-visitor-unit')();
require('./n4-cross-topic')();
require('./n4-hanami')();
require('./n4-sports-day')();
const {data:D,context,files}=load(),pack='content-pack-v51.js',policy=context.TENKA_N4_QUIZ;
assert(files.includes(pack)&&policy,'the real manifest loads N4 lexical teaching and practice policy');
const before={window:null};before.window=before;vm.createContext(before);
for(const f of files.filter(f=>f!==pack))vm.runInContext(fs.readFileSync(f,'utf8'),before);
for(const level of ['N5','N3','N2','N1'])assert.equal(JSON.stringify(D.jlpt[level]),JSON.stringify(before.TENKA_DATA.jlpt[level]),'preserve '+level);
assert.equal(JSON.stringify(D.kaigo),JSON.stringify(before.TENKA_DATA.kaigo));
for(const kind of ['grammar','kanji'])assert.equal(JSON.stringify(D.jlpt.N4[kind]),JSON.stringify(before.TENKA_DATA.jlpt.N4[kind]));
for(const c of before.TENKA_DATA.jlpt.N4.vocab){const now=D.jlpt.N4.vocab.find(x=>x.id===c.id);assert(now);for(const [k,v] of Object.entries(c))assert.equal(JSON.stringify(now[k]),JSON.stringify(v),'preserve legacy '+c.id+'/'+k);}
const snapshot=JSON.stringify(D);vm.runInContext(fs.readFileSync(pack,'utf8'),context);assert.equal(JSON.stringify(D),snapshot,'reload is idempotent');
const absent={window:{}};vm.runInNewContext(fs.readFileSync(pack,'utf8'),absent);assert.deepEqual(absent.window,{});
const byId=new Map(D.jlpt.N4.vocab.map(c=>[c.id,c]));assert.equal(byId.size,D.jlpt.N4.vocab.length);
for(const c of byId.values()){
 for(const f of ['term','reading','meaning','category','example','exampleReading','exampleMeaning','note'])assert(typeof c[f]==='string'&&c[f].trim(),c.id+'/'+f);
 for(const f of ['reading','exampleReading','extraExampleReading'])if(c[f])assert(!/\p{Script=Han}/u.test(c[f]),c.id+'/'+f+' must use authored kana');
 if(c.extraExample)assert(c.extraExampleReading&&c.extraExampleMeaning);
 assert(coverage.entries.some(e=>e.cardId===c.id&&e.term===c.term),'actual sense coverage: '+c.id);
 assert(policy.voice(c).endsWith(c.exampleReading)&&!/\p{Script=Han}/u.test(policy.voice(c)),'contextual kana: '+c.id);
}
assert.equal(coverage.status,'OPEN');assert.equal(coverage.officialJlptInventory,false);assert.equal(coverage.fullReferenceReconciliation,false);
assert.equal(new Set(coverage.entries.map(e=>e.cardId)).size,byId.size);
for(const e of coverage.entries){assert(byId.has(e.cardId)&&e.scope&&e.practice.length);assert(e.referenceMatches.some(r=>r.level==='N4'&&/^https:\/\//.test(r.url)));if(e.role==='application-extension'){assert.equal(e.countAsNewN4Word,false);assert(D.jlpt.N5.vocab.some(c=>c.id===e.canonicalCardId&&c.term===(e.canonicalTerm||e.term)),'real prerequisite');}}
// Reconcile the independent source window against the actual loaded N5/N4 decks.
for(const w of coverage.referenceWindows){
 assert.equal(w.rows.length,w.lastRow-w.firstRow+1);
 assert.equal(new Set(w.rows.map(row=>row.term)).size,w.rows.length);
 for(const {term,cardId,cardTerm=term,reading,cardMeaning} of w.rows){
  const matches=[...D.jlpt.N5.vocab,...byId.values()].filter(c=>c.term===cardTerm);
  if(cardId===null){
   assert.equal(cardTerm,term,'unmapped source headwords must be checked as printed');
   assert.equal(matches.length,0,'reconcile this newly installed headword: '+term);
  }else{
   const card=matches.find(c=>c.id===cardId);
   assert(card,'mapped vocabulary identity for '+term);
   if(cardTerm!==term){
    assert.equal(reading,card.reading,'alternate spelling must match the reading: '+term);
    assert.equal(cardMeaning,card.meaning,'alternate spelling must map the taught sense: '+term);
   }
  }
 }
}
const outward=coverage.entries.find(e=>e.cardId==='n4-v-14');assert(outward.referenceMatches.some(r=>r.source==='bunpro'&&r.level==='N2'),'retain the publisher level disagreement, not fabricated N4 lexical support');
const byTerm=t=>D.jlpt.N4.vocab.find(c=>c.term===t);
assert(!policy.allowed(byTerm('素晴らしい'),byTerm('すごい'))&&!policy.allowed(byTerm('すごい'),byTerm('素晴らしい')),'overlapping praise cannot compete in either quiz direction');
// Both verbs can translate as “say”; neither is a fair distractor for the other.
const humbleSay=byTerm('申す'),addressSomeone=byTerm('申し上げる');
assert(!policy.allowed(humbleSay,addressSomeone)&&!policy.allowed(addressSomeone,humbleSay),'overlapping humble-speech choices must never compete');
const respectfulSay=byTerm('仰る');
for(const humble of [humbleSay,addressSomeone])assert(!policy.allowed(respectfulSay,humble)&&!policy.allowed(humble,respectfulSay),'respectful and humble speech cannot compete as translations');
const minutes=D.jlpt.N5.vocab.find(c=>c.id==='n5-v-20-counter-026'),enough=byTerm('十分');
assert.equal(minutes.term,enough.term);assert.notEqual(minutes.id,enough.id);
assert.equal(policy.primaryReading(minutes),'じゅっぷん');assert.equal(policy.primaryReading(enough),'じゅうぶん');
assert(!policy.allowed(minutes,enough)&&!policy.allowed(enough,minutes),'the two readings of 十分 cannot compete on a written prompt');
const kind=byTerm('親切'),anticipation=byTerm('楽しみ');
assert.equal(kind.id,'n4-v-80');assert.equal(anticipation.id,'n4-v-81');
assert(kind.example.includes('親切な')&&kind.extraExample.includes('親切に'),'helpful noun modification and manner');
assert(anticipation.example.includes('楽しみです')&&anticipation.extraExample.includes('楽しみにしています'),'two anticipation constructions');
for(const c of [kind,anticipation]){
 assert(!D.jlpt.N5.vocab.some(v=>v.term===c.term||v.reading===c.reading),'new N4 term and reading are distinct from N5');
 assert.equal(coverage.entries.find(e=>e.cardId===c.id).referenceMatches.length,2,'independent lexical mappings');
}
assert.equal(D.jlpt.N5.vocab.find(c=>c.id==='n5-v-19-feelings-008').term,'優しい');
assert.equal(D.jlpt.N5.vocab.find(c=>c.id==='n5-v-19-feelings-003').term,'楽しい');
// A returning learner studying the contrasting verb must keep the original card's review.
{
 const previous=boot(); previous.context.openFlash('N4','vocab');
 const original=previous.state.cards.findIndex(c=>c.id==='n4-v-01'&&c.term==='間に合う');
 assert(original>=0);previous.state.cardIndex=original;previous.context.rateCard('good');
 const saved=JSON.parse(previous.storage['tenka-progress']);
 const current=boot({storedProgress:saved});current.context.openFlash('N4','vocab');
 const late=current.state.cards.findIndex(c=>c.term==='遅れる');
 assert(late>=0);current.state.cardIndex=late;current.context.rateCard('again');
 const next=boot({storedProgress:JSON.parse(current.storage['tenka-progress'])});
 assert.deepEqual(JSON.parse(JSON.stringify(next.state.progress.reviews['n4-v-01'])),saved.reviews['n4-v-01']);
 assert(next.state.progress.reviews['n4-v-82'],'the new verb has a separate review history');
}
const missing=byTerm('無くなる'),passedAway=byTerm('亡くなる');
assert.equal(policy.primaryReading(missing),policy.primaryReading(passedAway));
assert.notEqual(policy.voice(missing),policy.voice(passedAway),'the full listening prompts distinguish an item from a person');
assert(!policy.allowed(missing,passedAway)&&!policy.allowed(passedAway,missing),'homophones cannot compete even when their glosses differ');
const repaired=byTerm('直る'),healed=byTerm('治る');
assert.equal(policy.primaryReading(repaired),policy.primaryReading(healed));
assert.notEqual(policy.voice(repaired),policy.voice(healed),'spoken context distinguishes the two naoru senses');
assert(!policy.allowed(repaired,healed)&&!policy.allowed(healed,repaired),'identical isolated readings must not compete');
assert(!policy.allowed(byTerm('とうとう'),byTerm('やっと'))&&!policy.allowed(byTerm('やっと'),byTerm('とうとう')),'overlapping eventual outcomes cannot compete');
assert(!policy.allowed(byTerm('または'),{id:'other',term:'別',meaning:'atau (pilihan lain)'}),'two conjunction glosses must not compete');
assert(!policy.allowed(byTerm('少しも～ない'),byTerm('少なくない'))&&!policy.allowed(byTerm('少なくない'),byTerm('少しも～ない')),'opposite quantity forms cannot compete as translations');
assert(byTerm('～代').example.includes('七十代')&&byTerm('～代').extraExample.includes('九十年代'),'age decade and chronological decade are both contextualized');
assert(byTerm('ほとんど').example&&!byTerm('ほとんど').example.includes('ありません')&&byTerm('ほとんど').extraExample.includes('ありません'),'positive and negative almost-all senses');
assert(byTerm('ずっと').note.includes('perbandingan')&&byTerm('ずっと').note.includes('di luar sasaran'),'continuous-time scope explicitly excludes the comparison sense');
assert(['こんな','そんな','あんな','どんな'].every(x=>(byTerm('こんな・そんな・あんな・どんな').example+byTerm('こんな・そんな・あんな・どんな').extraExample).includes(x)),'all four noun-modifying demonstratives reach examples');
assert(byTerm('真（ま・まっ・まん）～').example.includes('真っ白')&&byTerm('真（ま・まっ・まん）～').extraExample.includes('真ん中'),'fixed emphatic forms are contextualized');
assert(byTerm('ほかに（も）・ほかには').example.includes('のほかに')&&byTerm('ほかに（も）・ほかには').extraExample.includes('ほかには'),'addition and other-alternative focus');
assert(byTerm('～化する').example.includes('を自動化')&&byTerm('～化する').extraExample.includes('国際化'),'transitive and changing-state contexts');
assert(byTerm('～風').note.includes('かぜ')&&byTerm('～風').example.includes('日本風'),'style suffix cannot be confused with wind');
assert(byTerm('さすが').extraExample.includes('さすがの先生も'),'expected excellence and even-that-person scope');
assert.equal(byTerm('だいたい').example.includes('十五分'),true,'actual numeric-approximation context');
assert(byTerm('また').example.includes('また、公園'),'actual additive connection, not only repetition');
assert(byTerm('取り出す').example.includes('から')&&byTerm('取り出す').extraExample.includes('から'),'outward contexts');
assert(byTerm('やっと').extraExample.includes('のがやっと'),'barely-able sense has its own example');

let runs=0;
for(const type of ['mix','listening'])for(const mode of ['wrong','timeout','correct']){
 let seed=61926;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296},seen=new Set();
 const target=type==='listening'?D.jlpt.N4.vocab:[...D.jlpt.N4.kanji,...D.jlpt.N4.vocab];
 for(let session=0;session<target.length*3&&seen.size<target.length;session++){
  const b=boot({random,storedProgress:{best:{['N4-'+type]:75},quizRuns:{['N4-'+type]:2},grammarDone:{'n5-g-01':'saved','n4-g-05':'saved'},reviews:{'n5-v-01':{rating:'good',due:'2030-01-01T00:00:00Z'}},handoffDone:{'h-26':'saved'}}});
  const cards=b.context.TENKA_CORE.allLevelCards('N4'),sources=new Map(cards.map(c=>[c.id,c]));
  b.context.startQuiz('N4',type);const q=b.state.quiz;assert.equal(b.state.returnView,'level');assert.equal(q.items.length,10);assert.equal(new Set(q.items.map(i=>i.sourceId)).size,10);
  if(type==='listening'){assert(b.html.includes('Pilih arti kata pertama'));assert(!b.html.includes('<div class="jp">'),'listening target is hidden');b.advance(80);assert.equal(b.spoken.at(-1),q.items[0].voiceText);}
  for(const item of q.items){
   const c=sources.get(item.sourceId);assert(c,'N4 isolation');seen.add(c.id);if(type==='listening')assert.equal(c._kind,'vocab');
   assert.equal(item.choices.length,4);assert.equal(new Set(item.choices).size,4);assert.equal(item.choices[item.answer],c.meaning);assert.equal(item.optionIds[item.answer],c.id);
   assert(item.example===c.example&&item.exampleReading===c.exampleReading&&item.exampleMeaning===c.exampleMeaning&&item.explanation);
   for(const id of item.optionIds.filter(id=>id!==c.id))assert(policy.allowed(c,sources.get(id)),'no competing overlapping glosses');
   assert(item.voiceText.endsWith(c.exampleReading)&&!/\p{Script=Han}/u.test(item.voiceText));
   const total=b.state.progress.total;if(mode==='timeout')b.advance(30000);else b.context.answerQuiz(mode==='correct'?item.answer:(item.answer+1)%item.choices.length);
   b.context.answerQuiz(item.answer);assert.equal(b.state.progress.total,total+1,'duplicate tap is ignored');b.advance(700);
  }
  b.advance(80);assert(q.finished&&q.saved);assert.equal(q.score,mode==='correct'?q.items.length:0);assert.equal((b.html.match(/class="muted-box quiz-review"/g)||[]).length,q.items.length);if(mode==='timeout')assert(b.html.includes('Waktu habis'));
  for(const item of q.items)assert(b.html.includes(item.exampleMeaning)&&b.html.includes(item.explanation),'actual translated review');
  b.context.TENKA_CORE.render();b.advance(100);assert.equal(b.state.progress.quizRuns['N4-'+type],3,'save once');assert.equal(b.events.length,q.items.length,'one reaction per question/session');
  const restored=boot({storedProgress:JSON.parse(b.storage['tenka-progress'])});assert.equal(restored.state.progress.best['N4-'+type],mode==='correct'?100:75);assert.equal(restored.state.progress.grammarDone['n5-g-01'],'saved');assert.equal(restored.state.progress.grammarDone['n4-g-05'],'saved');assert(restored.state.progress.reviews['n5-v-01']);assert.equal(restored.state.progress.handoffDone['h-26'],'saved');
  assert.equal(Object.keys(restored.state.progress.reviews).length,1,'quiz does not invent flashcard mastery');b.context.go('level');assert.equal(b.state.view,'level');runs++;
 }
 assert.equal(seen.size,target.length,type+'/'+mode+': all targets reached');
}
const b=boot();b.context.openFlash('N4','vocab');for(let i=0;i<b.state.cards.length;i++){b.state.cardIndex=i;b.context.TENKA_CORE.render();const c=b.state.cards[i];assert(b.html.includes(c.exampleReading));assert(b.html.includes(c.note));if(c.extraExample)assert(b.html.includes(c.extraExample)&&b.html.includes(c.extraExampleReading)&&b.html.includes(c.extraExampleMeaning),'second sense context reaches the actual card');assert(b.html.includes("speakText('"+policy.primaryReading(c)+"')"),'flash speech uses authored reading');}const c=b.state.cards[b.state.cardIndex];b.context.rateCard('good');const restored=boot({storedProgress:JSON.parse(b.storage['tenka-progress'])});assert(restored.state.progress.reviews[c.id],'N4 SRS survives reload');
console.log(`N4 lexical practice: ${byId.size} rich cards; all-target written/listening wrong-timeout-correct flows in ${runs} sessions, semantic exclusion, kana, review, finite exits, old progress and SRS passed. Full N4 remains OPEN.`);
