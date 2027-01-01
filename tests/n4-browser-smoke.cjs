const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto'),assert=require('node:assert/strict');
let playwright;try{playwright=require('playwright')}catch(error){if(!process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES)throw error;playwright=require(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright'))}
const {chromium}=playwright,base=path.resolve(__dirname,'..'),fonts=process.env.TENKA_TEST_JAPANESE_FONT_DIR,out=process.env.TENKA_UI_AUDIT_OUTPUT||path.join(os.tmpdir(),'tenka-n4-ui-audit');
// Optional browser QA follows the real manifest. Core CI runs the dependency-free content/runtime gates.
(async()=>{
 fs.mkdirSync(out,{recursive:true});const browser=await chromium.launch({...(process.env.TENKA_TEST_CHROMIUM?{executablePath:process.env.TENKA_TEST_CHROMIUM}:{}),headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
 try{
 const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[],results=[],vocabularyResults=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('https://tenka.test/**',async route=>{const name=decodeURIComponent(new URL(route.request().url()).pathname),root=name.startsWith('/fonts/')?fonts:base,file=path.join(root||base,name.startsWith('/fonts/')?name.slice(7):name==='/'?'index.html':name),types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.webmanifest':'application/manifest+json','.mp3':'audio/mpeg','.woff2':'font/woff2'};await route.fulfill(fs.existsSync(file)&&fs.statSync(file).isFile()?{path:file,contentType:types[path.extname(file)]||'application/octet-stream'}:{status:404,body:'Missing local test asset'});});
 await page.goto('https://tenka.test/');await page.waitForFunction(()=>window.TENKA_READY);
 if(fonts){await page.addStyleTag({content:fs.readFileSync(path.join(fonts,'400.css'),'utf8').replaceAll('url(./files/','url(https://tenka.test/fonts/files/')+'\nhtml,body{font-family:"Noto Sans JP",sans-serif}'});await page.evaluate(async()=>{await document.fonts.load('16px "Noto Sans JP"',[...new Set(JSON.stringify(TENKA_DATA.jlpt.N4))].join(''));await document.fonts.ready;});}
 for(const viewport of [{width:320,height:844},{width:390,height:844},{width:720,height:844},{width:1280,height:800},{width:1440,height:900}]){
  await page.setViewportSize(viewport);await page.evaluate(()=>openGrammar('N4'));
  const row=await page.evaluate(()=>({width:innerWidth,height:innerHeight,grammarCardsChecked:document.querySelectorAll('.grammar-card').length,pageWidth:document.documentElement.scrollWidth,bad:[...document.querySelectorAll('.grammar-card,.grammar-card-head,.grammar-block,.grammar-note,.grammar-actions')].filter(el=>el.scrollWidth>el.clientWidth+2).map(el=>el.className)}));results.push(row);assert(row.pageWidth<=row.width&&!row.bad.length,'N4 grammar layout must fit '+row.width);
 }
 await page.locator('.grammar-card').nth(4).screenshot({path:path.join(out,'n4-benefactive-lesson.png')});
 await page.locator('.grammar-card').nth(9).screenshot({path:path.join(out,'n4-action-phase-lesson.png')});
 await page.locator('.grammar-card').nth(17).screenshot({path:path.join(out,'n4-ability-lesson.png')});
 await page.setViewportSize({width:390,height:844});await page.locator('.grammar-card').last().screenshot({path:path.join(out,'n4-latest-lesson.png')});await page.evaluate(()=>openGrammar('N5'));await page.locator('[onclick="toggleGrammar(\'n5-g-01\')"]').click();
 await page.evaluate(()=>openGrammar('N4'));await page.locator('[onclick="toggleGrammar(\'n4-g-05\')"]').click();assert(await page.evaluate(()=>!!TENKA_CORE.state.progress.grammarDone['n4-g-05']));
 await page.locator('.grammar-quiz-btn').click();const count=await page.evaluate(()=>TENKA_CORE.state.quiz.items.length);assert(count>2&&count<=10);assert(await page.evaluate(()=>TENKA_CORE.state.quiz.items.every(q=>q.sourceId.startsWith('n4-g-'))));
 await page.evaluate(()=>{TENKA_CORE.state.seconds=1});await page.waitForFunction(()=>TENKA_CORE.state.quiz.i===1);
 for(let i=1;i<count;i++){const answer=await page.evaluate(i=>{const q=TENKA_CORE.state.quiz.items[i];return i===1?(q.answer+1)%q.choices.length:q.answer},i);await page.locator('#choice-'+answer).click();await page.waitForFunction(i=>TENKA_CORE.state.quiz.i===i+1,i);}
 const expected=Math.round((count-2)/count*100);assert((await page.locator('.quiz-result-score').textContent()).includes(expected+'%'));assert.equal(await page.locator('.quiz-review').count(),count);await page.locator('.quiz-review summary').first().click();assert((await page.locator('.quiz-review').first().textContent()).includes('Waktu habis'));await page.screenshot({path:path.join(out,'n4-context-review.png'),fullPage:true});
 await page.getByRole('button',{name:'Selesai',exact:true}).click();assert.equal(await page.evaluate(()=>TENKA_CORE.state.view),'grammar');
 await page.reload();await page.waitForFunction(()=>window.TENKA_READY);assert(await page.evaluate(expected=>TENKA_CORE.state.progress.best['N4-grammar']===expected&&TENKA_CORE.state.progress.quizRuns['N4-grammar']===1&&!!TENKA_CORE.state.progress.grammarDone['n5-g-01']&&!!TENKA_CORE.state.progress.grammarDone['n4-g-05'],expected),'N4 results and both levels\' mastery survive reload');
 if(fonts){await page.addStyleTag({content:fs.readFileSync(path.join(fonts,'400.css'),'utf8').replaceAll('url(./files/','url(https://tenka.test/fonts/files/')+'\nhtml,body{font-family:"Noto Sans JP",sans-serif}'});await page.evaluate(async()=>{await document.fonts.load('16px "Noto Sans JP"',[...new Set(JSON.stringify(TENKA_DATA.jlpt.N4.vocab))].join(''));await document.fonts.ready;});}
 for(const width of [320,390,720,1280,1440]){
  await page.setViewportSize({width,height:844});
  const row=await page.evaluate(()=>{
   openFlash('N4','vocab');const s=TENKA_CORE.state,bad=[];s.flipped=true;
   for(let i=0;i<s.cards.length;i++){
    s.cardIndex=i;TENKA_CORE.render();document.querySelector('.muted-box').open=true;
    for(const side of document.querySelectorAll('.flash .face')){
     const r=side.getBoundingClientRect();
     const clipped=[...side.querySelectorAll('.reading,.meaning,.example,.term')].some(el=>el.scrollWidth>el.clientWidth+2||el.getBoundingClientRect().bottom>r.bottom+1||el.getBoundingClientRect().top<r.top-1);
     if(clipped||side.scrollHeight>side.clientHeight+2||side.scrollWidth>side.clientWidth+2)bad.push(s.cards[i].id);
    }
    if(document.documentElement.scrollWidth>innerWidth)bad.push('page:'+s.cards[i].id);
    if(s.cards[i].extraExample&&!document.querySelector('.backface').textContent.includes(s.cards[i].extraExampleMeaning))bad.push('hidden-extra:'+s.cards[i].id);
   }
   return{width:innerWidth,vocabularyCardsChecked:s.cards.length,bad};
  });vocabularyResults.push(row);assert.equal(row.bad.length,0,'N4 vocabulary fits at '+width+': '+row.bad.join(','));
 }
 await page.setViewportSize({width:390,height:844});await page.screenshot({path:path.join(out,'n4-latest-vocabulary.png'),fullPage:true});
 await page.evaluate(()=>{window.__n4Spoken=[];Object.defineProperty(speechSynthesis,'speak',{configurable:true,value:u=>window.__n4Spoken.push(u.text)});Object.defineProperty(speechSynthesis,'cancel',{configurable:true,value:()=>{}});openFlash('N4','vocab');TENKA_CORE.state.cardIndex=TENKA_CORE.state.cards.findIndex(c=>c.id==='n4-v-14');TENKA_CORE.render()});
 await page.locator('.session-audio').click();assert.equal(await page.evaluate(()=>window.__n4Spoken.at(-1)),'とりだす');
 await page.locator('.flash').click();assert(await page.locator('.backface').textContent().then(t=>t.includes('ポケットから鍵を取り出してください。')));await page.locator('.muted-box summary').click();assert((await page.locator('.muted-box').textContent()).includes('Pelajari arti tiap kata majemuk.'));
 await page.locator('[onclick="rateCard(\'good\')"]').click();assert(await page.evaluate(()=>!!TENKA_CORE.state.progress.reviews['n4-v-14']));
 for(const type of ['mix','listening']){
  await page.evaluate(type=>{window.__n4Spoken=[];startQuiz('N4',type)},type);
  const size=await page.evaluate(()=>TENKA_CORE.state.quiz.items.length);assert.equal(size,10);
  if(type==='listening'){
   assert.equal(await page.locator('.question .jp').count(),0,'listening target is hidden');await page.waitForFunction(()=>window.__n4Spoken.length>0);await page.locator('.quiz-replay').click();assert(await page.evaluate(()=>window.__n4Spoken.at(-1)===TENKA_CORE.state.quiz.items[0].voiceText));
  }else assert(await page.locator('.question .quiz-help').count()>0,'written target includes its context');
  const first=await page.evaluate(()=>TENKA_CORE.state.quiz.items[0]);
  if(type==='mix'){await page.evaluate(()=>{TENKA_CORE.state.seconds=1});await page.waitForFunction(()=>TENKA_CORE.state.quiz.i===1);}
  for(let i=type==='mix'?1:0;i<size;i++){
   const answer=await page.evaluate(i=>{const q=TENKA_CORE.state.quiz.items[i];return i===1?(q.answer+1)%q.choices.length:q.answer},i);await page.locator('#choice-'+answer).click();await page.waitForFunction(i=>TENKA_CORE.state.quiz.i===i+1,i);
  }
  assert.equal(await page.locator('.quiz-review').count(),size);await page.locator('.quiz-review summary').first().click();assert((await page.locator('.quiz-review').first().textContent()).includes(first.exampleMeaning));
  if(type==='mix')assert((await page.locator('.quiz-review').first().textContent()).includes('Waktu habis'));
  await page.getByRole('button',{name:'Selesai',exact:true}).click();assert.equal(await page.evaluate(()=>TENKA_CORE.state.view),'level');
 }
 await page.reload();await page.waitForFunction(()=>window.TENKA_READY);assert(await page.evaluate(()=>TENKA_CORE.state.progress.quizRuns['N4-mix']===1&&TENKA_CORE.state.progress.quizRuns['N4-listening']===1&&TENKA_CORE.state.progress.best['N4-mix']===80&&TENKA_CORE.state.progress.best['N4-listening']===90&&!!TENKA_CORE.state.progress.reviews['n4-v-14']&&!!TENKA_CORE.state.progress.grammarDone['n5-g-01']&&!!TENKA_CORE.state.progress.grammarDone['n4-g-05']),'grammar and lexical progress survives reload');
 // Exercise the actual controls and real layout; capture speech payloads rather than claiming physical-device audio.
 await page.evaluate(()=>{window.__unitAudio=[];Object.defineProperty(speechSynthesis,'speak',{configurable:true,value:u=>window.__unitAudio.push(u.text)});Object.defineProperty(speechSynthesis,'cancel',{configurable:true,value:()=>{}})});
 const testedWidths=[320,390,720,1280,1440];
 const fits=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('section[aria-label^="Unit "] .study-row-copy,.question,.choice-text')].every(el=>el.scrollWidth<=el.clientWidth+2));
 async function auditUnit(id,labels,count,misses,taskCount=3){
  const region=page.getByRole('region',{name:'Unit '+id,exact:true});
  const button=mode=>region.getByRole('button',{name:labels[mode]});
  for(const width of testedWidths){
   await page.setViewportSize({width,height:844});await page.evaluate(()=>openLevel('N4'));assert(await fits(),id+' menu '+width);
   if(count){
    await button('cards').click();assert.equal(await page.evaluate(()=>TENKA_CORE.state.cards.length),count);await page.locator('.study-session-head .back').click();
   }else{assert.equal(await region.getByRole('button').count(),2,id+' comprehension only');}
  }
  const result={widths:testedWidths,readingTasks:0,listeningTasks:0,hiddenTranscript:true,kanaReplay:true,translatedReview:true};
  for(const mode of ['reading','listening']){
   await button(mode).click();const size=await page.evaluate(()=>TENKA_CORE.state.quiz.items.length);assert.equal(size,taskCount);
   for(let i=0;i<size;i++){
    const item=await page.evaluate(i=>TENKA_CORE.state.quiz.items[i],i);assert(item.sourceId.startsWith(id+'/'+mode+'/'));
    if(mode==='listening'){
     const before=await page.evaluate(()=>window.__unitAudio.length);await page.locator('.quiz-replay').click();await page.waitForFunction(({before,text})=>window.__unitAudio.length>before&&window.__unitAudio.at(-1)===text,{before,text:item.voiceText});
     const visible=await page.locator('.question').innerText();assert(!visible.includes(item.example)&&!visible.includes(item.exampleReading));
    }else{await page.getByText('Bantuan kana',{exact:true}).click();assert((await page.locator('.question').innerText()).includes(item.exampleReading));}
    for(const width of testedWidths){await page.setViewportSize({width,height:844});assert(await fits(),item.sourceId+' at '+width);}
    await page.locator('#choice-'+(i<misses[mode]?(item.answer+1)%4:item.answer)).click();await page.waitForFunction(i=>TENKA_CORE.state.quiz.i===i+1,i);
   }
   result[mode+'Tasks']=size;assert.equal(await page.locator('.quiz-review').count(),size);
   for(let i=0;i<size;i++){
    const panel=page.locator('.quiz-review').nth(i);await panel.locator('summary').click();
    const item=await page.evaluate(i=>TENKA_CORE.state.quiz.items[i],i),review=await panel.innerText();for(const key of ['example','exampleReading','exampleMeaning','explanation'])assert(review.includes(item[key]));
   }
   await page.getByRole('button',{name:'Selesai',exact:true}).click();
  }
  return result;
 }
 const unitResult=await auditUnit('dapur',{cards:/Pelajari kosakata dapur/,reading:/Baca catatan kelas/,listening:/Simak pesan dari dapur/},16,{reading:1,listening:1});
 const classPlanResult=await auditUnit('jadwal-kelas',{cards:/Pelajari kosakata jadwal/,reading:/Baca pengumuman kelas/,listening:/Simak pesan tentang jadwal/},19,{reading:0,listening:2});
 const parkResult=await auditUnit('taman',{cards:/Pelajari kosakata taman/,reading:/Baca pengumuman taman/,listening:/Simak pesan dari taman/},13,{reading:2,listening:0});
 const transitResult=await auditUnit('transportasi',{cards:/Pelajari kanji dan kata perjalanan/,reading:/Baca jadwal dan petunjuk jalan/,listening:/Simak pengumuman perjalanan/},12,{reading:1,listening:0});
 async function auditKanjiDeck(source,label,count){
 await page.evaluate(()=>openLevel('N4'));await page.getByRole('button',{name:label}).click();
 const cards=await page.evaluate(source=>TENKA_DATA.jlpt.N4.kanji.filter(x=>x.kanjiSource===source),source);
 assert.equal(cards.length,count);
 for(const card of cards){
  await page.locator('.flash').click();
  assert((await page.locator('.backface').innerText()).includes(card.extraExampleMeaning));
  await page.locator('.kanji-study-notes summary').click();assert((await page.locator('.kanji-study-notes').innerText()).includes(card.mnemonic));
  await page.getByRole('button',{name:'🔊 Contoh',exact:true}).click();await page.waitForFunction(s=>window.__unitAudio.at(-1)===s,card.exampleReading);
  for(const width of [320,1440]){await page.setViewportSize({width,height:844});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('.backface').scrollHeight<=document.querySelector('.backface').clientHeight+2),card.id+' layout '+width);}
  await page.getByRole('button',{name:/Hafal/}).click();
 }
 return cards.length;
 }
 transitResult.kanjiCardsChecked=await auditKanjiDeck('transit',/Pelajari kanji dan kata perjalanan/,8);
 const counterResult=await auditUnit('loket-warga',{cards:/Pelajari kosakata loket/,reading:/Baca pemberitahuan di loket/,listening:/Simak percakapan di loket/},12,{reading:1,listening:2});
 const movingResult=await auditUnit('pindah-rumah',{cards:/Pelajari kosakata pindah rumah/,reading:/Baca petunjuk pindahan/,listening:/Simak rencana pindah rumah/},12,{reading:0,listening:1});
 const meetingResult=await auditUnit('rapat-penyambutan',{cards:/Pelajari kosakata rapat/,reading:/Baca catatan panitia/,listening:/Simak percakapan panitia/},14,{reading:2,listening:1});
 const schoolResult=await auditUnit('pengumuman-sekolah',{cards:/Pelajari kanji pengumuman sekolah/,reading:/Baca papan pengumuman/,listening:/Simak petunjuk guru/},14,{reading:1,listening:0});
 schoolResult.kanjiCardsChecked=await auditKanjiDeck('school-notices',/Pelajari kanji pengumuman sekolah/,10);
 const visitorResult=await auditUnit('menerima-tamu',{cards:/Pelajari kosakata menerima tamu/,reading:/Baca petunjuk kunjungan/,listening:/Simak percakapan penerima tamu/},15,{reading:0,listening:2});
 const hanamiResult=await auditUnit('hanami-senja',{cards:/Pelajari kosakata hanami/,reading:/Baca petunjuk hanami/,listening:/Simak kabar dari festival/},14,{reading:1,listening:0});
 const sportsResult=await auditUnit('hasil-lomba',{cards:/Pelajari kosakata lomba/,reading:/Baca papan hasil dan jadwal lomba/,listening:/Simak percakapan hari olahraga/},11,{reading:0,listening:1});
 const diagnosticId='cek-lintas-topik-1';
 const diagnosticResult=await auditUnit(diagnosticId,{reading:/Coba lima bacaan/,listening:/Coba lima soal menyimak/},0,{reading:2,listening:1},5);
 // A better second reading score must not replace the first score or alter listening.
 const diagnosticMenu=page.getByRole('region',{name:'Unit '+diagnosticId,exact:true});
 await diagnosticMenu.getByRole('button',{name:/Coba lima bacaan/}).click();
 for(let i=0;i<5;i++){
  const key=await page.evaluate(i=>TENKA_CORE.state.quiz.items[i].answer,i);
  await page.locator('#choice-'+key).click();await page.waitForFunction(i=>TENKA_CORE.state.quiz.i===i+1,i);
 }
 await page.getByRole('button',{name:'Selesai',exact:true}).click();

 await page.reload();await page.waitForFunction(()=>window.TENKA_READY);await page.evaluate(()=>openLevel('N4'));
 for(const [id,scores]of [['dapur',[67,67]],['jadwal-kelas',[100,33]],['taman',[33,100]],['transportasi',[67,100]],['loket-warga',[67,33]],['pindah-rumah',[100,67]],['rapat-penyambutan',[33,67]],['pengumuman-sekolah',[67,100]],['menerima-tamu',[100,33]],['hanami-senja',[67,100]],['hasil-lomba',[100,67]]]){
  const buttons=page.getByRole('region',{name:'Unit '+id,exact:true}).getByRole('button');
  for(const [i,score]of scores.entries())assert((await buttons.nth(i+1).innerText()).includes('3 soal tanpa timer · 1 sesi selesai · terbaik '+score+'%'),id+' persisted score '+score);
 }
 assert(await page.evaluate(()=>TENKA_N4_SCHOOL.kanji.every(id=>TENKA_CORE.state.progress.reviews[id])),'school kanji reviews survive reload');
 assert(await page.evaluate(()=>TENKA_N4_TRANSIT.kanji.every(id=>TENKA_CORE.state.progress.reviews[id])),'all transit kanji reviews survive reload');
 assert((await diagnosticMenu.getByRole('button',{name:/Coba lima bacaan/}).innerText()).includes('2 sesi selesai · pertama 60% · terbaik 100%'));
 assert((await diagnosticMenu.getByRole('button',{name:/Coba lima soal menyimak/}).innerText()).includes('1 sesi selesai · pertama 80% · terbaik 80%'));
 diagnosticResult.scoresAfterReload=await page.evaluate(id=>Object.fromEntries(['reading','listening'].map(mode=>{
  const key='N4-'+id+'-'+mode,p=TENKA_CORE.state.progress;
  return [mode,{first:p.diagnosticFirst[key],best:p.best[key],completed:p.quizRuns[key]}];
 })),diagnosticId);
 unitResult.separateScoresAfterReload=classPlanResult.separateScoresAfterReload=parkResult.separateScoresAfterReload=transitResult.separateScoresAfterReload=counterResult.separateScoresAfterReload=movingResult.separateScoresAfterReload=meetingResult.separateScoresAfterReload=schoolResult.separateScoresAfterReload=visitorResult.separateScoresAfterReload=hanamiResult.separateScoresAfterReload=sportsResult.separateScoresAfterReload=true;
 assert.equal(errors.length,0,errors.join('\n'));const loaded=require('./helpers/load-content')(),names=['index.html','styles.css','app-v2.js',...loaded.files],sourceHashes=Object.fromEntries([...new Set(names)].map(name=>[name,crypto.createHash('sha256').update(fs.readFileSync(path.join(base,name))).digest('hex')]));
 const report={browser:'Chromium',font:fonts?'Noto Sans JP':'system font',scope:'Current N4 grammar and installed vocabulary; full N4 curriculum remains OPEN',errors,results,vocabularyResults,unitResult,classPlanResult,parkResult,transitResult,counterResult,movingResult,meetingResult,schoolResult,visitorResult,diagnosticResult,hanamiResult,sportsResult,flows:{richGrammarCards:true,levelIsolatedQuiz:true,timeoutWrongCorrect:true,translatedResultReview:true,finiteExit:true,legacyAndNewProgressReload:true,vocabularyCardsAndExtraExamples:true,vocabularyKanaSpeech:true,vocabularySrsReload:true,writtenLexicalContext:true,listeningHiddenTargetAndKanaReplay:true,lexicalTimeoutWrongCorrectReview:true,lexicalFiniteExitAndProgressReload:true},sourceHashes};fs.writeFileSync(path.join(out,'n4-ui-audit.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({viewports:results.map(r=>r.width),grammarCards:results[0].grammarCardsChecked,vocabularyCards:vocabularyResults[0].vocabularyCardsChecked,errors}));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
