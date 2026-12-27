const oneDay=86400000
const ratings=['again','good','easy'],ratingNames={again:'Again',good:'Good',easy:'Easy',seen:'Unrated',new:'New'}
const gaps=[600000,oneDay,2*oneDay],gapLabels=['10 min','1 day','2 days']
const dateKey=d=>d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()
const dateFrom=k=>new Date(Math.floor(k/10000),Math.floor(k/100)%100-1,k%100,12)
const dayNumber=d=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/oneDay)
const shortDate=ms=>new Date(ms).toLocaleDateString('en-GB',{day:'numeric',month:'short'})
const learned=i=>get(i).rating==='easy'
const statusOf=i=>get(i).rating||(get(i).due?'seen':'new')
const inTwoDays=i=>learned(i)&&dateKey(new Date(get(i).due))===day(2)
const rankOrder={again:0,good:1,seen:2,new:3,easy:4}
let ranking=0,ratingFilter='',displayDay=day(),monthShown=0
function ranked(a,sort=0){
 if(+sort===1)return a.sort((a,b)=>(get(a.i).due||Infinity)-(get(b.i).due||Infinity))
 if(+sort===2)return a.sort((a,b)=>a.w.localeCompare(b.w,'id'))
 if(+sort===3)return a
 return a.sort((a,b)=>rankOrder[statusOf(a.i)]-rankOrder[statusOf(b.i)]||(get(a.i).due||0)-(get(b.i).due||0))
}
const ratedWords=()=>words.filter(a=>learned(a.i))
function markVisit(){
 const k=day()
 if(db.visits[k])return false
 db.visits[k]=1
 save();return true
}
function initProgress(){
 db.visits??={}
 if(!db.progressVersion){
  const last={}
  for(const [k,ids] of Object.entries(db.history)){
   if(!ids.length||+k>day()||dateKey(dateFrom(+k))!==+k)continue
   db.visits[k]=1
   for(const i of ids)last[i]=Math.max(last[i]||0,+k)
  }
  for(const [i,x] of Object.entries(db.items)){
   if(x.rating||!x.due||!last[i])continue
   const matches=g=>dateKey(new Date(x.due-g*oneDay))===last[i]&&x.due-g*oneDay<=Date.now()
   const easy=({2:[2],3:[6],4:[14],5:[28,60,120]}[x.level]||[]).filter(matches)
   const good=({2:[3],3:[7],4:[14],5:[30,60]}[x.level]||[]).filter(matches)
   if(easy.length+good.length!==1)continue
   x.rating=easy.length?'easy':'good';x.ratedAt=x.due-(easy[0]||good[0])*oneDay
   x.due=x.ratedAt+(easy.length?2:1)*oneDay
  }
  db.progressVersion=1;db.visits[day()]=1;save()
 }else markVisit()
}
function streak(){let n=0;while(db.visits[day(-n)])n++;return n}
function visitStats(){
 const keys=Object.keys(db.visits).map(Number).filter(k=>k<=day()).sort((a,b)=>a-b)
 let last=-2,run=0,best=0
 for(const k of keys){const v=dayNumber(dateFrom(k));run=v===last+1?run+1:1;last=v;best=Math.max(best,run)}
 return {days:keys.length,best,now:streak()}
}
function setRating(i,r){
 const old=get(i),k=day(),history=db.history[k],at=Date.now(),x={...old}
 if(r===-1){for(const key of ['level','due','rating','ratedAt'])delete x[key]}
 else{x.rating=ratings[r];x.ratedAt=at;x.due=at+gaps[r];x.level=r;db.visits[k]=1;db.history[k]=[...new Set([...today(),i])]}
 db.items[i]=x
 if(save())return true
 db.items[i]=old
 if(history)db.history[k]=history;else delete db.history[k]
 return false
}
function rate(r){
 if(!shown||!deck.length||!setRating(deck[0].i,r))return
 deck.shift();stopAudio();nav();card(false)
}
function changeRating(i,r){
 if(!setRating(i,r))return
 dlg.close();results(true);nav();icons()
 notify(r<0?'Rating cleared':ratingNames[ratings[r]]+' · Review in '+gapLabels[r])
}
function pickRating(i){
 const x=get(i),a=word(i)
 modal(esc(a.w),`<div class="row"><p>${esc(english(i))}</p>${sound(i)}</div>
 <div class="rateNotes">${ratingNames[statusOf(i)]}${x.due?' · '+(x.due<=Date.now()?'Due now':'Next review on '+shortDate(x.due)+' at '+new Date(x.due).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})):''}</div>
 <h3>How well do you remember it?</h3>
 ${ratings.map((r,j)=>btn(ratingNames[r]+' · '+gapLabels[j],'changeRating('+i+','+j+')','rateChoice '+r)).join('')}
 <p>Only Easy counts as learned. Changing the rating sets a new review time.</p>
 ${x.due?btn('Clear rating & schedule','changeRating('+i+',-1)','link'):''}`)
}
function ratingPill(i){
 const s=statusOf(i),d=get(i).due
 const time=d?d<=Date.now()?'Due now':dateKey(new Date(d))===day()?'Today':dateKey(new Date(d))===day(1)?'Tomorrow':shortDate(d):''
 return btn(`<span>${ratingNames[s]}</span>${time?'<small>'+time+'</small>':''}`,'pickRating('+i+')','ratingPill '+s,'Rate '+esc(word(i).w)+' · '+ratingNames[s]+(time?' · '+time:''))
}
function rateBar(){
 const base=matchingEntries(),counts={}
 for(const a of base){const s=statusOf(a.i);counts[s]=(counts[s]||0)+1}
 return `<div class="rankBar"><div class="rateTabs">${['','again','good','seen','new','easy'].filter(k=>k!=='seen'||counts.seen||ratingFilter===k).map(k=>btn((ratingNames[k]||'All')+' <b>'+(k?counts[k]||0:base.length)+'</b>',"ratingFilter='"+k+"';results()",'rateTab '+k+(k===ratingFilter?' selected':''))).join('')}</div>
 <select aria-label="Sort lexicon" onchange="ranking=+this.value;results()">${['Hardest first','Review date','A to Z','Course order'].map((l,i)=>`<option value="${i}" ${ranking===i?'selected':''}>${l}</option>`).join('')}</select></div>`
}
function filteredEntries(){return ranked(matchingEntries().filter(a=>!ratingFilter||statusOf(a.i)===ratingFilter),ranking)}
function showEasy(when=''){topic=-1;filter=when;ratingFilter='easy';query='';ranking=1;maxRows=50;go(2)}
function topicProgress(t){
 const a=group(t),n=a.filter(a=>learned(a.i)).length
 return `<small>${n} / ${a.length} learned · Easy</small>${progress(100*n/a.length)}`
}
function topicSummary(a){
 const done=a.filter(x=>learned(x.i))
 return `<div class="topicInfo"><strong>${done.length} / ${a.length} learned</strong>${progress(100*done.length/a.length)}<p>Easy · ${done.filter(x=>get(x.i).due<=Date.now()).length} due now · ${done.filter(x=>inTwoDays(x.i)).length} due in 2 days</p></div>`
}
const stages=[
 ['First steps',1,1,3,1],['Getting started',3,2,10,5],['First exchanges',7,3,25,15],
 ['Everyday words',14,4,50,30],['On the move',21,5,100,60],['Around town',30,6,180,120],
 ['New connections',45,7,300,200],['Island explorer',60,7,450,300],['Storyteller',90,7,650,450],
 ['Everyday explorer',120,7,Math.min(850,coreSize),Math.min(650,coreSize)],['Course finisher',160,7,coreSize,coreSize]
]
function studyPath(){
 const v=visitStats(),easy=ratedWords(),correct=core.filter(a=>db.scores['w'+a.i]>0).length
 const current=[v.days,v.best,easy.length,correct]
 let i=stages.findIndex(row=>current.some((n,k)=>n<row[k+1]))
 const finished=i===-1;if(finished)i=stages.length-1
 const [title,...goals]=stages[i],percent=Math.floor(current.reduce((s,n,j)=>s+Math.min(1,n/goals[j]),0)*25)
 return {v,easy,correct,current,goals,title,percent,finished,step:i+1}
}
function summaryStrip(){
 const {v,easy,step,title,percent,finished}=studyPath(),dueEasy=easy.filter(a=>get(a.i).due<=Date.now()).length,soon=easy.filter(a=>inTwoDays(a.i)).length
 return `<section class="tile overview">
 ${btn(`<span class="statIcon">${ic('book-check')}</span><span><small>Words learned</small><strong>${easy.length} <em>Easy</em></strong></span>`,'showEasy()','stat')}
 <div class="dueStats">${btn('Due now <b>'+dueEasy+'</b>',"showEasy('Due')")}${btn('In 2 days <b>'+soon+'</b>',"showEasy('In 2 days')")}</div>
 ${btn(`<span class="statIcon fire">${ic('flame')}</span><span><small>Visit streak</small><strong>${v.now} ${v.now===1?'day':'days'}</strong></span>`,'tracker()','stat')}
 ${btn(`<span class="grow"><small>${finished?'Completed':'Kata level '+step} · ${title}</small>${progress(percent)}</span><b>${percent}%</b>`,'tracker()','stat pathBtn')}
 </section>`
}
function monthView(offset){
 const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+offset)
 const len=new Date(d.getFullYear(),d.getMonth()+1,0).getDate(),skip=(d.getDay()+6)%7
 let html=`<div class="row monthRow">${btn(ic('chevron-left'),'tracker('+(offset-1)+')','','Previous month')}<strong>${d.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</strong>${offset<0?btn(ic('chevron-right'),'tracker('+(offset+1)+')','','Next month'):'<span style="width:44px"></span>'}</div><div class="monthGrid">${[...'MTWTFSS'].map(x=>'<small>'+x+'</small>').join('')}${'<i></i>'.repeat(skip)}`
 for(let j=1;j<=len;j++){d.setDate(j);const k=dateKey(d),done=db.visits[k],study=db.history[k]?.length||db.studyDays?.[k]
  html+=`<span class="${study?'studied':done?'visited':''} ${k===day()?'now':''} ${k>day()?'future':''}" title="${shortDate(d)} · ${study?'Practiced':done?'Visited':'No check-in'}">${j}</span>`}
 return html+'</div><div class="monthKey"><b>Visited</b><b>Practiced</b></div>'
}
function tracker(offset=0){
 monthShown=offset
 const {v,current,goals,step,title,percent,finished}=studyPath()
 const labels=['Days visited','Best streak','Words & phrases on Easy','A1 entries answered correctly']
 modal('My Indonesian journey',`<div class="visitTotals">${[v.now,v.best,v.days].map((n,j)=>'<div><b>'+n+'</b><small>'+['Day streak','Best streak','Days visited'][j]+'</small></div>').join('')}</div>
 <small class="visitNote">${ic('circle-check')} Checked in today · Once per day on this device</small>
 <section class="nextStep"><div class="row"><h3>Kata ${step} · ${title}</h3><b>${percent}%</b></div>${progress(percent)}
 ${labels.map((label,j)=>`<div class="row ${current[j]>=goals[j]?'met':''}"><span>${label}</span><b>${current[j]} / ${goals[j]}</b></div>`).join('')}
 <p>${finished?'All milestones complete!':current[2]<goals[2]?'Rate cards Easy when you remember them.':current[3]<goals[3]?'Try an A1 exercise to check your recall.':'Come back tomorrow to keep your streak going.'}</p>
 <div class="two compact">${btn('Flashcards','daily()','primary')}${btn('A1 exercises','go(4)','soft')}</div></section>
 <div>${monthView(offset)}</div>
 <small>Each visit day and your best streak count towards Kata levels, alongside Easy cards and correct answers on distinct A1 entries. A missed day restarts your current streak. Levels track course activity, not CEFR proficiency.</small>`)
}
function refreshDates(){
 if(document.visibilityState==='hidden')return
 const changed=displayDay!==day();displayDay=day();markVisit()
 if(changed){
  memeOffset=0;quoteOffset=0;factOffset=0
  if(page===0)draw();else {nav();icons();if(page===2&&!dlg.open)results(true)}
  if(dlg.open&&dlg.querySelector('.monthGrid'))tracker(monthShown)
 }else if(page===0&&main.querySelector('.overview')){main.querySelector('.overview').outerHTML=summaryStrip();icons()}
}
initProgress()
document.addEventListener('visibilitychange',refreshDates)
window.addEventListener('pageshow',refreshDates)
setInterval(refreshDates,60000)
