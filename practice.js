const allKeys=t=>lessons.flatMap(l=>l[t].map((_,k)=>l.n+'.'+k))
const byId=id=>{let [n,k]=id.split('.');return [find(n),+k]}
const due=()=>allKeys('cards').filter(id=>S.recall[id]?.when<=Date.now())
const unstudied=()=>allKeys('cards').filter(id=>!S.recall[id])
const options=(id,n=0)=>`<label class="picker">Тема<select id="${id}"><option value="0">Все темы</option>${lessons.map(l=>`<option value="${l.n}" ${n==l.n?'selected':''}>№ ${l.n} · ${l.title}</option>`).join('')}</select></label>`
const series=(type,n)=>shuffled(allKeys(type).filter(k=>!+n||k.startsWith(n+'.')))
const meter=(v,total)=>`<div class="meter" role="progressbar" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="${total}"><div style="width:${v/total*100}%"></div></div>`
let deck,run
function cards(){
if(find(part)){openDeck(series('cards',part));return}
let d=due().length,u=unstudied().length
app.innerHTML=`<div class="narrow">${head('Карточки','Вспомни ответ, затем переверни карточку. Оцени, насколько легко получилось.')}
<div class="stats"><div><b>${u}</b>Новых</div><div><b>${d}</b>Пора повторить</div><div><b>${48-u-d}</b>На потом</div></div>
<div class="paper prose"><h2>Повторение на сегодня</h2><p>${d||u?'Сначала вернутся трудные вопросы, затем появятся новые. В одной серии до 10 карточек.':'На сегодня всё. Можно потренироваться по отдельной теме.'}</p>
${d||u?'<button class="btn" onclick="openDeck([...shuffled(due()),...shuffled(unstudied())].slice(0,10))">Начать повторение</button>':''}
<details><summary>Когда вернётся карточка?</summary><p>«Ещё раз» оставляет карточку в серии. «С трудом» возвращает её через день. При выборе «Помню» интервал растёт от трёх дней до недели, двух недель и месяца.</p></details></div>
<div class="paper"><h2>Своя подборка</h2>${options('deckSelect')}<button class="btn soft" onclick="openDeck(series('cards',$('#deckSelect').value))">Учить выбранные карточки</button></div></div>`
}
function openDeck(keys){deck={keys,total:keys.length,ok:0,back:false};showCard();scrollTo(0,0)}
function showCard(){
if(!deck.keys.length){app.innerHTML=`<div class="narrow">${head('Серия завершена','Повторено карточек — '+deck.ok+'. Расписание обновлено по твоим ответам.')}<button class="btn" onclick="location.hash='cards';part='';cards()">К подборкам</button></div>`;return}
let [l,k]=byId(deck.keys[0]),[q,a]=l.cards[k]
app.innerHTML=`<div class="narrow"><div class="between"><a class="link" href="#cards">К подборкам</a><span>Готово ${deck.ok} из ${deck.total}</span></div>${meter(deck.ok,deck.total)}
<div class="flipBox"><button id="flip" class="flip" onclick="flipCard()" aria-label="Перевернуть карточку"><span class="side front"><small>№ ${l.n} · ${l.title}</small><strong>${safe(q)}</strong><span>${ic('cards')} Показать ответ</span></span><span class="side back"><small>Ответ</small><strong>${safe(a)}</strong><span>Вернуться к вопросу</span></span></button></div>
<div id="ratings" class="row ratings" hidden><button class="btn soft" onclick="rate(0)">Ещё раз</button><button class="btn soft" onclick="rate(1)">С трудом</button><button class="btn" onclick="rate(2)">Помню</button></div>
<div class="center actions"><a class="link" href="#lesson/${l.n}">К разбору темы</a></div></div>`}
function flipCard(){
let b=$('#flip')
deck.back=!deck.back;b.classList.toggle('turned',deck.back)
b.setAttribute('aria-label',(deck.back?'Ответ. ':'Вопрос. ')+b.querySelector(deck.back?'.back strong':'.front strong').textContent+'. Перевернуть карточку')
$('#ratings').hidden=!deck.back}
function rate(r){
let key=deck.keys.shift(),level=r===2?Math.min(4,1+(S.recall[key]?.level||0)):0
S.recall[key]={when:Date.now()+86400000*(r?[1,3,7,14,30][level]:0),level}
if(!r)deck.keys.splice(2,0,key);else deck.ok++
deck.back=false;save();showCard()}
function quiz(){
app.innerHTML=`<div class="narrow">${head('Тесты','Проверь, как ты различаешь близкие понятия. После каждого ответа появится объяснение.')}
<div class="paper prose"><h2>Задания по темам</h2>${options('quizSelect')}
<div class="row"><button class="btn" onclick="testStart(series('quiz',$('#quizSelect').value).slice(0,6))">Короткий тест</button><button class="btn soft" onclick="testStart(series('quiz',$('#quizSelect').value))">Все задания по выбору</button></div><p class="muted">В короткой серии до 6 заданий. На каждую тему приходится 3 вопроса.</p></div>
<div class="paper prose"><h2>Работа над ошибками</h2><p>${S.missed.length?'Осталось исправить — '+S.missed.length+'.':'Ошибок для повторения пока нет.'}</p>${S.missed.length?'<button class="btn" onclick="testStart(shuffled(S.missed))">Разобрать ошибки</button>':''}</div></div>`
}
function question(l,k){
let q=l.quiz[k]
return `<section class="task" data-key="${l.n}.${k}"><h3>${safe(q[0])}</h3>${shuffled([1,2,3]).map((i,j)=>`<button class="option" data-ans="${i}" onclick="grade(this,${i})"><span>${'АБВ'[j]}</span>${safe(q[i])}</button>`).join('')}<div aria-live="polite" class="result"></div></section>`
}
function grade(b,i){
let box=b.closest('.task'),id=box.dataset.key,[l,k]=byId(id),ok=i===1
for(let item of box.querySelectorAll('button')){item.disabled=true;if(item.dataset.ans==1)item.classList.add('correct')}
if(!ok)b.classList.add('wrong')
if(ok){S.passed=[...new Set([...S.passed,id])];S.missed=S.missed.filter(x=>x!=id)}
else{S.missed=[...new Set([...S.missed,id])];S.passed=S.passed.filter(x=>x!=id)}
persist()
box.querySelector('.result').innerHTML=`<div class="hint"><b>${ok?'Верно':'Ответ неверный'}</b><p>${safe(l.quiz[k][4])}</p></div>`
if(route=='quiz'){
if(ok)run.score++
$('#continue').innerHTML=`<button class="btn" onclick="run.i++;nextTest()">${run.i+1==run.ids.length?'Итоги':'Дальше'}</button>`
}else if(!ok)box.querySelector('.result').innerHTML+=`<button class="link actions" onclick="this.closest('.task').outerHTML=question(find(${l.n}),${k})">Попробовать ещё раз</button>`
}
function testStart(ids){run={ids,score:0,i:0};nextTest()}
function nextTest(){
let {ids,score,i}=run
if(i===ids.length)app.innerHTML=`<div class="narrow">${head('Результат — '+score+' из '+i,score===i?'Все ответы верны. Попробуй изложить идеи письменно.':'Пропущенные идеи можно повторить в работе над ошибками.')}<div class="row"><button class="btn" onclick="quiz()">К тестам</button><a class="btn soft" href="#exam">Пробный зачёт</a></div></div>`
else{
let [l,k]=byId(ids[i]);app.innerHTML=`<div class="narrow"><div class="between"><button class="link" onclick="quiz()">Выйти из серии</button><span>${i+1} из ${ids.length}</span></div>${meter(i+1,ids.length)}<div class="paper"><div class="tag">№ ${l.n} · ${l.title}</div>${question(l,k)}<div id="continue" class="actions"></div></div></div>`
}scrollTo(0,0)}
let count=3
function setup(){
app.innerHTML=`<div class="narrow">${head('Пробный дифзачёт','Сайт случайно выберет разные темы из списка. Все ответы письменные.')}
<section class="paper prose"><h2>Сколько тем в билете?</h2><p>Для тренировки выбрано три. Поставь другое число, если преподаватель задаёт больше или меньше.</p>
<div class="row choose">${Array.from({length:11},(_,i)=>`<button aria-pressed="${count==i+2}" onclick="chooseCount(this,${i+2})">${i+2}</button>`).join('')}</div>
<div class="hint"><b>Порядок работы</b><p>Пиши в полях или на бумаге. Сформулируй главную проблему, назови позиции и аргументы, приведи пример и сделай вывод. После завершения сверь каждый ответ с планом.</p></div>
<div class="row actions"><button class="btn" onclick="draw()">${ic('shuffle')} Получить билет</button>${S.ticket?'<button class="link" onclick="exam()">Вернуться к ответам</button>':''}</div>
${S.ticket?'<p class="muted">Новый билет заменит предыдущие ответы в браузере. Скачай их, если хочешь сохранить.</p>':''}</section></div>`}
function chooseCount(b,n){count=n;for(let x of b.parentElement.children)x.setAttribute('aria-pressed',x==b)}
function draw(){S.ticket={ids:shuffled(lessons).slice(0,count).map(l=>l.n),answers:{},checks:{},finished:false};save();exam();scrollTo(0,0)}
function submitExam(){
let empty=S.ticket.ids.filter(n=>!textLen(S.ticket.answers[n])).length
popup('Завершить работу?',`<p>${empty?'Без текста осталось тем — '+empty+'. Если пишешь на бумаге, переходи к самопроверке.':'После завершения откроются образцы для самопроверки.'}</p><div class="row"><button class="btn" onclick="modal.close();S.ticket.finished=true;save();exam();scrollTo(0,0)">Завершить</button><button class="btn soft" onclick="modal.close()">Продолжить писать</button></div>`)}
function exam(){
let t=S.ticket;if(!t)return setup()
let done=t.finished
app.innerHTML=`<div class="reader">${head(done?'Самопроверка':'Письменный билет',done?'Сравни свои аргументы с образцами и отметь раскрытые пункты. Это самооценка, окончательную оценку выставляет преподаватель.':'Все темы обязательны. Можно писать на листе или здесь. Черновик сохраняется после каждого изменения.')}
<div class="row"><button class="link" onclick="print()">${ic('print',17)} Распечатать</button><button class="link" onclick="downloadText(0,'exam')">${ic('download',17)} Скачать ответы</button></div>
${t.ids.map((n,j)=>{let l=find(n);return `<section class="paper exam"><div class="tag">Тема ${j+1} из ${t.ids.length} · № ${n}</div><h3>${safe(l.topic)}</h3>
${done?`<h4>Твой ответ</h4><p class="mine">${safe(t.answers[n]?.trim()||'Ответ в браузере не записан.')}</p><h4>Что должно быть в ответе</h4>${askCheck(l,'exam')}<details><summary>Образец ответа</summary>${model(l)}</details><div class="hint">${safe(l.trap)}</div><a class="link actions" href="#lesson/${n}">Повторить тему</a>`:field(l,'exam')}</section>`}).join('')}
<div class="actions row">${done?'<button class="btn" onclick="setup();scrollTo(0,0)">Другой билет</button><button class="btn soft" onclick="S.ticket.finished=false;save();exam();scrollTo(0,0)">Доработать ответы</button>':'<button class="btn" onclick="submitExam()">Завершить и проверить</button>'}</div></div>`
}
const screens={course,people:timeline,saved:course,lesson,cards,quiz,exam,progress:progressPage}
function render(){
if(modal.open)modal.close()
cancelAnimationFrame(frame)
let prev=route;[route,part]=location.hash.slice(1).split('/')
if(!Object.hasOwn(screens,route)||route=='lesson'&&!find(part))route='course'
if((route=='course'||route=='saved')&&prev!='lesson'){cat=-1;query=''}
statusBar();screens[route]()
document.title=route=='course'?'Философия · Подготовка к дифзачёту':(route=='lesson'?find(part).title:nav[route]||({progress:'Прогресс',saved:'Закладки'})[route]||'Курс')+' · Философия'
scrollTo(0,0)
if(route=='people'&&part!==undefined){let p=people.findIndex(x=>x.i==part);let d=document.querySelectorAll('.bio')[p];if(d){d.open=true;d.scrollIntoView({block:'center'})}}
}
window.onhashchange=render
document.addEventListener('click',e=>{let a=e.target.closest('a');if(a&&a.hash&&a.hash==location.hash){e.preventDefault();render()}})
render()
