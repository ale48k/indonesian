const shuffle=a=>{a=[...a];for(let j=a.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a}
const challenges={
 basics:[
 ['Which greeting suits 8 a.m.?','Selamat pagi','Selamat malam','Selamat sore','Pagi is morning. Use sore in the late afternoon.'],
 ['Terima kasih banyak!','Sama-sama!','Selamat tidur!','Siapa?','Sama-sama is a friendly reply to thanks.'],
 ['Nama saya Sari. Siapa nama kamu?','Nama saya Rina.','Umur saya dua puluh.','Saya dari Bali.','Siapa nama…? asks for a name.'],
 ['Anda berasal dari mana?','Saya dari Rusia.','Saya guru.','Saya baik-baik saja.','Dari means from.'],
 ['Is she a teacher? No, she’s a doctor. Dia ___ guru.','bukan','tidak','belum','Use bukan to negate a noun.'],
 ['I don’t drink coffee. Saya ___ minum kopi.','tidak','bukan','jangan','Use tidak before a verb for a simple negative.'],
 ['Kamu sudah makan? • You haven’t eaten yet.','Belum.','Bukan.','Selamat pagi!','Belum means not yet.'],
 ['We’re going to Bali. You’re coming with us. ___ pergi ke Bali.','Kita','Kami','Mereka','Kita includes the listener. Kami excludes them.'],
 ['You’re staying here. We’ll call you. ___ akan menelepon kamu.','Kami','Kita','Kalian','Kami leaves the listener outside the group.'],
 ['This is my book, here in my hand. ___ buku saya.','Ini','Itu','Dia','Ini points to something close at hand.'],
 ['Which asks the price?','Berapa harganya?','Apa warnanya?','Di mana tokonya?','Berapa asks about numbers and prices.'],
 ['It is 2.30 p.m.','Jam setengah tiga sore.','Jam setengah dua sore.','Jam tiga pagi.','Setengah tiga means halfway to three.'],
 ['Kamu mau minum apa?','Teh hangat, ya.','Jam tiga.','Di Bandung.','Minum means to drink.'],
 ['Turn left, then go straight.','Belok kiri, lalu lurus.','Belok kanan, lalu lurus.','Jalan lurus, lalu belok kanan.','Kiri is left and kanan is right.'],
 ['She is at home. Dia ___ rumah.','di','ke','dari','Di marks location. Ke marks direction and dari marks origin.'],
 ['She is going to school. Dia pergi ___ sekolah.','ke','di','dengan','Use ke for movement towards a destination.'],
 ['A polite request to a stranger','Permisi, boleh saya duduk di sini?','Aku duduk di sini.','Kamu siapa?','Permisi gets attention politely. Boleh asks permission.'],
 ['You want your drink without sugar.','Tanpa gula, ya.','Tambah gula, ya.','Manis sekali!','Tanpa means without.'],
 ['Kamu sedang apa?','Aku sedang belajar.','Saya dari Indonesia.','Besok pagi.','Sedang indicates an action in progress.'],
 ['Dia membeli dua buku. Harga satu buku lima ribu rupiah. How much in total?','Sepuluh ribu rupiah','Lima ribu rupiah','Dua ribu rupiah','Dua times lima is sepuluh. Ribu means thousand.']
 ],
 endings:[
 ['My friend • ___ selalu mendukungku.','Temanku','Temanmu','Temannya','teman + ku = my friend. The ending follows a noun.'],
 ['My friend supports me • Temanku selalu ___.','mendukungku','mendukungmu','mendukungnya','mendukung + ku = supports me. The ending follows a verb.'],
 ['Her smile makes me smile • ___ membuatku tersenyum.','Senyumnya','Senyummu','Senyumku','-nya here refers to a third person. It does not specify gender.'],
 ['Your smile makes me happy • Senyummu ___ bahagia.','membuatku','membuatnya','membuatmu','membuat + ku = makes me.'],
 ['I understand you • Aku ___.','memahamimu','memahamiku','memahaminya','memahami + mu = understand you.'],
 ['I saw her • Aku ___ di kafe.','melihatnya','melihatku','melihatmu','melihat + nya can mean saw her or saw him.'],
 ['I’m happy with you • Aku senang ___.','bersamamu','tanpamu','bersamanya','bersama + mu = together with you.'],
 ['This is for you • Ini ___.','untukmu','untukku','untuknya','untuk + mu = for you.'],
 ['I follow my heart • Aku mengikuti kata ___.','hatiku','hatimu','hatinya','hati + ku = my heart.'],
 ['Who is helping whom? • Dia membantuku.','She helps me.','I help her.','She helps you.','Dia is the subject, and -ku is the object.'],
 ['My feelings • Aku ingin memahami ___.','perasaanku','perasaanmu','perasaannya','perasaan + ku = my feelings.'],
 ['What does -nya refer to? • Hidup ini tidak memiliki peta, dan justru itulah yang membuatnya indah.','Life','My friend','My song','The whole idea of life without a map is what makes life beautiful.']
 ],
 reading:[
 ['Namaku Dita. Aku dari Bali. Sekarang aku tinggal di Bandung.\nWhere does Dita live now?','Bandung','Bali','Jakarta','Sekarang means now. Tinggal di tells you where she lives.'],
 ['Aku punya satu kakak dan dua adik.\nHow many siblings do I have?','Tiga','Dua','Empat','Kakak is an older sibling and adik is a younger one.'],
 ['Hari ini hari Jumat. Besok aku ke museum.\nWhat day is the visit?','Sabtu','Jumat','Minggu','Besok is tomorrow. Saturday follows Friday.'],
 ['Kafe buka pukul delapan pagi dan tutup pukul enam sore.\nWhen does the café close?','18.00','08.00','16.00','Tutup means close. Enam sore is six in the evening.'],
 ['Saya naik bus ke kantor. Kalau hujan, saya naik taksi. Hari ini hujan.\nHow do I get to work today?','Naik taksi','Naik bus','Jalan kaki','Kalau hujan = if it rains.'],
 ['Kunci ada di atas meja, di sebelah buku merah.\nWhere is the key?','Di atas meja','Di dalam tas','Di bawah meja','Di atas means on top of.'],
 ['Rina suka kopi, tetapi hari ini dia pesan teh tanpa gula.\nWhat did she order?','Unsweetened tea','Sweet tea','Coffee','Tetapi introduces a contrast. Tanpa means without.'],
 ['Ayah bekerja di sekolah. Ibu saya dokter di rumah sakit.\nWhere does Mum work?','Di rumah sakit','Di sekolah','Di bank','Ibu = mother. Rumah sakit = hospital.'],
 ['Saya mau dua porsi nasi goreng dan satu gelas air.\nHow many drinks?','Satu','Dua','Tiga','Satu gelas air is one glass of water.'],
 ['Besok kita bertemu di depan stasiun jam sepuluh. Jangan terlambat!\nWhere is the meeting point?','In front of the station','Behind the station','Inside the station','Di depan means in front of.'],
 ['Temanku mengajakku makan siang, tapi aku sedang makan dengan ayahku.\nWho am I eating with?','Ayahku','Temanku','Ibuku','Sedang shows what’s happening right now.'],
 ['Aku mendengarkan musik sambil berjalan di taman.\nWhat am I doing while walking?','Listening to music','Reading a book','Making coffee','Sambil links simultaneous actions.']
 ]
}
const formats={gap:['text-cursor-input','Fill the gap','Use the meaning to complete the line.'],order:['blocks','Build a sentence','Arrange the Indonesian words.'],ear:['headphones','Listening','Listen and choose what you heard.'],type:['keyboard','Write the word','Recall the missing word from context.'],basics:['messages-square','Everyday replies','Greetings, time, grammar and requests.'],reading:['book-open','Short reads','Understand a note or an invitation.'],endings:['git-branch','-ku, -mu, -nya','My friend, your smile and more.']}
const taskScore=t=>group(t).filter(a=>db.scores['w'+a.i]>0).length
const allMistakes=()=>Object.keys(db.errors).map(taskByKey).filter(Boolean)
function taskByKey(key){
 const [kind,num]=key.split('-'),n=+num
 if(challenges[kind]?.[n])return {kind,n,key}
 if(!formats[kind]||!word(n))return
 if(n>coreSize&&!(kind==='order'&&word(n).p!=null))return
 return {kind,i:n,key}
}
function taskButtons(t){
 return `<b>A1 exercises</b><div class="two compact">${['gap','order','ear','type'].map(kind=>btn(ic(formats[kind][0])+formats[kind][1],"beginTopic("+t+",'"+kind+"')",'soft')).join('')}</div><small>Up to 8 per round. Unpracticed items come first.</small>`
}
function course(){
 const misses=allMistakes().length,n=core.filter(a=>db.scores['w'+a.i]>0).length
 return `<div class="row heading"><h1>A1 course</h1>${btn(ic('book-open')+'A1 lexicon',"showFilter('A1 course')",'soft')}</div>
 <div class="intro row wrap"><div class="grow stack"><h2>Everyday Indonesian</h2><p>${core.filter(a=>!a.w.includes(' ')).length.toLocaleString('en-US')} words · ${core.filter(a=>a.w.includes(' ')).length} expressions · ${topicCount} topics</p>${progress(100*n/coreSize)}<small>${n} / ${coreSize} entries answered correctly</small></div>
 <div class="stack">${btn(ic('play')+'Mixed practice','mixedQuiz()','primary')}${misses?btn('Retry mistakes · '+misses,'runQuiz(shuffle(allMistakes()).slice(0,8),"Retry mistakes")'.replaceAll('"',"'"),'white'):''}</div></div>
 <div class="grid space">${Object.entries(formats).map(([k,[icon,title,s]])=>btn(`<div class="grow"><div class="row">${ic(icon)}<small>${challenges[k]?challenges[k].filter((_,j)=>db.scores[k+'-'+j]).length+' / '+challenges[k].length:'8 per round'}</small></div><h3>${title}</h3><p class="sub">${s}</p></div>`,challenges[k]?"beginSpecial('"+k+"')":"beginTopic(-1,'"+k+"')",'tile topic taskTile')).join('')}
 ${btn(`<div class="grow"><div class="row">${ic('mic')}<small>Self-check</small></div><h3>Speak & write</h3><p class="sub">Answer a prompt in your own words.</p></div>`,'freeTask(0)','tile topic taskTile')}</div>
 <div class="row section"><h2>Practice by topic</h2>${btn('About the course','courseInfo()','link')}</div>
 <div class="grid">${topics.slice(0,topicCount).map(({name,icon},t)=>btn(`<span class="featureIcon">${ic(icon)}</span><div class="grow"><strong>${name}</strong>${topicProgress(t)}<small class="correctCount">${taskScore(t)} correct in exercises</small></div>`,'openTopic('+t+')','tile topic')).join('')}</div>`
}
function courseInfo(){modal('About the course',`<p>This original beginner collection covers introductions, people, daily routines, work, places, directions, transport, shopping and other everyday topics. It includes a few stretch words. A1 here describes the course scope, not an official word list or a certificate.</p><p>Each A1 entry counts once after a correct vocabulary exercise. Grammar, reading and story practice are tracked separately. Rate cards to schedule reviews.</p><p>For more listening and reading, visit the Indonesian language agency’s <a target="_blank" rel="noopener noreferrer" href="https://bipa.kemendikdasmen.go.id/belajar_info.php?id=ODQ2">Sahabatku Indonesia BIPA 1</a>.</p>`)}
const prompts=[
 ['Introduce yourself','Say your name, home country and current city.','Nama saya Sasha. Saya dari Rusia. Sekarang saya tinggal di Irkutsk.','nama · dari · tinggal di'],
 ['A friend','Introduce a friend and mention a hobby you share.','Ini teman saya, Rina. Kami suka mendengarkan musik.','ini · teman · kami suka'],
 ['Coffee order','Ask for a coffee and specify milk or sugar.','Saya mau secangkir kopi tanpa gula, ya.','saya mau · kopi · tanpa'],
 ['My routine','Say what you do in the morning and when.','Saya bangun jam tujuh pagi. Lalu saya sarapan.','bangun · jam · lalu'],
 ['Where is it?','Describe where your favourite café is.','Kafe favorit saya ada di depan kantor.','ada di · depan · kantor'],
 ['Lunch invitation','Invite a friend and suggest a time.','Besok kita makan siang bersama, yuk! Jam dua belas?','besok · kita · makan siang'],
 ['Getting around','Say how you get to work and how long it takes.','Saya naik bus ke kantor. Perjalanannya dua puluh menit.','naik · ke · menit'],
 ['A short note','Write a greeting, say how you feel and ask about your friend.','Halo! Aku senang sekali hari ini. Apa kabar?','halo · aku · apa kabar']
]
function freeTask(k){
 const [title,prompt,sample,hint]=prompts[k]
 modal(title,`<small>Speaking & writing · ${k+1} of ${prompts.length}</small><p>${prompt} Say it aloud, then write it down.</p><b>${hint}</b><textarea id="free" aria-label="Your answer" placeholder="In Indonesian…" oninput="db.free??={};db.free[${k}]=this.value;save()">${esc(db.free?.[k])}</textarea><small>Saved on this device. Compare your meaning with the example.</small><details><summary>One possible answer</summary><p lang="id">${sample}</p></details><div class="actions wrap">${k?btn('Previous','freeTask('+(k-1)+')','soft'):''}${k+1<prompts.length?btn('Next prompt','freeTask('+(k+1)+')','primary'):btn('Done','dlg.close()','primary')}</div>`)
}
function storyQuiz(k){runQuiz(stories[k].ids.map(i=>taskByKey('order-'+i)),stories[k].title,k)}
function beginSpecial(kind){
 const items=shuffle(challenges[kind].map((_,n)=>taskByKey(kind+'-'+n)))
 items.sort((a,b)=>(db.scores[a.key]||0)-(db.scores[b.key]||0))
 runQuiz(items.slice(0,8),formats[kind][1])
}
function priority(a,kind){return (db.scores[kind+'-'+a.i]||0)*200+(db.scores['w'+a.i]||0)}
function beginTopic(t,kind){
 const items=shuffle(t<0?core:group(t)).filter(a=>kind!=='order'||tokens(a).length>1)
 items.sort((a,b)=>priority(a,kind)-priority(b,kind))
 runQuiz(items.slice(0,8).map(a=>taskByKey(kind+'-'+a.i)),(t>=0?topics[t].name+' · ':'')+formats[kind][1])
}
function mixedQuiz(){
 let a=shuffle(core).sort((a,b)=>(db.scores['w'+a.i]||0)-(db.scores['w'+b.i]||0))
 runQuiz(a.slice(0,8).map((w,j)=>taskByKey(['gap','ear','type','order'][j%4]+'-'+w.i)),'Mixed A1 practice')
}
function runQuiz(items,title,story=-1){
 if(!items.length)return notify('Nothing due in this set.')
 stopAudio();dlg.close();page=story<0?4:5;deck=[]
 quiz={items,title,story,n:0,wrong:[],correct:0};nav();showTask()
}
function quitTask(){if(quiz.story>=0){const k=quiz.story;quiz=null;viewStory(k)}else go(4)}
function tokens(a){return (a.c!=null?examples[a.c][0]:a.w).split(/\s+/)}
function showTask(){
 stopAudio();window.scrollTo(0,0)
 let q=quiz,{n,items,title}=q
 if(n===items.length){
  main.innerHTML=`<section class="review tile stack center"><h1>${q.correct} / ${n} correct</h1><p>${q.wrong.length?'Revisit the phrases that need a little more practice.':'Bagus sekali! You finished this round.'}</p>${q.wrong.length?btn('Retry missed items','runQuiz(quiz.wrong,quiz.title,quiz.story)','primary'):''}${btn(q.story<0?'Back to course':'Back to story','quitTask()','soft')}</section>`
  icons();return
 }
 let task=items[n],{kind,i}=task,a=word(i);q.checked=false;q.skip=false;q.task=task;q.a=a;q.options=null
 let area='',instruction=formats[kind][1],hint='',labels
 if(challenges[kind]){
  const [prompt,ans,b,c,ex]=challenges[kind][task.n];q.answer=ans;q.hint=ex
  area=`<h2 class="question">${esc(prompt)}</h2>`;labels=[ans,b,c]
 }else{
  q.answer=a.w;q.hint=english(i)
  if(kind==='gap'||kind==='type'){
   const masked=highlight(a).replace(/<mark>.*?<\/mark>/,'<span class="blank">…</span>')
   area=`<h2 class="question" lang="id">${masked}</h2><p>${esc(examples[a.c][1])}</p>`
   if(kind==='type')area+=`<form id="typedForm" class="stack" onsubmit="event.preventDefault();submitAnswer(this.elements.guess.value)"><input name="guess" maxlength="160" placeholder="Missing Indonesian word or phrase" aria-label="Missing word" autocomplete="off" autocapitalize="off" required>${btn('Check','','primary')}</form>`
  }else if(kind==='ear'){
   area=`<p>Which word or phrase do you hear?</p><div class="actions">${btn(ic('volume-2')+'Play again','play('+i+')','primary')}${btn(ic('snail')+'Slow','play('+i+',0.72)','soft')}</div>`
  }else{
   q.pool=tokens(a);q.order=[];q.answer=q.pool.join(' ');q.keys=shuffle(q.pool.map((_,j)=>j))
   if(q.keys.every((k,j)=>k===j))q.keys.push(q.keys.shift())
   area=`<p>${esc(a.c!=null?examples[a.c][1]:english(i))}</p><small>Match the recorded sentence. Tap a word to move it back.</small><div id="order"></div>${btn('Check sentence','checkOrder()','primary','Check sentence')}`
   hint=a.c!=null?exampleSound(a.c):sound(i)
  }
  if(kind==='gap'||kind==='ear')labels=[a.w,...shuffle(group(a.t).filter(b=>b.i!==i&&norm(english(b.i))!==norm(english(i)))).slice(0,3).map(b=>b.w)]
 }
 if(labels){q.options=shuffle(labels);area+='<div class="choices">'+q.options.map((s,j)=>btn(esc(s),'pickAnswer('+j+')','choice')).join('')+'</div>'}
 main.innerHTML=`<div class="review stack"><div class="row"><h2>${esc(title)}</h2>${btn(ic('x'),'quitTask()','','End round')}</div>${progress(100*n/items.length)}
 <div class="row muted"><span>${instruction}</span><b>${n+1} of ${items.length}</b></div>
 <section class="tile stack" id="quizBody">${area}<div class="row" id="taskFoot"><div>${hint}</div>${btn('Show answer','submitAnswer(null)','link')}</div></section><div aria-live="polite" id="feedback"></div></div>`
 if(kind==='order')orderUI()
 icons();if(kind==='ear')play(i)
}
function pickAnswer(j){if(quiz&&!quiz.checked)submitAnswer(quiz.options[j])}
function orderUI(){
 let q=quiz
 $('#order').innerHTML=`<div class="sentence">${q.order.map((v,j)=>btn(esc(q.pool[v]),'moveToken('+v+')','soft')).join('')||'<small>Build your sentence here</small>'}</div><div class="tokenList">${q.keys.filter(k=>!q.order.includes(k)).map(k=>btn(esc(q.pool[k]),'moveToken('+k+')','choice')).join('')}</div>`
}
function moveToken(j){
 if(!quiz||quiz.checked)return
 if(quiz.order.includes(j))quiz.order=quiz.order.filter(x=>x!==j)
 else quiz.order.push(j)
 orderUI()
}
function checkOrder(){if(quiz.order.length!==quiz.pool.length)return notify('Use all the words first.');submitAnswer(quiz.order.map(k=>quiz.pool[k]).join(' '))}
function submitAnswer(s){
 let q=quiz;if(!q||q.checked)return
 const {task:{key,kind},a,answer}=q
 if(s!==null&&!clean(s))return notify('Enter a word first.')
 const right=s!==null&&norm(s)===norm(answer)
 q.checked=true
 if(right){
  q.correct++;delete db.errors[key];db.scores[key]=(db.scores[key]||0)+1
  if(a&&a.i<=coreSize)db.scores['w'+a.i]=(db.scores['w'+a.i]||0)+1
 }else{q.wrong.push(q.task);db.errors[key]=1}
 if(a){db.history[day()]=[...new Set([...today(),a.i])];if(!get(a.i).rating&&(!get(a.i).due||!right))db.items[a.i]={...get(a.i),level:right?1:0,due:Date.now()+(right?86400000:600000)}}
 db.studyDays??={};db.studyDays[day()]=1;db.visits[day()]=1;save();nav();$('#taskFoot').remove()
 document.querySelectorAll('#quizBody button,#quizBody input').forEach(b=>b.disabled=true)
 document.querySelectorAll('.choices .choice').forEach((b,j)=>{if(q.options[j]===answer)b.classList.add('correct');else if(q.options[j]===s)b.classList.add('incorrect')})
 const help=a?`<div class="row"><div class="grow"><h3 lang="id">${esc(a.w)}</h3><p>${esc(english(a.i))}</p></div>${sound(a.i)}${activeStar(a.i)}</div>${exampleHTML(a,true)}`:`<h3>${esc(q.answer)}</h3><p>${esc(q.hint)}</p>`
 $('#feedback').innerHTML=`<section class="tile stack ${right?'good':'oops'}"><b>${right?'Betul! · Correct':s===null?'Answer shown · Saved for retry':kind==='order'?'Compare with the model sentence':'Try this one again later'}</b>${help}${btn(q.n+1===q.items.length?'See results':'Next','nextTask()','primary')}</section>`
 icons();$('#feedback').scrollIntoView({block:'nearest'})
}
function nextTask(){if(quiz?.checked){quiz.n++;showTask()}}
