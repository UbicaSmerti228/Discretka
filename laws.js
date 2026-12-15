// Каждое равенство задаётся один раз. Из одного дерева строим обе записи и вычисляем значения.
const Laws = (() => {
  const x = 'x', y = 'y', z = 'z'
  const and = (a,b)=>['&',a,b], or = (a,b)=>['|',a,b], not = a=>['!',a], xor = (a,b)=>['^',a,b]
  const law = (name, cue, why, variants, extra='') => ({name,cue,why,variants,extra})
  const list = [
    law('Идемпотентность','Повтор не меняет результат',
      'Если дважды добавить в список одну и ту же группу, новых людей не появится. Если дважды потребовать одно условие, оно не станет строже.',
      [[or(x,x),x],[and(x,x),x]],
      'Исключение для ⊕ легко проверить при x = 1. Получим 1 ⊕ 1 = 0, хотя 1 ∨ 1 = 1.'),
    law('Коммутативность','Меняем местами аргументы',
      'Пловцы и шахматисты дают тот же состав, в каком бы порядке мы ни называли секции. Переставляются сами аргументы, знак остаётся.',
      [[or(x,y),or(y,x)],[and(x,y),and(y,x)],[xor(x,y),xor(y,x)]],
      'В разности порядок важен. Если A = {1, 2}, B = {2}, то A ∖ B = {1}, а B ∖ A = ∅.'),
    law('Ассоциативность','Двигаем скобки, сохраняя порядок',
      'Можно сначала объединить первые две группы или последние две. Результат один и тот же. Все операции в этой цепочке одинаковы.',
      [or,and,xor].map(op=>[op(op(x,y),z),op(x,op(y,z))]),
      'Смешивать И и ИЛИ так нельзя. Например, (1 ∨ 0) ∧ 0 = 0, а 1 ∨ (0 ∧ 0) = 1.'),
    law('Дистрибутивность','Раскрываем скобки или выносим общий множитель',
      'Для И над ИЛИ выбираем учеников из A, которые ходят в B или C. Можно отдельно найти участников A и B, затем A и C, а потом объединить результаты. Для ИЛИ над И знаки меняются ролями.',
      [[and(x,or(y,z)),or(and(x,y),and(x,z))],[or(x,and(y,z)),and(or(x,y),or(x,z))]],
      'Распределительный закон работает для И относительно ИЛИ и для ИЛИ относительно И. С ⊕ есть ограничение, см. последний закон.'),
    law('Поглощение','Убираем лишнее условие',
      'Все, кто входит одновременно в A и B, уже входят в A. Добавлять их к A бесполезно. Во второй форме пересечение A с более широким множеством A ∪ B тоже оставляет A.',
      [[or(x,and(x,y)),x],[and(x,or(x,y)),x]],
      'В выражении x ∨ (¬x ∧ y) внутри скобок стоит отрицание x. При x = 0, y = 1 результат равен 1, поэтому просто оставить x нельзя.'),
    law('Нейтральный элемент','Константа оставляет аргумент без изменений',
      'Пустое множество ничего не добавляет при объединении. Пересечение со всем универсумом ничего не убирает. В логике ИЛИ с нулём и И с единицей сохраняют исходный бит.',
      [[or(x,0),x],[and(x,1),x],[xor(x,0),x]]),
    law('Доминирование','Константа определяет ответ',
      'Объединение с универсумом всегда даёт весь универсум. У пустого множества нет общих элементов ни с одним множеством. В логике для ИЛИ достаточно одной единицы, для И достаточно одного нуля.',
      [[or(x,1),1],[and(x,0),0]],
      'Сравни с нейтральным элементом. В случае доминирования ответ уже известен, даже если x неизвестен.'),
    law('Дополнение','Берём условие вместе с его отрицанием',
      'Любой элемент универсума либо входит в A, либо не входит. Третьего варианта нет. Одновременно входить и не входить в A невозможно.',
      [[or(x,not(x)),1],[and(x,not(x)),0]],
      'В логике первое равенство называют законом исключённого третьего, второе — законом непротиворечия.'),
    law('Двойное отрицание','Два отрицания отменяют друг друга',
      'Дополнение выбирает все элементы универсума вне A. Повторное дополнение возвращает ровно A. Для бита это два переключения подряд.',
      [[not(not(x)),x]]),
    law('Законы де Моргана','Вносим отрицание и меняем операцию',
      '«Не посещает ни одной из секций» означает «не ходит в A и не ходит в B». А «не посещает обе сразу» означает «не ходит в A или не ходит в B».',
      [[not(or(x,y)),and(not(x),not(y))],[not(and(x,y)),or(not(x),not(y))]],
      'Под отрицание попадает каждый аргумент. При этом ∨ меняется на ∧, а ∧ на ∨.'),
    law('Склеивание','Исключаем переменную, которая меняет только знак',
      'Разделим A на две части по признаку B. Собрав обе части, получим A. В первой формуле вынеси x за скобки. Внутри останется y ∨ ¬y = 1, затем x ∧ 1 = x.',
      [[or(and(x,y),and(x,not(y))),x],[and(or(x,y),or(x,not(y))),x]],
      'Это шаг аналитической минимизации из вопроса № 38. Оба слагаемых должны различаться ровно одним знаком отрицания.'),
    law('Сложение по модулю 2','Одинаковые слагаемые сокращаются парами',
      'Симметрическая разность оставляет элементы, которые входят ровно в одно из двух множеств. Если множества совпадают, таких элементов нет. Прибавление единицы меняет бит на противоположный.',
      [[xor(x,x),0],[xor(x,1),not(x)]],
      'В базисе Жегалкина отличай сумму от произведения. При x = 1 сумма x ⊕ x даёт 0, а произведение x · x даёт 1.'),
    law('Распределение И над ⊕','Умножаем каждое слагаемое по модулю 2',
      'Если x = 0, обе части равны нулю. Если x = 1, с обеих сторон остаётся y ⊕ z. В полиноме Жегалкина эту запись обычно сокращают до x(y ⊕ z) = xy ⊕ xz.',
      [[and(x,xor(y,z)),xor(and(x,y),and(x,z))]],
      'В обратном порядке распределять нельзя. При x = 1, y = 0, z = 1 получим x ⊕ yz = 1, а (x ⊕ y)(x ⊕ z) = 0.')
  ]
  const ops = {
    '&':['\\cap','\\land',(a,b)=>a&b], '|':['\\cup','\\lor',(a,b)=>a|b],
    '^':['\\mathbin{\\triangle}','\\oplus',(a,b)=>a^b], '!':['','',(a)=>1-a]
  }
  const names = {x:'A',y:'B',z:'C',0:'\\varnothing',1:'U'}
  function tex(node,logic,nested=false) {
    if (!Array.isArray(node)) return logic ? String(node) : names[node]
    const [op,a,b]=node
    if (op==='!') return logic ? '\\neg '+tex(a,true,true) : '{'+tex(a,false,true)+'}^{\\mathsf c}'
    const expr=tex(a,logic,true)+' '+ops[op][+logic]+' '+tex(b,logic,true)
    return nested ? '('+expr+')' : expr
  }
  const equation=(pair,logic)=>pair.map(n=>tex(n,logic)).join('=')
  function value(node,bits) {
    if (!Array.isArray(node)) return bits[node] ?? node
    const [op,a,b]=node
    return ops[op][2](value(a,bits),op==='!'?0:value(b,bits))
  }
  function evaluate(pair) {
    const vars=[x,y,z].filter(v=>pair.flat(Infinity).includes(v))
    const rows=Array.from({length:2**vars.length},(_,i)=>{
      const bits=Object.fromEntries(vars.map((v,k)=>[v,(i>>(vars.length-1-k))&1]))
      return {bits,results:pair.map(n=>value(n,bits))}
    })
    return {vars,rows}
  }
  function badge(n=0) {
    const title=n===33?'И, ИЛИ и ⊕ без путаницы':'Свойства операций'
    const note=n===33?'Почему x · x = x, а x ⊕ x = 0':'Сравни законы для множеств и логики · № 2, 31, 33'
    return `<a class="lawBanner" href="#laws${n===33?'/12':''}"><span class="lawArt" aria-hidden="true"><svg viewBox="0 0 52 48" width="46" height="44"><path d="M5 10v12a9 9 0 0 0 18 0V10M30 10l9 21 9-21" fill="none" stroke="currentColor" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 39h25" stroke="currentColor" opacity=".55" stroke-width="2.8" stroke-linecap="round"/></svg></span><span><b>${title}</b><small>${note}</small></span><span class="lawGo">Разобрать</span></a>`
  }
  const indexFor=n=>n===33?[1,2,5,11,12]:[0,1,2,3,4,5,6,7,8,9,10]
  function reference(n) {
    if (![2,31,33].includes(n)) return ''
    return `<details class="lawRef"><summary>Свойства операций · формулы к ответу</summary>${indexFor(n).map(i=>{
      const l=list[i]
      const pairs=l.variants.filter(pair=>n!==33?!pair.flat(Infinity).includes('^'):!pair.flat(Infinity).includes('|'))
      return `<div><b>${l.name}</b>${pairs.map(pair=>`<div class="eq">${math(equation(pair,n!==2))}</div>`).join('')}</div>`
    }).join('')}${n===33?'<div><b>Повторные множители</b><div class="eq">'+math('x\\cdot x=x^2=x')+'</div></div>':''}</details>`
  }

  let current=0, variant=0, level=0, round
  function page() {
    if (part==='practice') return start()
    current=list[Number(part)-1]?Number(part)-1:0
    app.innerHTML=`<div class="laws">
      <div class="rail return"><a class="link" href="#course">К программе курса</a><a class="link" href="#guide">Справочник</a></div>
      <div class="lawTop"><div><div class="tag">Вопросы 2, 31 и 33</div><h1>Свойства операций</h1></div>
      <a class="btn" href="#laws/practice">${icon('quiz',18)} Узнай закон по формуле</a></div>
      <p class="sub">Выбери закон и сравни две его записи. Для любого элемента <i>t</i> из универсума <i>U</i> запиши 1, если он входит в множество, и 0, если нет.</p>
      <div class="lawLegend">${['∪ &nbsp; ИЛИ &nbsp; ∨','∩ &nbsp; И &nbsp; ∧','Aᶜ &nbsp; НЕ &nbsp; ¬x','△ &nbsp; Исключающее ИЛИ &nbsp; ⊕','∅ &nbsp; 0','U &nbsp; 1'].map(s=>'<span>'+s+'</span>').join('')}</div>
      <div class="lawGrid"><div class="lawList" role="group" aria-label="Законы">${list.map((l,i)=>`<button onclick="Laws.pick(${i})" aria-pressed="${i===current}"><span>${num(i+1)}</span>${l.name}</button>`).join('')}</div>
      <label class="lawSelect">Выбери свойство<select onchange="Laws.pick(+this.value)">${list.map((l,i)=>`<option value="${i}" ${current===i?'selected':''}>${num(i+1)} · ${l.name}</option>`).join('')}</select></label>
      <section id="lawStudy" class="sheet"></section></div>
      <div class="actions">${[2,31,33].map(n=>`<a class="link" href="#lesson/${n}">№ ${n} · ${lesson(n).title}</a>`).join('')}</div></div>`
    show(0)
  }
  function pick(i) {
    current=i
    history.replaceState(null,'','#laws/'+(i+1))
    $('.lawSelect select').value=i
    document.querySelectorAll('.lawList button').forEach((el,k)=>el.setAttribute('aria-pressed',String(i===k)))
    show(0)
  }
  function variantName(node) {
    const op=node[0]==='!'?node[1][0]:node[0]
    if (op==='^') return node[2]===1?'⊕ с единицей':node[2]===node[1]?'⊕ с собой':'△ и ⊕'
    const label=op==='|'?'∪ и ∨':'∩ и ∧'
    return node[0]==='!'?'Отрицание · '+label:label
  }
  function show(k) {
    variant=k
    const l=list[current],pair=l.variants[k]
    const {vars,rows}=evaluate(pair)
    level=rows.length===2?1:rows.length===4?2:5
    $('#lawStudy').innerHTML=`<div class="lawTitle"><small>Закон ${current+1} из ${list.length}</small><div class="flex">
      <button onclick="Laws.pick(${(current+list.length-1)%list.length})">Назад</button>
      <button onclick="Laws.pick(${(current+1)%list.length})">Дальше</button></div></div>
      <h2>${l.name}</h2><p class="lawCue">${l.cue}</p>
      ${l.variants.length>1?`<div class="lawTabs">${l.variants.map((p,j)=>`<button aria-pressed="${k===j}" onclick="Laws.show(${j})">${variantName(p[0])}</button>`).join('')}</div>`:''}
      <div class="lawPair">${['Множества','Переключательные функции'].map((name,j)=>`<div><b>${name}</b><div class="eq">${math(equation(pair,!!j))}</div></div>`).join('')}</div>
      <p>${l.why}</p>
      <div class="lawProof"><h3>Проверь равенство</h3>
      <p>Нажми на кнопку, чтобы включить элемент <i>t</i> в множество или убрать его. Сравни, что получается слева и справа от знака равенства.</p>
      <div class="lawBits">${vars.map((v,j)=>`<button type="button" aria-pressed="false" onclick="Laws.toggle(${1<<(vars.length-1-j)})"></button>`).join('')}</div>
      <div id="lawResult" aria-live="polite"></div>
      <details><summary>Все наборы значений (${rows.length})</summary>
      <table><thead><tr>${vars.map(v=>`<th>${v}</th>`).join('')}<th>Слева</th><th>Справа</th></tr></thead>
      <tbody>${rows.map(r=>`<tr>${[...Object.values(r.bits),...r.results].map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table>
      <p>Оба последних столбца совпадают во всех строках. Любой элемент универсума попадает в одну из этих строк, поэтому множества тоже равны.</p></details></div>
      ${l.extra?`<div class="note">${l.extra}</div>`:''}`
    toggle(0)
  }
  function toggle(mask) {
    level^=mask
    const pair=list[current].variants[variant]
    const {vars,rows}=evaluate(pair),{bits,results}=rows[level]
    document.querySelectorAll('.lawBits button').forEach((el,k)=>{
      const v=vars[k],on=bits[v]
      el.setAttribute('aria-pressed',String(!!on))
      el.setAttribute('aria-label','Принадлежность элемента t множеству '+names[v]+', '+v+' равно '+on)
      el.innerHTML=`t ${on?'∈':'∉'} ${names[v]} <b>${v} = ${on}</b>`
    })
    document.querySelectorAll('.lawProof tbody tr').forEach((tr,i)=>tr.classList.toggle('lawRow',i===level))
    $('#lawResult').innerHTML=`<div class="eq">${math(equation(pair,true).replace(/[xyz]/g,c=>bits[c]))}</div>
      <div>Слева <b>${results[0]}</b> &nbsp;=&nbsp; справа <b>${results[1]}</b></div>
      Элемент <i>t</i> ${results[0]?'входит в оба множества':'не входит ни в одно из полученных множеств'}.`
  }
  function start(retry=false) {
    const ids=retry?round.misses:shuffle(list.map((_,i)=>i)).slice(0,6)
    round={ids,misses:[],step:0}
    next()
  }
  function next() {
    const {ids,step,misses}=round
    if(step===ids.length) {
      app.innerHTML=`<div class="narrow">${back}<section class="sheet"><div class="tag">Результат</div><h2>Верно с первого раза · ${ids.length-misses.length} из ${ids.length}</h2>
      ${misses.length?'<p>Повтори законы, которые вызвали трудности.</p>'+misses.map(i=>`<a class="lawReview" href="#laws/${i+1}">${list[i].name}</a>`).join(''):'<p>Теперь попробуй назвать каждое свойство вслух и записать его для множеств и логики по памяти.</p>'}
      <div class="actions">${misses.length?'<button class="btn" onclick="Laws.start(true)">Повторить ошибки</button>':''}<button class="btn" onclick="Laws.start()">Новая серия</button><a class="link" href="#laws">Все законы</a></div></section></div>`
    } else {
      const id=ids[step],l=list[id],pair=shuffle(l.variants)[0],logic=!!(step%2)
      // Не предлагаем общее свойство и его частный случай как конкурирующие ответы.
      const related={3:12,12:3,5:11,11:5,6:11}
      const choices=shuffle([id,...shuffle(list.map((_,i)=>i).filter(i=>i!==id && i!==related[id])).slice(0,3)])
      round.locked=false
      round.other=equation(pair,!logic)
      app.innerHTML=`<div class="narrow"><a href="#laws" class="link">К свойствам операций</a>
      <section class="sheet lawDrill"><div class="tag">Задание ${step+1} из ${ids.length} · ${logic?'Логика':'Множества'}</div>
      <h2>Какой закон записан?</h2><div class="paper eq">${math(equation(pair,logic))}</div>
      ${choices.map(i=>`<button class="answer" data-law="${i}" onclick="Laws.grade(${i})">${list[i].name}</button>`).join('')}
      <div id="lawFeed" aria-live="polite"></div></section></div>`
    }
    scrollTo(0,0)
  }
  function grade(i) {
    if(round.locked)return
    round.locked=true
    const id=round.ids[round.step++],ok=id===i
    if(!ok)round.misses.push(id)
    document.querySelectorAll('[data-law]').forEach(b=>{
      b.disabled=true
      if(+b.dataset.law===id)b.classList.add('yes')
      else if(+b.dataset.law===i)b.classList.add('no')
    })
    $('#lawFeed').innerHTML=`<div class="${ok?'notice':'note'}"><strong>${ok?'Верно!':'Правильный ответ —'} ${list[id].name}.</strong> ${list[id].cue}.
      ${ok?'':`<p>Сравни с выбранным свойством «${list[i].name}». ${list[i].cue}.</p>`}
      <p>Тот же закон в другой записи</p><div class="eq">${math(round.other)}</div></div>
      <div class="actions"><button class="btn" onclick="Laws.next()">${round.step===round.ids.length?'Итоги':'Дальше'}</button></div>`
    $('#lawFeed .btn').focus({preventScroll:true})
    $('#lawFeed').scrollIntoView({block:'nearest'})
  }
  return {page,pick,show,toggle,start,next,grade,badge,reference}
})()
