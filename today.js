let memeOffset=0,quoteOffset=0,factOffset=0
const mod=(n,k)=>(n%k+k)%k
const dailyIndex=(offset,len,kind,d=new Date())=>mod(dayNumber(d)+offset+kind,len)
function todayFact(offset=0,d=new Date()){
 const special=fixedDays[String(dateKey(d)).slice(-4)]
 if(!offset&&special)return {entry:special,holiday:true}
 return {entry:cultureFacts[dailyIndex(offset,cultureFacts.length,12,d)],holiday:false}
}
function todayMeme(offset=0,d=new Date()){return dailyMemes[dailyIndex(offset,dailyMemes.length,3,d)]}
function todayQuote(offset=0,d=new Date()){return quotes[dailyIndex(offset,quotes.length,21,d)]}
function saveDaily(kind){
 const data=kind==='fact'?todayFact(factOffset).entry:kind==='meme'?todayMeme(memeOffset):todayQuote(quoteOffset)
 const [term,translation]=kind==='fact'?data.slice(3,5):kind==='meme'?data.slice(2,4):data
 try{storeCard(term,translation);notify('Saved to My words')}catch{notify('Unable to save. Check browser storage.')}
}
function dailyButtons(kind){
 return `<div class="row dailyActions">${btn(ic('bookmark')+'Save phrase',"saveDaily('"+kind+"')",'link')}${btn(ic('refresh-cw'),"nextDaily('"+kind+"')",'soft','Another '+kind)}</div>`
}
function dailyFact(){
 const {entry:[source,title,body,phrase,tr],holiday}=todayFact(factOffset)
 return `<div class="stack dailyBody"><div class="miniLabel">${ic(holiday?'calendar-days':'globe')} ${holiday?'Today’s celebration':'Did you know?'}</div><h3>${esc(title)}</h3><p>${esc(body)}</p><a class="source" href="${esc(sourceLinks[source])}" target="_blank" rel="noopener noreferrer">${source.startsWith('e')?'Read the source':'UNESCO · Read more'} ↗</a><div class="dailyPhrase"><b lang="id">${esc(phrase)}</b><p>${esc(tr)}</p></div></div>${dailyButtons('fact')}`
}
function meme(){
 const [art,setup,phrase,en]=todayMeme(memeOffset)
 return `<div class="catScene"><div class="catArt" role="img" aria-label="Illustrated orange cat reacting to daily life in Indonesia" style="--mx:${(art%4)*100/3}%;--my:${Math.floor(art/4)*100/3}%"></div></div><div class="memeCopy"><small>${esc(setup)}</small><b lang="id">${esc(phrase)}</b><p>${esc(en)}</p></div>`
}
function dailyMeme(){return meme()+dailyButtons('meme')}
function dailyQuote(){
 const [quote,en,source]=todayQuote(quoteOffset)
 return `<div class="quoteFeature"><span class="quoteIcon">${ic('quote')}</span><blockquote lang="id">${esc(quote)}</blockquote><p>${esc(en)}</p><small>${esc(source||'Kata · Original reflection')}</small></div>${dailyButtons('quote')}`
}
function nextDaily(kind){
 if(kind==='fact')factOffset++
 if(kind==='meme')memeOffset++
 if(kind==='quote')quoteOffset++
 const target=$('#daily-'+kind)||dlg.querySelector('#dailyDialog')
 if(target){target.innerHTML=({fact:dailyFact,meme:dailyMeme,quote:dailyQuote}[kind])();icons()}
}
function memeDialog(){modal('Meme break',`<div id="dailyDialog" class="stack">${dailyMeme()}</div>`)}
function todaySection(){
 return `<div class="row section dailyHeading"><h2><span class="flag" aria-label="Indonesia"></span> Today in Indonesia</h2><small>New at the start of each day</small></div>
 <div class="cultureGrid"><article id="daily-fact" class="tile dailyTile">${dailyFact()}</article><article id="daily-meme" class="tile dailyTile">${dailyMeme()}</article><article id="daily-quote" class="tile dailyTile">${dailyQuote()}</article></div>`
}
