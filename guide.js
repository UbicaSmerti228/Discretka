const symbols=[
['∈ · ∉','Принадлежит · не принадлежит','2 ∈ {1, 2}. Слева элемент, справа множество.',1],
['∅ · {∅}','Пустое множество и множество с одним элементом','В ∅ ничего нет. В {∅} есть один элемент, само пустое множество.',1],
['|A| · card A','Мощность','Число различных элементов конечного A. Например, |{a, a, b}| = 2.',1],
['ℕ · ℤ · ℝ','Числовые множества','Натуральные, целые и действительные числа. Начало ℕ зависит от соглашения. Если важен нуль, укажи это явно.',1],
['∪ · ∩','Объединение · пересечение','A ∪ B берёт всё из обоих множеств. A ∩ B оставляет только общее.',2],
['∖ · △','Разность · симметрическая разность','A ∖ B оставляет в A то, чего нет в B. A △ B берёт элементы ровно одного из двух множеств.',2],
['⊆ · ⊊','Подмножество · собственное подмножество','A ⊆ B допускает равенство. A ⊊ B исключает равенство. У знака ⊂ встречаются обе трактовки.',3],
['𝒫(A) · B(A) · 2ᴬ','Булеан','Все подмножества A. Для A = {1} булеан содержит ∅ и {1}.',3],
['× · A²','Декартово произведение','A × B состоит из упорядоченных пар. Сокращение A² означает A × A.',4],
['∀ · ∃ · ∃!','Для каждого · существует · существует ровно один','∀x ∃!y читается «для каждого икс существует ровно один игрек». Порядок знаков важен.',5],
['⇒ · ⇔','Следует · тогда и только тогда','Первый знак утверждает одно направление. Второй требует двух направлений.',8],
['~ · [a]','Эквивалентность · класс','Если a ~ b, то [a] = [b]. В класс [a] входят все элементы, эквивалентные a.',9],
['a ∣ b','Делит','Для целых чисел запись 2 ∣ 6 означает, что 6 делится на 2 без остатка.',10],
['f : A → B','Функция из A в B','Каждому x из A ставим в соответствие ровно одно значение из B. Образ f(A) может быть меньше B.',11],
['G = (V, E)','Граф','V — вершины, E — рёбра. Встречается запись G = (X, U). Буквы меняются, смысл остаётся.',13],
['deg v · d(v)','Степень вершины','Число концов рёбер при v. В неориентированном графе петля даёт два конца.',13],
['Kₙ · Kₘ,ₙ','Полный и полный двудольный графы','В Kₙ есть все возможные рёбра между разными вершинами. В Kₘ,ₙ соединены все пары из разных долей.',13],
['G ≅ H','Изоморфные графы','Можно переименовать вершины одного графа и получить второй с сохранением связей.',14],
['d(u,v) · e(v)','Расстояние · эксцентриситет','Длина кратчайшего пути между вершинами и наибольшее расстояние от v до другой вершины связного графа.',21],
['χ · χ′ · χ″','Параметры раскраски','Без штриха раскрашиваем вершины, с одним штрихом рёбра, с двумя и то и другое.',24],
['ПФ · f','Переключательная функция','На входе набор из нулей и единиц, на выходе один бит. Также говорят «булева функция».',26],
['¬x · ¬¬x','Отрицание, НЕ','Одна черта меняет 0 на 1 и 1 на 0. Две черты возвращают исходное значение. Длинная черта относится ко всему выражению под ней.',26],
['x ∧ y · xy','Конъюнкция, И','Единица только при двух единицах. Запись без знака умножения означает то же самое.',26],
['x ∨ y','Дизъюнкция, ИЛИ','Единица, если хотя бы один аргумент равен единице. Уточняй смысл знака +, если он встречается вместо ∨.',26],
['→ · ↔ · ≡','Импликация, эквиваленция, равносильность','x → y ложно только при 10. x ↔ y истинно при равенстве входов. Знак ≡ между формулами означает равенство на всех входах.',29],
['⊕ · + mod 2','XOR (ксор) · неравнозначность','Исключающее ИЛИ, или сложение по модулю 2 (двоичное побитовое сложение без переноса). 1 ⊕ 1 = 0, а 1 ∨ 1 = 1.',32],
['f* · fᵈ','Двойственная функция','Инвертируй все входы, вычисли f и инвертируй результат.',34],
['ДНФ · КНФ','Нормальные формы','ДНФ соединяет блоки И через ИЛИ. КНФ соединяет блоки ИЛИ через И.',36],
['СДНФ · СКНФ','Совершенные формы','В каждом блоке есть каждая переменная ровно по одному разу. Для СДНФ выбирай единичные строки, для СКНФ нулевые.',37],
['[F] · P₂','Замыкание · все булевы функции','[F] содержит всё, что выражается через систему F. Равенство [F] = P₂ означает полноту.',39],
['↑ · | · ↓','Штрих Шеффера и стрелка Пирса','x ↑ y и x | y означают И-НЕ. Выражение x ↓ y означает ИЛИ-НЕ.',40],
['T₀ · T₁ · S · M · L','Классы Поста','Сохраняющие ноль, сохраняющие единицу, самодвойственные, монотонные и линейные функции соответственно.',41],
['Aᶜ · ¬¬A','Дополнение множества','Одна черта над A означает все элементы U вне A. Две черты над A возвращают исходное множество.',2],
['∅ · U · 0 · 1','Константы','Пустому множеству соответствует 0, универсуму — 1. При И с нулём получаем 0, при ИЛИ с единицей получаем 1.',31]]
function vocab(i){let [sym,name,e,n]=symbols[i];return `<a class="word" href="#lesson/${n}"><span>${notationText(sym)}</span><div><b>${name}</b><p>${e}</p></div><small>№ ${n}</small></a>`}
function quick(n){
const base=n===2?[31,32]:n===31?[32,21,22,23]:n<=12?[0,2,9,10]:n<=25?[14,15,16,18]:[20,21,22,23,25]
let ids=[...new Set([...symbols.flatMap((s,i)=>s[3]===n?[i]:[]),...base.filter(i=>symbols[i][3]<=n)])].slice(0,5)
return `<details class="quick"><summary>Как читать обозначения</summary>${ids.map(vocab).join('')}<a class="link" href="#guide">Весь справочник</a></details>`
}
let guideMode=0
function guide(){
app.innerHTML=`<div class="narrow"><div class="tag">Для повторения</div><h1>Справочник</h1><p class="sub">Сначала прочитай знак словами, затем посмотри на пример. В разных пособиях обозначения одной операции могут отличаться.</p>${Laws.badge()}
<div class="heading"><div class="flex"><button class="tab ${!guideMode?'on':''}" onclick="guideMode=0;guide()">Обозначения</button><button class="tab ${guideMode?'on':''}" onclick="guideMode=1;guide()">Формулы</button></div><label class="search">${icon('search')}<input type="search" placeholder="Знак, слово или номер" aria-label="Поиск по справочнику" oninput="lookup(this.value)"></label></div><div id="found"></div></div>`
lookup('')
}
function lookup(q){q=q.trim().toLowerCase().replace(/^№ */,'')
let ok=(n,t)=>!q||(/^\d+$/.test(q)?n==+q:t.toLowerCase().includes(q))
let list=guideMode?L.filter(l=>ok(l.n,[l.title,l.topic,l.formula,...book[l.n-1]].join(' '))).map(l=>`<details class="entry"><summary>${num(l.n)} · ${l.title}</summary>${notation(l.n)}<a class="link" href="#lesson/${l.n}">К уроку</a></details>`):symbols.map((a,i)=>ok(a[3],a.join(' '))?vocab(i):'').filter(Boolean)
$('#found').innerHTML=list.length?'<div class="list">'+list.join('')+'</div>':'<p>Совпадений нет. Попробуй другое обозначение.</p>'}
function visual(n,k){return (n<13?visualSets:n<26?visualGraph:n<35?visualBool:visualPost)(n,k)}
function step(n,k=0){
let {title,labels,svg,caption}=visual(n,k)
const stage = route==='express' ? $('[data-stage="'+n+'"]') : $('#stage')
stage.innerHTML=`<div class="stage-title"><h3>${notationText(title)}</h3><span class="small">Шаг ${k+1} из ${labels.length}</span></div>
<div class="sketch" role="img" aria-label="${notationLabel(title)}">${svg}</div>
<div class="phase">${labels.map((v,i)=>`<button aria-pressed="${i==k}" onclick="step(${n},${i})"><span>${i+1}</span> ${notationText(v)}</button>`).join('')}</div>
<div class="explain" aria-live="polite">${notationText(caption)}</div>
<div class="rail"><button class="link" onclick="step(${n},${k? k-1:0})" ${!k?'disabled':''}>Назад</button><button class="btn alt" onclick="step(${n},${(k+1)%labels.length})">${k+1==labels.length?'Сначала':'Дальше'}</button></div>`
}
const anchors=['Наглядно','Теория','В тетради','Практика','Проверка','На зачёте']
function jump(i){$('#part'+i).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
function follow(){
if(route!='lesson')return
let current=Theory.original?'source':'0'
const buttons=document.querySelectorAll('.outline button[data-part]')
for (const el of buttons) {
  const part=$('#part'+el.dataset.part)
  if (part.offsetWidth && part.getBoundingClientRect().top<=Math.max(120,innerHeight*.28)) current=el.dataset.part
}
buttons.forEach(el=>el.classList.toggle('here',el.dataset.part===current))
}
if(typeof addEventListener=='function')addEventListener('scroll',follow,{passive:true})
function lessonPage(l){
let n=l.n
S.last=n;S.started=true;save()
app.innerHTML=`<section class="study u${l.u}"><div class="rail return">${back}<div class="pair">Вопрос ${n} из 42 ${star(n)}</div></div>
<div class="chapter"><div class="tag">${names[l.u]}</div><h1>${l.title}</h1><img src="${['sets','graph','logic'][l.u]}.webp" alt=""></div>
${Theory.picker()}
<div class="studygrid"><aside><div class="outline"><h3>В этом уроке</h3><button data-part="source" class="original-only" onclick="jump('source')"><i></i>Конспект</button>${anchors.map((s,i)=>`<button data-part="${i}" class="${i<3?'guide-only':''}" onclick="jump(${i})"><i></i>${s}</button>`).join('')}<div class="mini">${feeder(n)}</div></div></aside>
<article class="read">
<section class="sheet original-only" id="partsource"><h2>${esc(l.topic)}</h2>${Theory.source(n)}</section>
<div class="guide-only">
${[2,31,33].includes(n)?Laws.badge(n):''}
<section class="sheet" id="part0">${Usptu.brief(l)}<h2>С чего начать</h2><p>${notationText(l.intro)}</p><div id="stage"></div></section>
<section class="sheet" id="part1"><h2>Теория · ${Usptu.source(n)}</h2>${Usptu.detail(n)}<h3>Разберём по шагам</h3>${l.steps.map((x,i)=>`<div class="para"><span>${i+1}</span><p>${notationText(x)}</p></div>`).join('')}<div class="formula">${notationText(l.formula)}</div>${Laws.reference(n)}${quick(n)}</section>
<section class="sheet" id="part2"><h2>От условия к ответу</h2><ol>${l.example.map(e=>'<li>'+notationText(e)+'</li>').join('')}</ol>${notation(n)}<div class="note"><strong>На чём легко ошибиться</strong><br>${notationText(l.pitfall)}</div></section>
</div>
<section class="sheet" id="part3"><h2>Попробуй сам</h2><div id="lab"></div></section>
<section class="sheet" id="part4"><h2>Проверь себя</h2><p class="sub">Реши оба задания. Если ошибёшься, прочитай объяснение и попробуй снова.</p><div id="tests"></div></section>
<section class="sheet" id="part5"><div class="tag">${icon('exam')} Вопрос № ${n}</div><h2>${notationText(l.topic)}</h2><p>Объясни тему вслух без подсказки. Затем запиши определение, условия и пример.</p><details><summary>Сверить с образцом</summary>${answer(l)}</details></section>
<div class="actions">${n>1?`<a class="btn alt" href="#lesson/${n-1}">Предыдущий урок</a>`:back}<a class="btn" href="${n==42?'#exam':'#lesson/'+(n+1)}">${n==42?'Пробный зачёт':'Следующий урок'}</a></div>
</article></div></section>`
step(n);lab(n);tests(l);follow()
}
function feeder(n){
let p=[0,1,2,1,4,5,6,6,8,8,5,11,0,13,13,13,13,17,17,19,19,17,22,13,13,0,26,27,27,29,30,30,32,31,30,31,36,37,30,39,39,41][n-1]
return p?`<small>Если нужно повторить</small><a href="#lesson/${p}">№ ${p} · ${lesson(p).title}</a>`:'<a href="#guide">Справочник обозначений</a>'
}
