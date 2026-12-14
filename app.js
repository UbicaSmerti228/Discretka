const $=q=>document.querySelector(q),app=$('#app'),modal=$('#dialog')
const find=n=>lessons.find(l=>l.n==n)
const ICON={
course:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',
people:'M15 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21v-2a6 5 0 0 1 6-5h4a6 5 0 0 1 6 5v2M18 5a4 4 0 0 1 0 7m2 3q3 1 3 6',
cards:'M4 13l-2-8 12-3 1 3M5 10l15-3 2 12-15 3zM10 14l7-1.6',
quiz:'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 14l3 3 5-6',
exam:'M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4M13 21h8',
saved:'M6 3h12q1 0 1 1v17l-7-4-7 4V4q0-1 1-1Z',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M16 16l5 5',
check:'M4 13l5 5 11-12',close:'M5 5l14 14M5 19L19 5',down:'M5 9l7 7 7-7',
pause:'M8 5v14m8-14v14',play:'M6 4v16l14-8z',time:'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0M12 6v6l4 2',
bulb:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4',
cap:'M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7',
download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
print:'M6 9V3h12v6M6 17H2V9h20v8h-4M6 14h12v8H6z',
shuffle:'M3 6h3c6 0 6 12 12 12h3m-4-4 4 4-4 4M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-4-4 4 4-4 4'}
function ic(name,s=20,f=false){return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${f?'currentColor':'none'}" stroke="currentColor" stroke-width="${name=='pause'?3:1.75}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICON[name]}"/></svg>`}
const safe=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const categories=['История философии','Сознание и познание','Человек и общество']
const nav={course:'Курс',people:'Мыслители',cards:'Карточки',quiz:'Тесты',exam:'Дифзачёт'}
const shuffled=list=>{let a=[...list];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let S={stars:[],done:[],passed:[],missed:[],recall:{},draft:{},checks:{},last:0,tab:{},ticket:null,quiet:matchMedia('(prefers-reduced-motion: reduce)').matches}
const storageKey='agora.phi.v1'
try{Object.assign(S,JSON.parse(localStorage.getItem(storageKey)||'{}'))}catch{}
let route,part,cat=-1,query='',frame=0,lastPosition=0,tab=0
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(S))}catch{$('#storage').textContent='Хранилище недоступно. Скачай ответы перед выходом.'}}
function save(){persist();statusBar()}
function statusBar(){
$('nav').innerHTML=Object.entries(nav).map(([v,name])=>`<a href="#${v}" ${(route=='lesson'?'course':route)==v?'aria-current="page"':''}>${ic(v,18)}${name}</a>`).join('')
$('#status').innerHTML=`<a class="icon ${route=='saved'?'marked':''}" title="Закладки" aria-label="Закладки" href="#saved">${ic('saved',21,route=='saved')}</a><a href="#progress" class="progress" title="Мой прогресс" aria-label="Мой прогресс, пройдено ${S.done.length} из 12"><span class="ring" style="--pct:${S.done.length/12*100}%"></span>${S.done.length} из 12</a>`
}
const head=(t,s)=>`<div class="pagehead"><h1>${t}</h1><p>${s}</p></div>`
function popup(t,s){modal.innerHTML=`<div class="between"><h2>${t}</h2><button class="icon" onclick="modal.close()" aria-label="Закрыть">${ic('close')}</button></div>${s}`;modal.showModal()}
function about(){popup('О курсе',`<p>Курс для письменного дифференцированного зачёта по философии. Все 12 номеров соответствуют списку «Контрольная 2».</p><p>Образцы ответов показывают один из способов рассуждать. Преподаватель может использовать другую терминологию и критерии оценки. В конце каждого разбора указаны первоисточники.</p><p>Самооценка и тесты помогают найти пробелы. Тексты проверяй по плану и образцу. Черновики остаются в текущем браузере.</p><p>Автономный файл содержит весь курс без твоих записей. Сохрани его и открой в браузере или передай одногруппнику.</p><details><summary>Картины и портреты</summary><p>На обложке — «Смерть Сократа» Жака Луи Давида. В оформлении тем использованы фрагменты «Афинской школы» Рафаэля, «Сотворения Адама» Микеланджело, «Рождения Венеры» Боттичелли, «Моны Лизы» Леонардо да Винчи, «Меланхолии I» Дюрера, «Девушки с жемчужной серёжкой» Вермеера и «Странника над морем тумана» Каспара Давида Фридриха.</p><p>Иллюстрации взяты из Wikimedia Commons. Портреты кадрированы и приведены к чёрно-белой гамме.</p><ul><li><a class="link" href="https://commons.wikimedia.org/wiki/File:Ludwig_Feuerbach_(cropped).jpg" target="_blank" rel="noopener">${people[0].name}</a> · Неизвестный фотограф. Публикация в «Das Neunzehnte Jahrhundert in Bildnissen», 1899 · Public domain (PD-old-70)</li><li><a class="link" href="https://commons.wikimedia.org/wiki/File:Karl_Marx_by_John_Jabez_Edwin_Mayall_1875_-_Restored.png" target="_blank" rel="noopener">${people[1].name}</a> · John Jabez Edwin Mayall, 1875. Реставрация Giovanni Cardinali и Angelo Yang · Public domain (PD-old-100-expired, PDM 1.0)</li><li><a class="link" href="https://commons.wikimedia.org/wiki/File:Friedrich_Engels_portrait_(cropped).jpg" target="_blank" rel="noopener">${people[2].name}</a> · William Hall, 1877 · Public domain (PD-old-100-expired, PDM 1.0)</li><li><a class="link" href="https://commons.wikimedia.org/wiki/File:Chaadaev_portrait.jpeg" target="_blank" rel="noopener">${people[3].name}</a> · А. Козина, XIX век · Public domain (PD-Art, PD-old-70)</li><li><a class="link" href="https://commons.wikimedia.org/wiki/File:Arthur_Schopenhauer_by_J_Schäfer,_1859b.jpg" target="_blank" rel="noopener">${people[4].name}</a> · Johann Schäfer · Public Domain Mark 1.0</li><li><a class="link" href="https://commons.wikimedia.org/wiki/File:Nietzsche187a.jpg" target="_blank" rel="noopener">${people[5].name}</a> · Friedrich Hermann Hartmann · Public Domain Mark 1.0</li><li><a class="link" href="https://commons.wikimedia.org/wiki/File:Auguste_Comte.jpg" target="_blank" rel="noopener">${people[6].name}</a> · Johan Hendrik Hoffmeister · Public Domain Mark 1.0</li><li><a class="link" href="https://commons.wikimedia.org/wiki/File:Karl_Popper.jpg" target="_blank" rel="noopener">${people[7].name}</a> · Franz Barta / LSE Library, IMAGELIBRARY/5 · No known copyright restrictions (Flickr Commons)</li><li><a class="link" href="https://commons.wikimedia.org/wiki/File:Sigmund_Freud,_by_Max_Halberstadt_(cropped).jpg" target="_blank" rel="noopener">${people[8].name}</a> · Max Halberstadt · Public domain (PD-old-80-expired)</li><li><a class="link" href="https://commons.wikimedia.org/wiki/File:CGJung.jpg" target="_blank" rel="noopener">${people[9].name}</a> · Фотограф неизвестен, Ortsmuseum Zollikon, Adrian Michael · Public domain (PD-old)</li><li><a class="link" href="https://commons.wikimedia.org/wiki/File:Jean_Paul_Sartre_(kop),_Bestanddeelnr_917-9600.jpg" target="_blank" rel="noopener">${people[10].name}</a> · Anefo / Nationaal Archief, 917-9600 · CC0 1.0 Universal</li><li><a class="link" href="https://commons.wikimedia.org/wiki/File:Albert_Camus,_gagnant_de_prix_Nobel,_portrait_en_buste,_pos%C3%A9_au_bureau,_faisant_face_%C3%A0_gauche,_cigarette_de_tabagisme.jpg" target="_blank" rel="noopener">${people[11].name}</a> · United Press International / Library of Congress, LC-USZ62-108028 · Public domain (PD-US)</li></ul></details>`)}
function bookmark(n,over=false){
let b=S.stars.includes(n),tip=b?'Убрать из закладок':'Добавить в закладки'
return `<button type="button" class="icon bookmark ${over?'over':''} ${b?'marked':''}" onclick="mark(${n},this,${over})" title="${tip}" aria-label="${tip}, тема ${n}" aria-pressed="${b}">${ic('saved',18,b)}</button>`}
function mark(n,b,over){S.stars=S.stars.includes(n)?S.stars.filter(i=>i!=n):[...S.stars,n];persist();if(route=='saved')catalog();else b.outerHTML=bookmark(n,over)}
function art(l){return `<div class="art"><div style="background-position:${l.i%3*50}% ${Math.floor(l.i/3)*100/3}%"></div></div>`}
const minutes=l=>Math.ceil([l.lead,...l.sections.flat(),l.caseA,...l.essay].join(' ').split(/\s+/).length/125)+2
function tile(l){return `<article class="tile"><a href="#lesson/${l.n}" class="tilelink">${art(l)}<span class="number">№ ${l.n}</span><div class="tinfo"><h3>${l.title}</h3><div class="desc">${l.desc}</div><div class="between"><span>${ic('time',16)} ${minutes(l)} мин</span><span class="${S.done.includes(l.n)?'green':''}">${S.done.includes(l.n)?ic('check',16)+' Пройдено':S.last==l.n?'В процессе':ic('cards',16)+' 4 карточки'}</span></div></div></a>${bookmark(l.n,true)}</article>`}
function catalog(){
let q=query.toLowerCase().trim().replace(/^№\s*/,'').replaceAll('ё','е')
let a=lessons.filter(l=>(route!='saved'||S.stars.includes(l.n))&&(cat<0||l.g==cat)&&(!q||(/^\d+$/.test(q)?l.n==q:[l.title,l.topic,l.desc,...l.sections.flat()].join(' ').toLowerCase().replaceAll('ё','е').includes(q))))
$('#results').innerHTML=a.length?a.map(tile).join(''):`<div class="empty">${route=='saved'&&!S.stars.length?'Закладок пока нет. Нажми на значок закладки в углу иллюстрации урока. <a class="link" href="#course">Выбрать тему</a>':'Совпадений нет. <button class="link" onclick="resetSearch()">Показать все темы</button>'}</div>`
}
function filters(){
$('#filters').innerHTML=['Все темы',...categories].map((c,i)=>`<button aria-pressed="${cat==i-1}" onclick="cat=${i-1};filters();catalog()">${c}</button>`).join('')}
function resetSearch(){query='';cat=-1;$('#search').value='';filters();catalog()}
function course(){
let saved=route=='saved',n=S.last||13
app.innerHTML=(saved?head('Закладки','Сохранённые темы для повторения.'):`<section class="hero"><canvas aria-hidden="true"></canvas><div class="heroCopy"><div class="eyebrow"><i></i> Подготовка к дифзачёту</div><h1>Философия</h1><p>12 тем с нуля, карточки для запоминания<br class="desk"> и практика письменных ответов.</p>
<div class="row"><a class="btn gold" href="#lesson/${n}">${ic('course')}${S.last?'Продолжить':'Начать курс'}</a><a class="btn glass" href="#exam">${ic('exam',18)}Пробный зачёт</a></div></div><button id="motion" class="icon" onclick="toggleSky()"></button></section>`)+`<section id="catalog"><div class="between cathead">${saved?'<a class="link" href="#course">Все уроки</a>':'<h2>Темы курса</h2>'}<label class="search">${ic('search',19)}<input type="search" aria-label="Поиск по темам и авторам" id="search" placeholder="Поиск по темам и авторам" value="${safe(query)}" oninput="query=this.value;catalog()"></label></div><div id="filters"></div><div id="results"></div></section>`
filters();catalog();if(!saved)sky()
}
function toggleSky(){S.quiet=!S.quiet;persist();sky()}
function sky(){
cancelAnimationFrame(frame)
const cv=$('.hero canvas'),c=cv.getContext('2d'),b=$('#motion')
b.innerHTML=ic(S.quiet?'play':'pause',15);b.title=S.quiet?'Включить анимацию':'Остановить анимацию';b.setAttribute('aria-label',b.title)
const stars=Array.from({length:98},()=>[Math.random(),Math.random(),Math.random()*1.25+.32,Math.random()*6.28])
function paint(t){
let w=cv.clientWidth,h=cv.clientHeight,d=Math.min(devicePixelRatio||1,2)
if(cv.width!=Math.round(w*d)||cv.height!=Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h)
for(let [x,y,r,p] of stars){
 let a=x*w+Math.sin(p+t*.00032)*7,b=y*h+Math.cos(p+t*.00038)*8
 if((x>.54&&x<.86&&y>.09&&y<.93)||(x<.42&&y>.16&&y<.89))continue
 let power=(.5+.5*Math.sin(t*.001+p))
 c.fillStyle='rgba(255,222,159,'+(.15+power*.77)+')';c.beginPath();c.arc(a,b,r*(.5+.55*power),0,Math.PI*2);c.fill()
 if(power>.77&&r>1.3){let q=18*(power-.77);c.fillRect(a-q,b-.35,q*2,.7);c.fillRect(a-.35,b-q,.7,q*2)}
}
if(!S.quiet)frame=requestAnimationFrame(paint)}
paint(0)
}
const phases=['Разбор','Рассуждение','Письменный ответ','Самопроверка']
function jumpTab(i){tab=i;S.tab[part]=i;persist();bodyLesson();$('#lessonNav').scrollIntoView({block:'start'})}
function lesson(){
let l=find(part);S.last=l.n;tab=S.tab[l.n]||0;persist()
app.innerHTML=`<div class="reader"><div class="between crumb"><a href="#course">Темы курса</a><span> / </span>${categories[l.g]}${bookmark(l.n)}</div>
<div class="topicCover">${art(l)}<div><small>ВОПРОС № ${l.n}</small><h1>${l.title}</h1></div></div>
<p class="official">${safe(l.topic)}</p>
<div id="lessonNav"></div><div id="lessonBody"></div></div>`;bodyLesson()}
const model=l=>`<div class="model">${l.essay.map(x=>`<p>${safe(x)}</p>`).join('')}</div>`
function plan(l){return `<ol class="plan">${l.plan.map(s=>`<li>${safe(s)}</li>`).join('')}</ol>`}
function askCheck(l,scope){
let checks=scope=='exam'?S.ticket.checks:S.checks
return `<div class="checks">${l.plan.map((item,k)=>`<label><input type="checkbox" ${checks[l.n+'.'+k]?'checked':''} onchange="tick(this,${l.n},${k},'${scope}')"><span>${safe(item)}</span></label>`).join('')}</div>`}
function tick(el,n,k,scope){let d=scope=='exam'?S.ticket.checks:S.checks;d[n+'.'+k]=el.checked;persist()}
const textLen=s=>(s||'').trim().match(/\S+/g)?.length||0
function field(l,scope){
let t=(scope=='exam'?S.ticket.answers:S.draft)[l.n]
return `<textarea aria-label="Ответ на вопрос ${l.n}" id="field${l.n}" placeholder="Сформулируй проблему. Объясни понятия, сравни позиции, приведи пример и сделай вывод…" oninput="writeAnswer(this,${l.n},'${scope}')">${safe(t)}</textarea><div class="between small"><span id="words${l.n}">Слов — ${textLen(t)}</span><button class="link" onclick="downloadText(${l.n},'${scope}')">${ic('download',16)} Скачать ответ</button></div>`}
function writeAnswer(el,n,scope){(scope=='exam'?S.ticket.answers:S.draft)[n]=el.value;$('#words'+n).textContent='Слов — '+textLen(el.value);persist()}
function downloadText(n,scope){
let answers=scope=='exam'?S.ticket.answers:S.draft
const content=(n?[n]:S.ticket.ids).map(i=>'№ '+i+'. '+find(i).topic+'\n\n'+(answers[i]||'—')).join('\n\n')
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',content],{type:'text/plain;charset=utf-8'}));a.download='Философия — '+(n?'вопрос '+n:'дифзачёт')+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function bodyLesson(){
let l=find(part),n=l.n,pp=people.filter(p=>p.n==n),body=''
$('#lessonNav').innerHTML=phases.map((s,i)=>`<button class="${i==tab?'active':''}" onclick="jumpTab(${i})">${s}</button>`).join('')
if(tab==0)body=`<section class="paper prose"><h2>${safe(l.hook)}</h2><p class="lead">${safe(l.lead)}</p>
${pp.length?'<div class="faces">'+pp.map(p=>`<a href="#people/${p.i}">${portrait(p)}<div><b>${p.name}</b><small>${p.years}</small></div></a>`).join('')+'</div>':''}
${l.sections.map(([t,v])=>`<h3>${safe(t)}</h3><p>${safe(v)}</p>`).join('')}
<div class="hint"><b>${ic('bulb')} Как запомнить</b><p>${safe(l.memory)}</p></div><details><summary>Первоисточники</summary><ul>${l.books.map(x=>`<li>${safe(x)}</li>`).join('')}</ul></details></section>`
if(tab==1)body=`<section class="paper" id="lens">${lensBox(n)}</section><section class="paper prose"><div class="tag">Мысленный эксперимент</div><h2>${safe(l.caseQ)}</h2><p>Выбери позицию. Какой пример её подтверждает? Какое возражение заставило бы тебя уточнить свой вывод?</p>
<textarea class="short" aria-label="Твоя позиция" placeholder="Я думаю, что… Мой аргумент… Мне могут возразить…" oninput="S.draft['idea${n}']=this.value;persist()">${safe(S.draft['idea'+n])}</textarea>
<details><summary>Сравнить рассуждения</summary><p>${safe(l.caseA)}</p></details>
<div class="hint"><b>Где легко ошибиться</b><p>${safe(l.trap)}</p></div></section>`
if(tab==2)body=`<section class="paper prose"><h2>Собери ответ по плану</h2><p>Попробуй раскрыть каждый пункт своими словами. Добавь пример и объясни, что из него следует.</p>${plan(l)}${field(l,'lesson')}<details><summary>Показать образец ответа</summary>${model(l)}</details></section>`
if(tab==3)body=`<section class="paper"><h2>Проверь знания</h2><div id="inlineTest">${l.quiz.map((q,j)=>question(l,j)).join('')}</div></section>
<section class="paper"><h2>Могу объяснить без подсказок</h2>${askCheck(l,'lesson')}<div class="row"><a class="btn soft" href="#cards/${n}">${ic('cards')} Повторить карточки</a><button class="btn" id="done" onclick="complete(${n})">${S.done.includes(n)?'Пройдено · отменить':'Отметить пройденной'}</button></div></section>`
$('#lessonBody').innerHTML=body+`<div class="between actions">${tab?`<button class="link" onclick="jumpTab(${tab-1})">Назад</button>`:'<a class="link" href="#course">Все темы</a>'}${tab==3?`<a class="btn" href="${l.i==11?'#exam':'#lesson/'+lessons[l.i+1].n}">${l.i==11?'Пробный зачёт':'Следующая тема'}</a>`:`<button class="btn" onclick="jumpTab(${tab+1})">${phases[tab+1]}</button>`}</div>`
}
function complete(n){S.done=S.done.includes(n)?S.done.filter(x=>x!=n):[...S.done,n];save();$('#done').textContent=S.done.includes(n)?'Пройдено · отменить':'Отметить пройденной'}
function progressPage(){app.innerHTML=`<div class="narrow">${head('Мой прогресс','Тему можно отметить пройденной в конце самопроверки. Задания и повторение учитываются отдельно.')}<div class="stats"><div><b>${S.done.length} / 12</b>Тем пройдено</div><div><b>${S.passed.length} / 36</b>Заданий решено</div><div><b>${due().length}</b>Карточек к повторению</div></div><div class="paper">${lessons.map(l=>`<a class="progressitem" href="#lesson/${l.n}"><span>№ ${l.n}</span><b>${l.title}</b><span>${S.done.includes(l.n)?ic('check'):S.passed.filter(k=>k.split('.')[0]==l.n).length+' / 3'}</span></a>`).join('')}</div><div class="row actions"><a class="btn" href="#cards">Повторить карточки</a><a class="btn soft" href="#quiz">Тесты</a></div></div>`}

