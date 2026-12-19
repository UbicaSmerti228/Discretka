// Общий конспект для интенсива, полного курса и образцов ответов.
const Usptu = (() => {
  function table(caption, headings, rows) {
    const stacked = rows.some(row=>row.some(v=>String(v).length>14))
    const cell = (tag, content, scope='') =>
      `<${tag}${scope}>${notationText(content)}</${tag}>`
    return `<div class="ug-table${stacked?' ug-stacked':''}" tabindex="0" role="region" aria-label="${esc(caption)}">
      <table><caption>${esc(caption)}</caption>
      <thead><tr>${headings.map(h=>cell('th',h,' scope="col"')).join('')}</tr></thead>
      <tbody>${rows.map(([key,...data])=>'<tr>'+cell('th',key,` scope="row" data-column="${esc(headings[0])}"`)+
        data.map((v,i)=>cell('td',v,` data-column="${esc(headings[i+1])}"`)).join('')+'</tr>').join('')}</tbody></table></div>`
  }

  const functions = [
    ['0','0'],['И','x ∧ y'],['Отрицание импликации','x ∧ ¬y'],['Первый аргумент','x'],
    ['Отрицание обратной импликации','¬x ∧ y'],['Второй аргумент','y'],['XOR','(¬x ∧ y) ∨ (x ∧ ¬y)'],['ИЛИ','x ∨ y'],
    ['Стрелка Пирса','¬(x ∨ y)'],['Равнозначность','(x ∧ y) ∨ (¬x ∧ ¬y)'],['Отрицание y','¬y'],['Обратная импликация','x ∨ ¬y'],
    ['Отрицание x','¬x'],['Импликация','¬x ∨ y'],['Штрих Шеффера','¬(x ∧ y)'],['1','1']
  ]
  function binaryRows() {
    return functions.map(([name,formula],i)=>{
      const vector = i.toString(2).padStart(4,'0')
      const [a,b,c,d] = [...vector].map(Number)
      const coefficients = [a,a^c,a^b,a^b^c^d]
      const polynomial = ['1','x','y','xy'].filter((_,j)=>coefficients[j]).join(' ⊕ ') || '0'
      return [vector,name,formula,polynomial]
    })
  }
  const bothBases = () =>
    table('Один аргумент · порядок 0, 1',['Вектор','Булев базис','Жегалкин'],[
      ['00','0','0'],['01','x','x'],['10','¬x','1 ⊕ x'],['11','1','1']
    ]) + table('Два аргумента · порядок 00, 01, 10, 11',
      ['Вектор','Функция','Булев базис','Жегалкин'],binaryRows())

  // У СДНФ со стр. 56 и карты со стр. 58 одинаковый набор единиц.
  const bits = n => n.toString(2).padStart(3,'0')
  const ones = [0,3,4,6]
  const terms = ['x','y','z']
  const block = (n,cnf) => [...bits(n)].map((v,i)=>
    (+v===Number(cnf)?'¬':'')+terms[i]).join(cnf?' ∨ ':' ∧ ')

  const examples = {
    3:()=>table('На множестве {1, 2, 3}',['Семейство','Проверка','Вывод'],[
      ['{{1,2}, {2,3}}','Все на месте, 2 дважды','Покрытие'],
      ['{{1}, {2}}','Части не пересекаются, 3 пропущен','Дизъюнктивный класс по конспекту'],
      ['{{1,2}, {3}}','Каждый ровно один раз','Разбиение']
    ]),
    6:()=>table('Матрица отношения «x делит y»',['x / y',1,2,3],[[1,1,1,1],[2,0,1,0],[3,0,0,1]]),
    8:()=>table('Проверка по клеткам',['Свойство','Условие','Что искать'],[
      ['Рефлексивность','xRx','Вся диагональ из единиц'],
      ['Антирефлексивность','Нет xRx','Вся диагональ из нулей'],
      ['Симметричность','xRy ⇒ yRx','Зеркальные клетки равны'],
      ['Асимметричность','xRy ⇒ нет yRx','Нет встречных единиц и петель'],
      ['Антисимметричность','xRy и yRx ⇒ x = y','Нет встречных единиц вне диагонали'],
      ['Транзитивность','xRy и yRz ⇒ xRz','Из единиц (x,y) и (y,z) следует единица (x,z)']
    ]),
    10:()=>table('Порядки на положительных целых',['Отношение','Строгое','Линейное'],[
      ['<','Да','Да'],['≤','Нет','Да'],['Делит','Нет','Нет, 2 и 3 несравнимы'],['Делит и не равно','Да','Нет']
    ]),
    11:()=>table('Формулы со стр. 15',['Обозначение','Как читать','Когда 1'],[
      ['x ∼ y','Равнозначность','При равных битах'],['x ∨ y','Дизъюнкция','Хотя бы один 1'],
      ['x ∧ y','Конъюнкция','Оба 1'],['x → y','Импликация','Везде, кроме 10'],
      ['x ← y','Обратная импликация','Везде, кроме 01'],['x ↓ y','Стрелка Пирса','Только 00'],
      ['x | y','Штрих Шеффера','Везде, кроме 11'],['x ⊕ y','XOR','При разных битах']
    ]),
    15:()=>table('Смежность вершин',['V',1,2,3],[[1,0,1,0],[2,1,0,1],[3,0,1,0]])+
      table('Смежность рёбер',['E','a','b'],[['a',0,1],['b',1,0]])+
      table('Инцидентность пути 1 → 2 → 3',['V / E','a','b'],[[1,'−1',0],[2,'+1','−1'],[3,0,'+1']]),
    22:()=>table('Как отличить два обхода',['Условие','Эйлеров','Гамильтонов'],[
      ['Что проходим один раз','Все рёбра','Все вершины'],
      ['Повтор вершин по пути','Разрешён','Только возврат в начало цикла'],
      ['Как доказать наличие цикла','Связность части с рёбрами и чётные степени','Предъявить цикл или применить достаточное условие']
    ]),
    24:()=>table('Путь A–B–C',['Раскраска','Обозначение','Минимум'],[
      ['Вершинная','χ(G)',2],['Рёберная','χ′(G)',2],['Тотальная','χ″(G)',3]
    ]),
    27:()=>table('Импликация',['x','y','¬x','¬x ∨ y'],[[0,0,1,1],[0,1,1,1],[1,0,0,0],[1,1,0,1]]),
    30:bothBases,32:bothBases,
    37:()=>table('Стр. 56 · две совершенные формы одной функции',['xyz','f','Блок СДНФ','Скобка СКНФ'],
      Array.from({length:8},(_,n)=>ones.includes(n)?[bits(n),1,block(n,false),'—']:[bits(n),0,'—',block(n,true)])),
    38:()=>table('Карта Карно · края соседствуют',['x / yz','00','01','11','10'],
      [0,1].map(x=>[x,...[0,1,3,2].map(yz=>Number(ones.includes(x*4+yz)))]))+
      table('Таблица Квайна · отметка означает покрытие',['Блок',...ones.map(bits)],
        ['–00','011','1–0'].map(mask=>[mask,...ones.map(n=>
          [...mask].every((v,i)=>v==='–'||v===bits(n)[i])?'✓':'·')])),
    41:()=>table('Как поставить плюс в таблице Поста',['Класс','Условие','Что проверить'],[
      ['T₀ · Σ₀','Сохраняет 0','Первый бит равен 0'],
      ['T₁ · Σ₁','Сохраняет 1','Последний бит равен 1'],
      ['S · Σ*','Самодвойственна','Противоположные наборы дают разные биты'],
      ['M · Σ≤','Монотонна','Нет падения при увеличении входа'],
      ['L · Σₗ','Линейна','Нет произведений разных переменных в полиноме Жегалкина']
    ]),
    42:()=>table('Полная система из трёх операций',['f','T₀','T₁','S','M','L'],[
      ['0','+','−','−','+','+'],['1','−','+','−','+','+'],['x → y','−','+','−','−','−']
    ])
  }
  const equations = {
    4:[String.raw`|X_1\times\cdots\times X_n|=\prod_{i=1}^{n}|X_i|`],
    5:[String.raw`a(R_2\circ R_1)c\iff\exists b\;(aR_1 b\land bR_2 c)`],
    19:[String.raw`N_{\text{меченых деревьев}}=n^{n-2}\quad(n\ge 2)`],
    21:[String.raw`r=\left\lceil D/2\right\rceil,\quad D\in\{2r,2r-1\}`],
    25:[String.raw`n-m+f=1+k`],
    26:[String.raw`|B^n|=2^n,\qquad |\{f:B^n\to B\}|=2^{2^n}`],
    34:[String.raw`f^*(x_1,\ldots,x_n)=\overline{f(\overline{x_1},\ldots,\overline{x_n})}`],
    35:[String.raw`f_{ij}=f(i,j,z),\qquad i,j\in\{0,1\}`,
        String.raw`f=\bar x\bar y f_{00}\lor\bar x y f_{01}\lor x\bar y f_{10}\lor xy f_{11}`],
    37:[String.raw`\begin{aligned}
      f={}&(x\lor y\lor\bar z)(x\lor\bar y\lor z)\\
         &\cdot(\bar x\lor y\lor\bar z)(\bar x\lor\bar y\lor\bar z)
    \end{aligned}`],
    38:[String.raw`f=\bar y\bar z\lor x\bar z\lor\bar x yz`],
    39:[String.raw`\Sigma\subseteq[\Sigma],\quad [[\Sigma]]=[\Sigma]`,
        String.raw`\Sigma\subseteq\Psi\Rightarrow [\Sigma]\subseteq[\Psi]`,
        String.raw`[\Sigma]=P_2,\quad\Sigma\subseteq[\Psi]\Rightarrow[\Psi]=P_2`]
  }
  // Схемы не используют общих id — одну тему можно открыть сразу в нескольких местах дня.
  const path = (d,accent=false) => `<path d="${d}" class="${accent?'ug-accent':''}"/>`
  const label = (x,y,s) => `<text x="${x}" y="${y}">${s}</text>`
  const dot = (x,y,s,accent=false) => `<circle cx="${x}" cy="${y}" r="12" class="${accent?'ug-accent':''}"/>` + label(x,y+5,s)
  const figure = (h,body,caption) =>
    `<figure class="ug-fig"><svg viewBox="0 0 340 ${h}" role="img" aria-label="${esc(caption)}">${body}</svg>
      <figcaption>${esc(caption)}</figcaption></figure>`
  function graph(points,edges,active=[]) {
    return edges.map(([a,b])=>path('M'+points[a].slice(0,2)+' L'+points[b].slice(0,2),active.includes(a)&&active.includes(b))).join('')+
      points.map(([x,y,name],i)=>dot(x,y,name,active.includes(i))).join('')
  }
  const diagrams = {
    5:()=>figure(116,path('M40 30H160 M150 24L160 30 150 36 M180 30H300 M290 24L300 30 290 36',true)+
      path('M40 85H160 M150 79L160 85 150 91 M180 85L300 32 M288 30L300 32 294 42')+
      dot(30,30,1,true)+dot(30,85,2)+dot(170,30,'а',true)+dot(170,85,'б')+dot(311,30,'с',true)+
      label(98,20,'R₁')+label(240,20,'R₂'),'Через а получаем пару (1, с), через б — пару (2, с).'),
    6:()=>figure(175,path('M72 12V145H285 M66 21L72 12 78 21 M276 139L285 145 276 151')+
      label(298,150,'x')+label(54,16,'y')+[1,2,3].map(i=>label(72+i*56,166,i)+label(52,150-i*40,i)).join('')+
      [[1,1],[1,2],[1,3],[2,2],[3,3]].map(([x,y])=>`<circle cx="${72+x*56}" cy="${145-y*40}" r="5" class="ug-accent"/>`).join(''),
      'Пять точек соответствуют пяти единицам матрицы. Первая координата идёт вправо, вторая вверх.'),
    16:()=>figure(150,graph([[32,30,3],[125,30,2],[32,110,4],[125,110,1]],[[0,1],[0,2],[0,3],[2,3]],[0,1])+
      path('M150 70H192 M184 63L192 70 184 77',true)+
      graph([[220,30,'v'],[220,110,4],[310,110,1]],[[0,1],[0,2],[1,2]],[0])+
      label(78,141,'До')+label(264,141,'После'),
      'Стягивание 32. Вершины 3 и 2 стали одной вершиной v. Остался треугольник.'),
    18:()=>figure(120,graph([[30,22,1],[30,98,2],[170,60,3],[310,22,4],[310,98,5]],[[0,1],[0,2],[1,2],[2,3],[2,4],[3,4]],[2]),
      'После удаления вершины 3 остаются две компоненты. Любое одиночное ребро можно обойти.'),
    19:()=>figure(160,graph([[170,18,1],[90,78,2],[250,78,3],[50,140,4],[130,140,5],[210,140,6],[290,140,7]],[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]],[0,1,3]),
      'Корень 1 на глубине 0. От него до листа 4 два ребра. У этого бинарного дерева три яруса и высота 2.'),
    25:()=>{
      const ring=(x,r)=>Array.from({length:5},(_,i)=>{
        const angle=i*2*Math.PI/5
        return [x+r*Math.sin(angle),86-r*Math.cos(angle)]
      })
      const outer=ring(80,67),inner=ring(80,34),minor=ring(260,67)
      const pentagon=(points,step)=>points.map((p,i)=>path('M'+p+' L'+points[(i+step)%5])).join('')
      return figure(184,pentagon(outer,1)+pentagon(inner,2)+pentagon(minor,1)+pentagon(minor,2)+
        outer.map((p,i)=>path('M'+p+' L'+inner[i],true)).join('')+path('M157 85H183 M176 78L183 85 176 92',true)+
        [...outer,...inner,...minor].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join('')+
        label(80,176,'Петерсен')+label(260,176,'K₅'),'Стягиваем пять спиц. Каждая пара концов превращается в одну вершину K₅.')
    },
    28:()=>figure(170,
      path('M170 20L90 82 M90 82L42 148 M250 82L202 148')+
      path('M170 20L250 82 M90 82L138 148 M250 82L298 148',true)+
      label(118,44,0)+label(222,44,1)+label(53,110,0)+label(128,110,1)+label(212,110,0)+label(288,110,1)+
      dot(170,20,'x')+dot(90,82,'y')+dot(250,82,'y',true)+
      [42,138,202,298].map((x,i)=>dot(x,148,i%2,i%2===1)).join(''),
      'Дерево для F. Путь 1, затем 0 приводит к листу 0. На обоих поддеревьях результат равен y.')+
      figure(130,path('M54 35H133 M54 91H133 M201 63H290 M281 56L290 63 281 70',true)+
        '<rect x="133" y="18" width="68" height="90" rx="8"/>'+
        label(35,40,'x')+label(35,96,'y')+label(167,68,'&amp;')+label(304,68,'F'),
        'Чтение схемы на примере И. На двух входах x и y, на выходе F = x ∧ y.')
  }

  function source(n) {
    const {pages} = usptuTopics[n]
    return pages ? 'УГНТУ · стр. '+pages : 'Билет № 3А · дополнение'
  }
  function brief(l) {
    return `<details class="ug-brief" data-gl-lesson="${l.n}" open>
      <summary>${icon('mic',18)}<strong>Ответ на зачёте</strong><span>${source(l.n)}</span></summary>
      <p>${notationText(l.brief)}</p></details>`
  }
  function detail(n) {
    const {title,text,note,check} = usptuTopics[n]
    const eq = equations[n]?.map(tex=>`<div class="eq">${math(tex)}</div>`).join('') || ''
    return `<div class="ug-detail" data-gl-lesson="${n}">
      <h3>${esc(title)}</h3>
      ${text.map(t=>`<p>${notationText(t)}</p>`).join('')}
      ${diagrams[n]?.()||''}${examples[n]?.()||''}
      ${eq?`<div class="ug-eq">${eq}</div>`:''}
      ${note?`<div class="ug-note"><b>Уточнение к конспекту</b><p>${notationText(note)}</p></div>`:''}
      <div class="ug-check"><b>Проверь, что понял</b>
        <p>${notationText(check[0])}</p>
        <details><summary>Сверить ответ</summary><p>${notationText(check[1])}</p></details>
      </div>
    </div>`
  }
  function supplement(n) {
    return `<details class="ug-more"><summary>По конспекту · ${source(n)}</summary>${detail(n)}</details>`
  }
  function searchText(n) {
    const {title,text,note,check} = usptuTopics[n]
    return [title,...text,note,...check,source(n)].join(' ')
  }
  return {brief,detail,supplement,source,searchText}
})()
