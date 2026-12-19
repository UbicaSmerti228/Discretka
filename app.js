const $=q=>document.querySelector(q),app=$('#app')
const icons={
external:'M6 18 18 6M7 6h11v11',
express:'M14 2 4 14h7l-1 8 10-12h-7z',
tickets:'M4 4h16a1 1 0 0 1 1 1v5a2 2 0 0 0 0 4v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5a2 2 0 0 0 0-4V5a1 1 0 0 1 1-1ZM15 4v2m0 5v2m0 5v2M7 9h4m-4 5h3',
guide:'M4 5q0-2 2-2h14v18H6q-2 0-2-2zM4 18q0-2 2-2h14M9 7h6M9 11h4',
course:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',
quiz:'M9 3h6M12 3v6l7.5 10A1.3 1.3 0 0 1 18 21H6a1.3 1.3 0 0 1-1.5-2L12 9M9 14h6',
exam:'M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7',
save:'M6 3h12q1 0 1 1v17l-7-4-7 4V4q0-1 1-1Z',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M16 16l5 5',
play:'M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z',
check:'M4 13l5 5 11-12', mic:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 10a7 7 0 0 0 14 0M12 17v4M9 21h6',
pen:'M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4'}
const icon=(k,size=20,fill=false)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`
const units=['Множества и<br>отношения','Теория<br>графов','Булева<br>алгебра'],names=['Множества, отношения и функции','Теория графов','Булева алгебра']
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
// Материал хранится в текстовой записи. В ответах рисуем черту ровно над её аргументом.
function renderBars(source, wrap) {
  const expr = String(source)
    .replace(/(\([^()]+\)|[ABR])ᶜ/g, '¬$1')
    .replace(/([Gx])̅/g, '¬$1')
  return expr.replace(/¬(¬*(?:f\([^()]*\)|\([^()]*\)|[A-Za-z0-1][₀-₉ₙ]?))/gu,
    (_,arg) => wrap(renderBars(arg,wrap),arg))
}
function notationLabel(text) {
  return renderBars(esc(text), arg => 'НЕ '+arg)
}
function notationText(text) {
  return renderBars(esc(text),(inner,arg) => {
    const label=renderBars(arg,s=>'НЕ '+s)
    return '<span class="overbar" role="math" aria-label="'+
      (/^\(?[ABGR]/.test(arg)?'Дополнение ':'НЕ ')+label+'">'+inner+'</span>'
  })
}
function notationSVG(text) {
  return renderBars(text, inner => '<tspan text-decoration="overline">'+inner+'</tspan>')
}
const num=n=>String(n).padStart(2,'0'),lesson=n=>L[n-1]
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let S={stars:[],done:[],wrong:[],passed:[],last:1},route,part,search='',unit=-1
try{Object.assign(S,JSON.parse(localStorage.discretika42||'{}'))}catch{}
function save(){try{localStorage.discretika42=JSON.stringify(S)}catch{$('footer span').textContent='Хранилище браузера недоступно'}statusBar()}
const nav={course:'Курс',express:'Экспресс',quiz:'Тренажёр',guide:'Справочник',tickets:'Билеты',exam:'Пробный зачёт'}
function statusBar(){
$('nav').innerHTML=Object.entries(nav).map(([k,v])=>`<a href="#${k}" class="${(route=='lesson'?'course':route=='laws'?'guide':route)==k?'on':''}">${icon(k)}${k==='exam'?'<span><span class="examLong">Пробный </span>зачёт</span>':v}</a>`).join('')
$('#status').innerHTML=`<a class="icon ${route=='stars'?'on':''}" href="#stars" title="Закладки" aria-label="Закладки">${icon('save',20,route=='stars')}</a><a href="#progress" class="pair" title="Мой прогресс"><i class="ring" style="--pct:${S.done.length/42*100}%"></i>${S.done.length} из 42</a>`
}
const illustration=`<div class="art" aria-hidden="true"><svg viewBox="0 0 600 360" fill="none" stroke="#9582e6" stroke-width="1.5">
<ellipse transform="rotate(-16 296 182)" cx="296" cy="182" rx="283" ry="101" stroke-dasharray="6 6"/>
<g fill="#8875dc" stroke="none" font-family="Georgia,serif" font-style="italic" font-size="31"><text transform="translate(49 156) rotate(-13)">∑</text><text transform="translate(342 57) rotate(12)">∅</text><text transform="translate(300 328) rotate(-10)">A ∪ B</text><text transform="translate(521 260) rotate(11)">2ⁿ</text></g>
<path d="M491 40v24m-12-12h24M124 204v14m-7-7h14M31 256v15m-7-7h14" stroke-width="2.5" stroke-linecap="round"/></svg><img src="hero.webp" alt=""></div>`
const unitsHTML=()=>units.map((v,i)=>{
let a=L.filter(l=>l.u==i),n=a.filter(l=>S.done.includes(l.n)).length
return `<button class="unit u${i} ${unit===i?'active':''}" aria-pressed="${unit===i}" onclick="filterUnit(${i})"><img src="${['sets','graph','logic'][i]}.webp" alt=""><div class="tag">Раздел ${num(i+1)}</div><h3>${v}</h3><div class="rail"><span>№ ${a[0].n}–${a.at(-1).n}</span><span>${n} из ${a.length}</span></div><div class="track"><i style="width:${n/a.length*100}%"></i></div></button>`}).join('')
function star(n){let a=S.stars.includes(n);return `<button aria-label="${a?'Удалить из закладок':'Добавить в закладки'}" title="${a?'Удалить из закладок':'Добавить в закладки'}" class="icon ${a?'saved':''}" onclick="toggleStar(${n},this)">${icon('save',20,a)}</button>`}
function toggleStar(n,b){S.stars=S.stars.includes(n)?S.stars.filter(x=>x!=n):[...S.stars,n];save();if(route=='stars')home();else b.outerHTML=star(n)}
function rows(list){
return list.length?`<div class="list">${list.map(l=>`<div class="row u${l.u}"><a href="#lesson/${l.n}"><span class="num">${num(l.n)}</span>${l.title}</a>${S.done.includes(l.n)?'<span class="good">'+icon('check')+'</span>':S.wrong.some(w=>w.split('.')[0]==l.n)?'<span class="small">Повторить</span>':''}${star(l.n)}</div>`).join('')}</div>`:'<div class="sheet">Совпадений нет. Попробуй другое название или номер.</div>'
}
function filterUnit(i){unit=unit==i?-1:i;search='';$('.search input').value='';$('.grid').innerHTML=unitsHTML();fill();$('#catalog').scrollIntoView({behavior:'smooth'})}
function fill(){
let q=search.trim().toLowerCase().replace(/^№ */,'')
$('#results').innerHTML=rows(L.filter(l=>(route!='stars'||S.stars.includes(l.n))&&(unit<0||l.u==unit)&&(!q||(/^\d+$/.test(q)?l.n==+q:[l.title,l.topic,l.brief,...l.steps,Usptu.searchText(l.n)].join(' ').toLowerCase().includes(q)))))
$('#which').innerHTML=unit<0?(route=='stars'?'Закладки':'Все вопросы'):`<div class="flex">${names[unit]} <button class="tab on" onclick="filterUnit(${unit})">Все разделы</button></div>`
}
const back=`<a class="link" href="#course">К программе курса</a>`
function home(){
let started=S.started
if(route=='stars'&&!S.stars.length){app.innerHTML=back+'<div class="sheet"><h1>Закладки</h1><p>Здесь появятся сохранённые уроки. Нажми на значок '+icon('save')+' рядом с вопросом.</p></div>';return}
app.innerHTML=(route=='stars'?back:`<section class="hero"><div><div class="tag">${icon('exam',20)} Подготовка к зачёту</div><h1>Дискретная<br>математика</h1><div class="meta">42 урока<b></b>3 раздела<b></b>84 задания</div><a class="btn" href="#lesson/${S.last}">${icon('play',17,true)}${started?'Продолжить':'Начать курс'}</a><a class="secondary" href="#guide">${icon('guide',18)} Справочник</a></div>${illustration}</section>
<a class="xp-entry" href="#express"><span>${icon('express',22)}</span><div><b>Экспресс-курс за 4 дня</b><small>Оригинал УГНТУ и вариант с пояснениями</small></div><strong>Открыть <span aria-hidden="true">→</span></strong></a>
${Theory.picker()}<div class="heading"><h2>Разделы курса</h2><a href="#progress" class="progresslink">${icon("check",17)} Мой прогресс</a></div><div class="grid">${unitsHTML()}</div>${Laws.badge()}`)+`<section id="catalog"><div class="heading"><h2 id="which"></h2><label class="search">${icon('search')}<input type="search" aria-label="Поиск вопросов" value="${esc(search).replaceAll('"','&quot;')}" placeholder="Найти вопрос или номер" oninput="search=this.value;fill()"></label></div><div id="results"></div></section>`
fill()
}
function answer(l){return Theory.pair(l.n,`${Usptu.brief(l)}<p>${notationText(l.eg)}</p>${Usptu.supplement(l.n)}<h3>Письменный ответ</h3><p>${l.steps.map(notationText).join('</p><p>')}</p>${notation(l.n)}<ol>${l.example.map(e=>'<li>'+notationText(e)+'</li>').join('')}</ol>${Laws.reference(l.n)}`)}
const key=(n,j)=>n+'.'+j
function task(id){
let [n,j]=id.split('.'),q=lesson(n).quiz[j]
return `<section data-id="${id}" style="margin-top:24px"><h3>${notationText(q[0])}</h3>${shuffle([1,2,3]).map(i=>`<button class="answer" onclick="grade(this,${i})">${notationText(q[i])}</button>`).join('')}<div class="feedback" aria-live="polite"></div></section>`
}
function tests(l){$('#tests').innerHTML=[0,1].map(j=>task(key(l.n,j))).join('')+'<div id="finish" aria-live="polite"></div>';finished(l.n)}
function finished(n){$('#finish').innerHTML=S.done.includes(+n)?'<div class="notice">Урок пройден. Можно переходить к следующему.</div>':''}
function grade(b,i){
let box=b.parentElement,id=box.dataset.id,[n,j]=id.split('.'),q=lesson(n).quiz[j],ok=i==1
b.classList.add(ok?'yes':'no');b.disabled=true
if(ok){box.querySelectorAll('button').forEach(x=>x.disabled=true);S.wrong=S.wrong.filter(x=>x!=id);if(!S.passed.includes(id))S.passed.push(id)
if([0,1].every(k=>S.passed.includes(key(n,k)))&&!S.done.includes(+n))S.done.push(+n)
}else {box.dataset.missed=1;if(!S.wrong.includes(id))S.wrong.push(id)}
save()
box.querySelector('.feedback').innerHTML=`<div class="${ok?'notice':'note'}"><strong>${ok?'Верно!':'Пока нет. Попробуй ещё раз.'}</strong> ${notationText(q[4])}</div>`
if(route=='lesson')finished(n)
if(route=='express')Express.refresh()
if(route=='quiz'&&ok){if(!box.dataset.missed)run.score++
$('#continue').innerHTML=`<button class="btn" onclick="practiceNext()">${run.i+1==run.ids.length?'Итоги':'Дальше'}</button>`}
}
let run
function quiz(){
app.innerHTML=`<div class="narrow"><h1>Тренажёр</h1><p class="sub">Выбери тему. В зачёт серии идёт верный ответ с первой попытки.</p>
<a class="lawBanner" href="#laws/practice"><span class="lawArt">${icon("quiz",26)}</span><span><b>Узнай закон по формуле</b><small>6 заданий · Множества и логика</small></span><span class="lawGo">Начать</span></a><div class="sheet"><h2>Короткие серии</h2>${['Все темы',...names].map((s,i)=>`<button class="answer rail" onclick="practice(${i-1})">${s} · 5 заданий</button>`).join('')}</div>
<div class="sheet"><h2>Работа над ошибками</h2>${S.wrong.length?`<p>Осталось исправить заданий — ${S.wrong.length}.</p><div class="actions"><button class="btn" onclick="practice(3)">Повторить ошибки</button></div>`:'<p>Ошибок для повторения пока нет.</p>'}</div></div>`
}
function practice(u){run={ids:u==3?shuffle(S.wrong):shuffle(L.filter(l=>u<0||l.u==u).flatMap(l=>[key(l.n,0),key(l.n,1)])).slice(0,5),i:-1,score:0};practiceNext()}
function practiceNext(){
let {ids,score}=run,i=++run.i
app.innerHTML=`<div class="narrow"><button class="link" onclick="quiz()">К выбору темы</button><div class="sheet">${i==ids.length?`<h2>Серия завершена</h2><p>Верно с первой попытки — ${score} из ${ids.length}. Все задания разобраны.</p><div class="actions"><button class="btn" onclick="quiz()">Новая серия</button></div>`:`<div class="tag">Задание ${i+1} из ${ids.length}</div><div class="track"><i style="width:${(i+1)/ids.length*100}%"></i></div>${task(ids[i])}<div class="actions"><a class="link" href="#lesson/${ids[i].split('.')[0]}">Разобрать тему</a><div id="continue"></div></div>`}</div></div>`;scrollTo(0,0)
}
function draw(){
S.ticket={ids:shuffle(L.map(l=>l.n)).slice(0,3),notes:['','',''],checked:false};save();exam();scrollTo(0,0)
}
function exam(){
let t=S.ticket
app.innerHTML=`<div class="narrow"><h1>Пробный зачёт</h1>${Theory.picker()}<p class="sub">Три разных вопроса из всего списка. Два ответа вслух, один письменно. Формат назначается автоматически.</p>
<a class="lawBanner" href="#tickets"><span class="lawArt">${icon("tickets",26)}</span><span><b>Экзаменационные билеты УГНТУ</b><small>${examPapers.tickets.length} билетов с фото и решениями</small></span><span class="lawGo">Открыть</span></a>
${!t?`<div class="sheet"><h2>Готов к репетиции?</h2><p>Приготовь лист бумаги или пиши прямо здесь. После ответа открой образцы и оцени себя по каждому вопросу.</p><div class="actions"><button class="btn" onclick="draw()">Получить билет</button></div></div>`:t.ids.map((n,j)=>{
let l=lesson(n)
return `<div class="sheet u${l.u}"><div class="flex"><span class="badge">${icon(j==2?'pen':'mic',17)} ${j==2?'Письменно':'Устно'} · № ${n}</span></div><h3>${l.topic}</h3><textarea aria-label="Ответ на вопрос ${n}" style="min-height:${j==2?200:80}px" placeholder="${j==2?'Запиши определение, формулу и пример':'Тезисы для устного ответа (по желанию)'}" oninput="S.ticket.notes[${j}]=this.value;save()">${esc(t.notes[j])}</textarea>${t.checked?`<details><summary>Образец ответа</summary>${answer(l)}<div class="note guide-only">${notationText(l.pitfall)}</div></details><div class="actions"><a href="#lesson/${n}" class="link">Открыть урок</a><div class="pair">${star(n)} Закладка</div></div>`:''}</div>`}).join('')}
${t?`<div class="actions">${t.checked?'<p>Самопроверка. Сравни определения, условия и пример с образцом. Новый билет заменит текущий вместе с записями.</p><button class="btn" onclick="draw()">Новый билет</button>':'<button class="btn" onclick="S.ticket.checked=true;save();exam();scrollTo(0,0)">Завершить и сверить ответы</button>'}</div>`:''}</div>`
}
function progress(){
app.innerHTML=`<div class="narrow"><h1>Мой прогресс</h1><div class="sheet"><h2>Пройдено ${S.done.length} из 42</h2><p>Урок засчитывается после двух верно решённых заданий по теме. Правильные ответы в тренажёре тоже учитываются.</p>${names.map((name,i)=>{let a=L.filter(x=>x.u==i),n=a.filter(x=>S.done.includes(x.n)).length;return `<p>${name} · ${n} / ${a.length}</p><div class="track u${i}"><i style="width:${100*n/a.length}%"></i></div>`}).join('')}<div class="actions"><a class="btn" href="#quiz">Тренажёр</a>${back}</div></div><div class="heading"><h2>Осталось пройти</h2></div>${S.done.length==42?'<a class="btn" href="#exam">Пробный зачёт</a>':rows(L.filter(x=>!S.done.includes(x.n)))}</div>`
}
function render(){
let prev=route
const parts=location.hash.slice(1).split('/')
;[route,part]=parts
const version=parts.at(-1)
if (parts.length>1 && ['original','guide'].includes(version)) {
  Theory.select(version)
  history.replaceState(null,'','#'+parts.slice(0,-1).join('/'))
}
if(!['express','quiz','guide','laws','tickets','exam','stars','progress','lesson'].includes(route)||route=='lesson'&&!lesson(+part))route='course'
if(route!='course'||prev!='lesson'){search='';unit=-1}
statusBar()
if(route=='lesson')lessonPage(lesson(+part))
else if(route=='guide')guide()
else if(route=='laws')Laws.page()
else if(route=='express')Express.render(part)
else if(route=='quiz')quiz()
else if(route=='tickets')Tickets.render(part)
else if(route=='exam')exam()
else if(route=='progress')progress()
else home()
document.title=(route=='lesson'?lesson(+part).title:route=='laws'?'Свойства операций':route=='tickets'?Tickets.title():nav[route]||'Мой курс')+' · Дискретика'
scrollTo(0,0)
if(route==='express' && /^\d+$/.test(parts[2])) Express.openTopic(+parts[2])
}
window.onhashchange=render
document.addEventListener?.('click',e=>{let a=e.target.closest('a');if(a&&a.hash===location.hash&&a.hash){e.preventDefault();render()}})
render()
