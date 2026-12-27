const botRoot=document.createElement('aside')
botRoot.id='wordBot'
botRoot.innerHTML=`<button id="openBot" aria-controls="chatPanel" aria-expanded="false">${ic('message-circle-plus')}Word bot</button>
<section id="chatPanel" aria-label="Word bot" hidden>
<div class="chatHead">${ic('messages-square')}<strong>Word bot</strong><small>ID · EN / RU</small><button aria-label="Minimise" id="hideBot">${ic('minus')}</button></div>
<div class="chatTools"><button id="myBotCards">My words</button><button id="openHelp">How to add</button></div>
<div id="chatLog" role="log" aria-live="polite"><div>Send an Indonesian word or phrase. I’ll find the meaning and save it to My words. You can also send your own translation with <b>=</b>.</div><div class="suggestions"><button>temanku</button><button>aku suka kopi</button></div></div>
<div class="composer"><select id="langPair" aria-label="Translation language"><option value="en">Indonesian to English</option><option value="ru">Indonesian to Russian</option></select>
<form id="sendWord"><input id="message" aria-label="Indonesian word or phrase" placeholder="Indonesian word or phrase…" required maxlength="240" autocomplete="off" autocapitalize="off"><button type="submit" class="primary" aria-label="Send">${ic('send')}</button></form>
<label class="onlineChoice"><input type="checkbox" id="allowOnline"> Auto-translate unknown phrases via MyMemory for this session</label></div></section>`
document.body.append(botRoot)
const logPanel=$('#chatLog'),form=$('#sendWord'),input=$('#message'),langSelect=$('#langPair'),send=form.querySelector('button')
const byTerm=s=>words.find(a=>norm(a.w)===norm(s))
function toggleBot(value){
 $('#chatPanel').hidden=!value;$('#openBot').hidden=value;$('#openBot').setAttribute('aria-expanded',String(value))
 if(value)input.focus({preventScroll:true})
}
$('#openBot').onclick=()=>toggleBot(true)
$('#hideBot').onclick=()=>toggleBot(false)
botRoot.onkeydown=e=>{if(e.key==='Escape'){toggleBot(false);$('#openBot').focus()}}
$('#myBotCards').onclick=()=>{toggleBot(false);showFilter('My words')}
$('#openHelp').onclick=()=>bubble('Try “selamat pagi” or “Aku suka kopi = I like coffee”. For your own translation, use =, | or a spaced dash. A known card is linked to My words without creating a duplicate. The chat is temporary. Cards stay in this browser.')
botRoot.querySelectorAll('.suggestions button').forEach(b=>b.onclick=()=>{input.value=b.textContent;form.requestSubmit()})
function bottom(){logPanel.scrollTop=logPanel.scrollHeight}
function bubble(s,mine=false){
 const el=document.createElement('div');el.textContent=s;if(mine)el.className='mine';logPanel.append(el);bottom();return el
}
function action(el,label,cb){let b=document.createElement('button');b.textContent=label;b.onclick=cb;el.append(b);bottom();return b}
function botRefresh(){
 if(page===2&&$('#res'))results(true)
 if(page===0)draw()
 if(page===1&&!deck.length)draw()
 if(page===1&&deck.length&&shown&&!$('#chatPanel').contains(document.activeElement))card(true)
}
function localWrite(thing){
 const next={...db,...thing};localStorage.kata1=JSON.stringify(next);Object.assign(db,thing)
}
const extraDict=new Map(`aku suka kopi|I like coffee|я люблю кофе
aku suka musik|I like music|я люблю музыку
aku suka kamu|I like you|ты мне нравишься
saya suka kopi|I like coffee|я люблю кофе
saya suka musik|I like music|я люблю музыку
selamat pagi|good morning|доброе утро
terima kasih|thank you|спасибо
kopi|coffee|кофе
aku|I|я
teman|friend|друг, подруга
rumah|home, house|дом
rumahku|my home|мой дом
lagu|song|песня
semangat|enthusiasm, keep going|энтузиазм, не сдавайся
merindukan|to miss someone|скучать по кому-то
merindukanmu|to miss you|скучать по тебе
aku merindukanmu|I miss you|я скучаю по тебе
aku rindu kamu|I miss you|я скучаю по тебе
aku kangen kamu|I miss you (casual)|я скучаю по тебе
kangen|to miss someone (casual)|скучать по кому-то
rinduku|my longing|моя тоска
sahabatku|my close friend|мой близкий друг
selamat beristirahat|have a good rest|приятного отдыха
aku bahagia|I’m happy|я счастлива
selamat makan|enjoy your meal|приятного аппетита
aku senang|I’m happy|я рада
aku suka membaca|I like reading|я люблю читать
aku ingin pergi ke indonesia|I want to go to Indonesia|я хочу поехать в Индонезию
jalan-jalan|to take a walk, travel|гулять, путешествовать
senja|dusk|сумерки
pelukan|hug|объятие
kebahagiaan|happiness|счастье
kenangan|memory|воспоминание
impian|dream, aspiration|мечта
pelan-pelan saja|take it slowly|не спеши
menjadi diri sendiri|to be yourself|быть собой
seni menjadi diri sendiri|the art of being yourself|искусство быть собой
terima kasih banyak|thank you very much|большое спасибо
sampai jumpa lagi|see you again|до новой встречи
aku ingin belajar bahasa indonesia|I want to learn Indonesian|я хочу учить индонезийский
aku sedang belajar bahasa indonesia|I’m learning Indonesian|я учу индонезийский
aku lelah|I’m tired|я устала
buat|make, for|делать, для
menyukai|to like|любить, испытывать симпатию
sayang|affection, darling|нежность, дорогой человек
tanganku|my hand|моя рука
namaku|my name|моё имя
mataku|my eyes|мои глаза
matamu|your eyes|твои глаза
aku percaya padamu|I believe in you|я верю в тебя
aku tidak tahu|I don’t know|я не знаю
aku ingin tidur|I want to sleep|я хочу спать
saya lapar|I’m hungry|я голодна
aku lapar|I’m hungry|я голодна
makan bersama|eat together|есть вместе
saya dari rusia|I’m from Russia|я из России
saya tinggal di irkutsk|I live in Irkutsk|я живу в Иркутске`.split('\n').map(l=>{let [w,en,ru]=l.split('|');return [w,{en,ru}]}))
function localLookup(term,lang){
 const key=norm(term),known=byTerm(term),idx=examples.findIndex(x=>norm(x[0])===key)
 if(lang==='ru')return known?.ru||extraDict.get(key)?.ru
 return known?.en||examples[idx]?.[1]||extraDict.get(key)?.en
}
function goodResult(t,lang,orig){
 return typeof t==='string'&&t.length<650&&norm(t)!==norm(orig)&&!/[<>]/.test(t)&&!/(mymemory|quota|limit exceeded|invalid language|no translation)/i.test(t)&&(lang==='en'?/[a-z]/i:/[а-яё]/i).test(t)
}
async function deviceTranslate(term,lang){
 const x={sourceLanguage:'id',targetLanguage:lang}
 if(!window.Translator||await Translator.availability(x)!=='available')return
 const t=await Translator.create(x)
 try{let s=await t.translate(term);return goodResult(s,lang,term)?s.trim():undefined}finally{t.destroy?.()}
}
async function onlineTranslate(term,lang){
 const control=new AbortController(),timeout=setTimeout(()=>control.abort(),10000)
 try{
 const res=await fetch('https://api.mymemory.translated.net/get?langpair=id%7C'+lang+'&q='+encodeURIComponent(term),{signal:control.signal,referrerPolicy:'no-referrer',credentials:'omit'})
 if(!res.ok)throw Error()
 const data=await res.json(),s=data.responseData?.translatedText
 if(+data.responseStatus!==200||data.quotaFinished===true||!goodResult(s,lang,term))throw Error()
 return s.trim()
 }finally{clearTimeout(timeout)}
}
function linkCard(a){
 if(a.mine||get(a.i).linked)return
 localWrite({items:{...db.items,[a.i]:{...get(a.i),linked:true}}})
}
function storeCard(term,translation){
 let prev=byTerm(term)
 if(prev){linkCard(prev);return prev}
 const i=Math.max(99999,Number.isSafeInteger(db.lastId)?db.lastId:0,...db.mine.map(x=>x.i))+1
 const entry={i,w:term,en:translation,clip:examples.findIndex(x=>norm(x[0])===norm(term))+1}
 localWrite({mine:[...db.mine,entry],lastId:i})
 const a=customEntry(entry);words.push(a);byId.set(a.i,a)
 return a
}
function storageFail(b){b.textContent='Saving failed. Check browser storage or export a backup in Settings.'}
function showSaved(b,a,label,additional=''){
 const i=a.i
 b.textContent=label+' · '+a.w+' — '+english(i)+(additional&&norm(additional)!==norm(english(i))?'\n'+additional:'')
 action(b,'Open card',()=>{if(!word(i)){b.textContent='This card has been removed.';return}focusCard(i)})
 action(b,'Edit translation',()=>manual(b,a.w,i))
 if(!a.mine&&get(i).linked)action(b,'Unlink',()=>{try{localWrite({items:{...db.items,[i]:{...get(i),linked:false}}});b.textContent='Removed from My words. Your course card is unchanged.';botRefresh()}catch{storageFail(b)}})
 botRefresh()
}
function manual(b,t,i,fill){
 b.textContent=t;const f=document.createElement('form')
 f.innerHTML='<input aria-label="Translation" maxlength="650" placeholder="Your translation" required><button>Save</button>';b.append(f);const field=f.querySelector('input');field.value=fill||((i&&word(i))?english(i):'');bottom();field.focus()
 f.onsubmit=e=>{
  e.preventDefault();const tr=clean(field.value);if(!tr)return
  try{
   if(i&&!word(i)){b.textContent='This card has been removed.';return}
   const a=byTerm(t)||storeCard(t,tr)
   localWrite({items:{...db.items,[a.i]:{...get(a.i),en:tr,linked:!a.mine}}})
   showSaved(b,a,'Saved to My words')
  }catch{storageFail(b)}
 }
}
function offerLookup(b,t,lang,failed){
 b.textContent=failed?'Online translation unavailable. Enter the translation to save this card.':'No local translation. Send just this phrase to MyMemory for a translation, or type your own.'
 action(b,failed?'Try again':'Translate online',async()=>{
  b.textContent='Translating…'
  let value
  try{value=await onlineTranslate(t,lang)}catch{return offerLookup(b,t,lang,true)}
  try{
   const a=storeCard(t,value)
   if(lang==='ru'&&!a.mine){localWrite({items:{...db.items,[a.i]:{...get(a.i),ru:value}}})}
   showSaved(b,a,'Saved · machine translation',value)
  }catch{storageFail(b)}
 })
 action(b,'Enter translation',()=>manual(b,t,byTerm(t)?.i))
}
form.onsubmit=async e=>{
 e.preventDefault();if(send.disabled)return
 let raw=clean(input.value),lang=langSelect.value
 let parts=raw.split(/\s*(?:=|\|)\s*|\s+[—–-]\s+/),t=clean(parts.shift()),provided=clean(parts.join(' — '))
 if(!/[a-z]/i.test(t)||/[а-яё<>]/i.test(t)||new TextEncoder().encode(t).length>500){bubble('Enter a word or short phrase in Indonesian. You can put a translation after =.');return}
 input.value='';bubble(raw,true);let b=bubble('Looking up…');send.disabled=true
 try{
  let a=byTerm(t)
  if(a){
   const linked=a.mine||get(a.i).linked
   linkCard(a)
   const extra=lang==='ru'?get(a.i).ru||localLookup(t,'ru'):''
   if(extra&&!a.ru&&!get(a.i).ru)localWrite({items:{...db.items,[a.i]:{...get(a.i),ru:extra}}})
   showSaved(b,a,linked?'Already in My words':'In the course · linked to My words',extra)
   if(provided&&norm(english(a.i))!==norm(provided))action(b,'Use supplied translation',()=>manual(b,t,a.i,provided))
   if(lang==='ru'&&!extra&&!/[а-яё]/i.test(english(a.i)))action(b,'Get Russian translation',()=>offerLookup(b,t,lang,false))
   return
  }
  let value=provided||localLookup(t,lang),source='Saved to My words'
  if(!value)try{value=await deviceTranslate(t,lang);if(value)source='Saved · device translation'}catch{}
  if(!value&&$('#allowOnline').checked){
   try{value=await onlineTranslate(t,lang);source='Saved · machine translation'}catch{return offerLookup(b,t,lang,true)}
  }
  if(!value)return offerLookup(b,t,lang,false)
  showSaved(b,storeCard(t,value),source)
 }catch{storageFail(b)}finally{send.disabled=false;bottom()}
}
function deleteMine(i){
 if(!word(i)?.mine||!confirm('Delete this personal card and its notes?'))return
 let items={...db.items};delete items[i]
 try{localWrite({items,mine:db.mine.filter(x=>x.i!==i)})}catch{return alert('Unable to update browser storage.')}
 words.splice(words.findIndex(x=>x.i===i),1);byId.delete(i);deck=deck.filter(a=>a.i!==i)
 dlg.close();if(page===1&&deck.length)card(false);else draw()
}
draw()
