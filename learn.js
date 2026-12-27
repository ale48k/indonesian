const topicCount=topics.length-3,myTopic=topics.length-1,stock=words.length
const clean=s=>String(s||'').trim().replace(/\s+/g,' '),norm=s=>clean(s).toLowerCase().replace(/[.?!…]+$/,'').trim()
const core=words.slice(0,coreSize),storyCards=words.filter(a=>a.p!=null),family=group(topicCount+1)
let wordSequence=0,quiz=null,storyIndex=-1,maxRows=50
function validExtensions(d){
 if(d?.visits!=null&&(typeof d.visits!=='object'||Array.isArray(d.visits)||!Object.entries(d.visits).every(([k,v])=>/^\d{8}$/.test(k)&&v===1&&dateKey(dateFrom(+k))===+k)))return false
 if(d?.items&&Object.values(d.items).some(a=>a?.rating!=null&&(!ratings.includes(a.rating)||!Number.isFinite(a.due))))return false
 if(!d||typeof d!=='object'||d.free!=null&&(typeof d.free!=='object'||Array.isArray(d.free))||d.mine===null)return false
 let m=d.mine??[]
 return Array.isArray(m)&&new Set(m.map(x=>x?.i)).size===m.length&&m.every(a=>a&&Number.isSafeInteger(a.i)&&a.i>=100000&&typeof a.w==='string'&&clean(a.w)&&a.w.length<=500&&typeof a.en==='string'&&clean(a.en)&&a.en.length<=1000&&(!a.clip||Number.isInteger(a.clip)&&a.clip>0&&a.clip<=examples.length))&&
 ['scores','errors'].every(k=>d[k]==null||typeof d[k]==='object'&&!Array.isArray(d[k])&&Object.values(d[k]).every(Number.isFinite))&&(!d.prefix||typeof d.prefix==='string')
}
db.mine??=[];db.errors??={};db.scores??={}
const customEntry=x=>({i:x.i,t:myTopic,w:x.w,en:x.en,ipa:'',mine:true,clip:x.clip})
words.push(...db.mine.map(customEntry))
const byId=new Map(words.map(w=>[w.i,w]))
function dailyList(){
 const mix=[],mine=group(myTopic).slice().reverse(),a=[...storyCards,...family]
 for(let j=0;j<core.length;j++){
  if(j%3===0&&mine[j/3])mix.push(mine[j/3])
  if(j%4===0&&a[j/4])mix.push(a[j/4])
  mix.push(core[j])
 }
 return [...new Set([...words.filter(a=>get(a.i).linked),...mix,...mine.slice(Math.ceil(core.length/3))])]
}
function featureStrip(){
 const next=stories.findIndex(s=>s.ids.some(i=>!learned(i))),k=Math.max(0,next)
 return `<div class="two featured">
 ${btn(`<span class="featureIcon">${ic(stories[k].icon)}</span><div class="grow"><small>My universe · Phrases</small><h3>${stories[k].title}</h3></div>${ic('book-open')}`,'viewStory('+k+')','tile topic storyBtn')}
 ${btn(`<span class="featureIcon">${ic('graduation-cap')}</span><div class="grow"><small>A1 course · ${topicCount} topics</small><h3>Practice in context</h3></div>${ic('list-checks')}`,'go(4)','tile topic courseBtn')}
 </div>`
}
function seeExamples(t){
 modal(topics[t].name,btn(ic('layers')+'Topic practice','openTopic('+t+')','soft')+examples.map(([s,e,x],k)=>x!==t?'':`<div>${exampleLine(s,e,k)}${btn(ic('message-circle-plus')+'Save full sentence','exampleToChat('+k+')','link')}</div>`).join(''))
}
function exampleToChat(k){
 dlg.close();toggleBot(true);$('#message').value=examples[k][0];$('#langPair').value='en';$('#sendWord').requestSubmit()
}
function openTopic(t){
 const a=group(t)
 modal(topics[t].name,`${topicSummary(a)}<div class="two compact">${btn('Study '+a.length+' cards','startTopic('+t+')','primary')}${btn('Browse words','browse('+t+')','soft')}</div>${taskButtons(t)}${btn(ic('book-open')+'All example sentences','seeExamples('+t+')','link')}${talks[t]?dialogue(t):`<h3>In context</h3>${examples.map(([s,e,x],k)=>x===t?exampleLine(s,e,k):'').filter(Boolean).slice(0,3).join('')}`}`)
}
function exampleLine(s,e,k){
 return `<div class="example row"><div class="grow"><b lang="id">${esc(s)}</b><p>${esc(e)}</p></div>${exampleSound(k)}</div>`
}
function stopAudio(){wordSequence++;player.onended=null;player.pause();window.speechSynthesis?.cancel()}
function deviceVoice(){return window.speechSynthesis?.getVoices().find(v=>/^(id|in)([-_]|$)/i.test(v.lang))}
function say(s){
 let v=deviceVoice()
 if(!v){
  let pieces=norm(s).replace(/[?!.,:;”“"]/g,'').split(' ').filter(Boolean).map(part=>words.find(a=>!a.mine&&norm(a.w)===part))
  if(pieces.length&&pieces.every(Boolean)){
   notify('Playing separate words from the course.')
   const ticket=wordSequence
   function next(){if(ticket!==wordSequence||!pieces.length){player.onended=null;return}
    player.src=clipOf(pieces.shift());player.playbackRate=1;player.play().catch(()=>{if(ticket===wordSequence)notify('Recording unavailable.')})
   }
   player.onended=next;next();return
  }
  return notify('No Indonesian voice found. Add one to your device or attach a recording in Lexicon.')
 }
 let utterance=new SpeechSynthesisUtterance(s);utterance.lang='id-ID';utterance.voice=v;utterance.rate=.88
 utterance.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))notify('Voice unavailable. You can attach your own recording.')}
 speechSynthesis.speak(utterance)
}
function playSrc(src,s,rate=1){
 stopAudio();if(!src)return say(s)
 player.src=src;player.playbackRate=rate
 player.play().catch(e=>{if(e.name!=='AbortError')deviceVoice()?say(s):notify('Audio unavailable. Check your connection or attach a recording.')})
}
function clipOf(a){return get(a.i).audio||(a.clip?'audio/s'+(a.clip-1)+'.mp3':!a.mine?'audio/'+a.i+'.mp3':'')}
function play(i,rate=1){const a=word(i);if(a)playSrc(clipOf(a),a.w,rate)}
function playEx(k,rate=1){playSrc('audio/s'+k+'.mp3',examples[k][0],rate)}
function exampleSound(k){return btn(ic('volume-2'),'playEx('+k+')','soft','Hear example')}
function activeStar(i){
 const set=get(i).active
 return btn(ic('star'),'useMore('+i+',this)',set?'activeStar':'',set?'Remove from Use more':'I want to use this more')
}
function useMore(i,b){
 const old=get(i);db.items[i]={...old,active:!old.active}
 if(!save()){db.items[i]=old;return}
 b.outerHTML=activeStar(i);icons()
 if(page===2)results(true)
 notify(old.active?'Removed from Use more':'Saved to Use more')
}
function highlight(a){
 if(a.c==null)return esc(a.w)
 const text=examples[a.c][0],key=norm(a.w).replace(/[.*+?^{}$()|[\]\\]/g,'\\$&'),m=new RegExp('(^|[^a-zA-Z-])('+key+')(?=[^a-zA-Z-]|$)','i').exec(text)
 if(!m)return esc(text)
 const j=m.index+m[1].length
 return esc(text.slice(0,j))+'<mark>'+esc(m[2])+'</mark>'+esc(text.slice(j+m[2].length))
}
function exampleHTML(a,inside=false){
 const r=word(a.ref)
 if(a.c!=null){
  let [s,e]=examples[a.c]
  return `<div class="example row"><div class="grow"><b lang="id">${highlight(a)}</b><p>${esc(e)}</p><p lang="ru">${esc(a.ru||get(a.i).ru)}</p></div>${exampleSound(a.c)}</div>`
 }
 return `<div class="phraseInfo">${(a.ru||get(a.i).ru)?`<p lang="ru">${esc(a.ru||get(a.i).ru)}</p>`:''}${r?`<div class="example row"><div class="grow"><b lang="id">${esc(r.w)}</b><p>${esc(english(r.i))}</p></div>${sound(r.i)}</div>`:''}${a.note||r?.note?`<p class="grammar">${esc(a.note||r.note)}</p>`:''}${!inside&&a.p!=null?btn('View story','viewStory('+a.p+')','link'):''}</div>`
}
function card(reveal){
 shown=reveal;window.scrollTo(0,0)
 if(!deck.length){main.innerHTML=`<div class="review tile center stack"><h2>Session complete!</h2><p>You practiced ${total} ${total===1?'card':'cards'}. Your reviews are scheduled.</p><h3>${ratedWords().length} words learned · Easy</h3>${goal()}${btn('Back home','go(0)','primary')}${btn('More practice','go(1)','soft')}</div>`;nav();icons();return}
 let a=deck[0],{i,w,t}=a,x=get(i),cue=mode===2?esc(english(i)):mode===1&&!reveal?'Listen & recall':mode===0?highlight(a):esc(w)
 main.innerHTML=`<div class="review stack"><div class="row"><h2>${esc(session)}</h2>${btn(ic('x'),'go(1)','','End session')}</div>
 ${progress(100*(total-deck.length)/total)}
 <div class="row muted"><span>${topics[t].name} · ${x.due?'Review':'New'}</span><span>${total-deck.length+1} of ${total}</span></div>
 <div class="tile center stack"><div class="row"><span class="tag">${mode===2?'Translation':mode===1?'Listen':a.c!=null?'In context':'Indonesian'}</span><div class="actions compact">${activeStar(i)}${star(i)}${btn(ic('notebook-pen'),'edit('+i+')','','Card notes and edits')}</div></div>
 <h1 class="cue" lang="${mode===2?'en':'id'}">${cue}</h1>
 ${mode!==2||reveal?`<div class="actions">${mode===0&&a.c!=null?exampleSound(a.c):sound(i)}${mode===0&&a.c!=null?btn(esc(w)+' '+ic('volume-2'),'play('+i+')','link'):btn(ic('snail')+'Slow','play('+i+',0.72)','link')}</div>`:''}
 ${reveal?`<div class="answer stack"><h2>${mode===2?esc(w):esc(english(i))}</h2>${ipa(i)?'<small>/'+esc(ipa(i))+'/</small>':''}
 ${mode===0&&a.c!=null?`<p>${esc(examples[a.c][1])}</p><p lang="ru">${esc(a.ru||x.ru)}</p>${btn(ic("message-circle-plus")+"Save full sentence","exampleToChat("+a.c+")","link")}`:exampleHTML(a)}
 ${x.note?`<p class="note">${esc(x.note)}</p>`:''}</div>`:''}</div>
 ${reveal?`<div class="actions">${btn('Again · 10 min','rate(0)','soft')}${btn('Good · 1d','rate(1)','primary')}${btn('Easy · 2d','rate(2)','soft')}</div>`:btn('Show answer','card(true)','primary')}
 ${reveal&&t<12?`<details class="tile"><summary>Related conversation</summary><div class="stack space">${dialogue(t)}</div></details>`:''}</div>`
 icons();if(mode===1&&!reveal)play(i)
}
function list(){
 const a=filteredEntries()
 return `${rateBar()}<div class="row"><p>${a.length} of ${words.length} entries</p>${a.length?btn('Practice selection',"start(filteredEntries(),'Selected cards')",'link'):btn('Clear filters','browse(-1)','link')}</div>
 <div class="list">${a.slice(0,maxRows).map(({i,t,w})=>`<div class="row entry">${sound(i)}${btn('<strong lang="id">'+esc(w)+'</strong>'+(ipa(i)?' <span class="muted"> /'+esc(ipa(i))+'/</span>':'')+'<small>'+esc(english(i))+'</small>','edit('+i+')','grow')}<span class="muted">${topics[t].name}</span>${ratingPill(i)}${get(i).flag?ic('flag'):''}${activeStar(i)}${star(i)}${btn(ic('layers'),'focusCard('+i+')','','Practice this card')}</div>`).join('')}</div>
 ${a.length>maxRows?btn('Show more','maxRows+=50;results(true)','soft space'):''}
 ${a.length?'':`<p class="space">${filter==='Audio issues'&&!checked?'Run Content check to test the audio.':filter==='My words'?'Send a phrase to Word bot. Your personal deck will appear here.':'No matching cards.'}</p>${btn('Open Word bot','toggleBot(true)','soft space')}`}`
}
function audit(){
 const unique=new Set(words.map(a=>norm(a.w))).size
 modal('Content check',`<p>${unique} unique cards · ${topicCount} A1 topics</p><p>${coreSize} core entries · ${examples.length} example sentences · ${stock-coreSize} extension cards</p><p>${words.filter(a=>english(a.i)&&ipa(a.i)&&!a.mine).length} / ${stock} course translations and IPA guides</p><p>${db.mine.length} personal cards · ${words.filter(a=>get(a.i).audio).length} recordings · ${words.filter(a=>get(a.i).flag).length} flagged</p><p id="auditInfo">${checked?broken.size+' audio issues found.':'Test course clips including examples for missing or silent audio. Pronunciation accuracy needs a human listener.'}</p>${btn('Test all course clips','checkAudio(this)','primary')}${btn('View flagged entries',"showFilter('Flagged')",'soft')}`)
}
async function checkAudio(b){
 b.disabled=true;let done=0,j=0,bad=new Set(),el=$('#auditInfo')
 let urls=words.slice(0,stock).map(a=>[clipOf(a),[a.i]]).concat(examples.map((_,k)=>['audio/s'+k+'.mp3',core.filter(a=>a.c===k).map(a=>a.i)]))
 let missed=0
 await Promise.all(Array.from({length:5},async()=>{while(j<urls.length&&b.isConnected&&dlg.open){let [url,ids]=urls[j++];try{await decode(url)}catch{missed++;ids.forEach(i=>bad.add(i))}el.textContent=++done+' / '+urls.length+' checked'}}))
 if(done===urls.length){broken=bad;checked=true;el.textContent=done-missed+' / '+done+' playable clips. '+missed+' issues.';b.disabled=false;if(bad.size){b.textContent='Show affected cards';b.onclick=()=>showFilter('Audio issues')}if(page===2)results()}
}
function viewStory(k){stopAudio();dlg.close();page=5;storyIndex=k;window.scrollTo(0,0);draw()}
function phrases(){
 if(storyIndex>=0)return storyPage(storyIndex)
 return `<div class="row heading"><h1>My universe</h1>${btn(ic('star')+'Use more',"showFilter('Use more')",'soft')}</div>
 <section class="intro"><span class="eyebrow">INDONESIAN IN CONTEXT</span><h2 lang="id">Seni menjadi diri sendiri</h2><p>The art of being yourself. Listen to a line, uncover its meaning and try saying it your way.</p></section>
 <div class="grid space">${stories.map(({title,icon,sub,reg,ids},k)=>btn(`<div class="grow"><div class="row"><span class="featureIcon">${ic(icon)}</span><small>${reg}</small></div><h3 class="space">${title}</h3><p class="sub">${sub}</p><small>${ids.filter(i=>learned(i)).length} / ${ids.length} learned · Easy</small>${progress(100*ids.filter(i=>learned(i)).length/ids.length)}</div>`,'viewStory('+k+')','tile topic storyTile')).join('')}</div>
 <section class="tile stack space"><h2>Word families</h2><p>Try saying “my friend” and “help me”. The same ending plays two roles.</p>${familyTable()}<div class="actions wrap">${btn('Explore '+family.length+' expressions','browse(topicCount+1)','soft')}${btn('Practice endings','beginSpecial("endings")'.replaceAll('"',"'"),'primary')}</div></section>
 ${journal()}`
}
function familyTable(){
 return `<div class="families">${[['teman','friend'],['senyum','smile'],['membuat','make'],['memahami','understand'],['melihat','see'],['membantu','help'],['mendukung','support'],['mencintai','love']].map(([stem,en])=>`<div><b>${stem}</b><small>${en}</small></div>`+['ku','mu','nya'].map(end=>{let a=family.find(x=>x.w===stem+end);return btn(esc(stem)+'<mark>'+end+'</mark>','familyHint('+a.i+')','soft')}).join('')).join('')}</div>`
}
function familyHint(i){let a=word(i);modal(esc(a.w),`<div class="row"><b>${esc(english(i))}</b>${sound(i)}</div>${exampleHTML(a)}${btn('Practice this card','focusCard('+i+')','primary')}`)}
function storyPage(k){
 const s=stories[k]
 return `<div class="reader"><div class="row">${btn(ic('library')+'All stories','go(5)','link')}<small>${s.reg} · ${s.ids.length} phrases</small></div>
 <div class="heading stack"><h1>${s.title}</h1><p>${s.sub}</p><div class="actions wrap">${btn(ic('layers')+'Flashcards','start(stories['+k+'].ids.map(word),stories['+k+'].title)','primary')}${btn('Build sentences','storyQuiz('+k+')','soft')}${btn('Show translations','openLines(this)','link')}</div></div>
 <div class="stack">${s.ids.map(i=>`<article class="tile"><div class="row"><h3 lang="id" class="grow">${esc(word(i).w)}</h3>${sound(i)}${activeStar(i)}</div><details class="line"><summary>Translation & grammar</summary><p>${esc(english(i))}</p>${exampleHTML(word(i),true)}<div class="actions">${btn(ic('notebook-pen')+'Note','edit('+i+')','link')}${btn('Study','focusCard('+i+')','link')}</div></details></article>`).join('')}</div>${journal(s.title)}${btn(k+1<stories.length?'Next story':'All stories',k+1<stories.length?'viewStory('+(k+1)+')':'go(5)','primary space')}</div>`
}
function openLines(b){const on=b.textContent==='Show translations';document.querySelectorAll('details.line').forEach(x=>x.open=on);b.textContent=on?'Hide translations':'Show translations'}
function journal(title='My universe'){
 return `<section class="tile stack space"><div class="row"><h2>My diary</h2>${btn('My mémo','go(3)','link')}</div><p>Write one line about your day. Try <i>Hari ini aku…</i></p><textarea id="journal" placeholder="Hari ini aku…" aria-label="My diary entry">${esc(db.draft)}</textarea><div class="actions wrap">${btn('Save to mémo','journalSave()','soft')}${btn('Send to Word bot','journalChat()','link')}</div><small>The note stays in this browser.</small></section>`
}
document.addEventListener('input',e=>{if(e.target.id==='journal'){db.draft=e.target.value;save()}})
function journalSave(){const el=$('#journal');if(!el.value.trim())return el.focus();const prev=db.memo;db.memo=[prev,new Date().toLocaleDateString()+' · '+el.value.trim()].filter(Boolean).join('\n\n');db.draft='';if(save()){el.value='';notify('Saved to My mémo')}else{db.memo=prev;db.draft=el.value}}
function journalChat(){let v=clean($('#journal').value);if(v.length>240)return notify('Choose a shorter sentence, up to 240 characters.');toggleBot(true);$('#message').value=v}
function focusCard(i){if(!word(i))return notify('This card has been removed.');toggleBot(false);start([word(i)],'Card review')}
