// Проверяем один конкретный шаг. Текст черновика не оценивается.
const PaperPractice = (() => {
  const edges = ['13','23','24','36','38','45','46','67','68','71','89','96']
  const letters = [...'abcdefghijkl']
  const vertices = [...'123456789']
  const bits = Array.from({length:16}, (_,i) => i.toString(2).padStart(4,'0'))
  const same = (v, wanted) => v.length === wanted.length && v.every(x => wanted.includes(x))
  const result = (ok, text) => ({ok, text})
  const matches = (wanted, good, retry) => v => {
    const ok = same(v,wanted)
    return result(ok, ok ? good : retry)
  }
  function tree(selected) {
    if (selected.length !== 4) return result(false, 'В остове должно остаться на одно ребро меньше, чем вершин. Сверь число оставшихся рёбер.')
    const reached = new Set('1')
    for (let i=0; i<8; i++) edges.forEach(([a,b],j) => {
      if (!selected.includes(letters[j]) && (reached.has(a)||reached.has(b))) {
        reached.add(a)
        reached.add(b)
      }
    })
    const missed = vertices.filter(v=>!reached.has(v))
    return missed.length ? result(false,'Из вершины 1 нельзя дойти до вершин из списка «'+missed.join(', ')+'». Верни одно из соединяющих рёбер.')
      : result(true,'Все 9 вершин связаны, осталось 8 рёбер. Это остов, даже если в образце удалены другие рёбра.')
  }
  function path(v) {
    for(let i=1;i<v.length;i++) {
      const pair = v[i-1]+v[i]
      if (!edges.includes(pair) && !edges.includes(v[i]+v[i-1])) return result(false,'Нет ребра между '+v[i-1]+' и '+v[i]+'. Вернись на шаг назад.')
    }
    return v.length === 9 ? result(true,'Все девять вершин пройдены один раз. Вершина 5 — лист, поэтому замкнуть цепь нельзя.')
      : result(false,'Пока пройдено '+v.length+' из 9 вершин. Продолжи по существующим рёбрам.')
  }
  function counter(v) {
    const [a,b,c,d]=[...v[0]].map(Number)
    const imp=(p,q)=>!p||q, nand=(p,q)=>!(p&&q)
    const l=Number(!(imp(imp(a,b),imp(!c,b))||nand(c||d,imp(a,d))))
    const r=Number(nand(nand(nand(!c,a),c!==a),imp(d===b,d&&b)))
    return result(l!==r, 'L = '+l+', R = '+r+'. '+(l!==r?'Различие на одном наборе опровергает тождество.':'Значения совпали. Одной такой строки недостаточно, попробуй другую.'))
  }
  const specs = {
    '18':['Чему равна остаточная функция при b = 0 и c = 1?', ['0','1','a','НЕ a'],
      matches(['a'],'Слева от штриха стоит 1, справа a. Получаем (НЕ a) → 0, то есть a.','Подставь b и c, оставив a свободной. Штрих отрицает И, а импликация в нуль отрицает своё основание.'),'one'],
    '1':['Какие рёбра уберёшь, чтобы получилось дерево?',letters,tree],
    '2':['Выбери все номера наборов из группы с a = 0 и b = 1 на карте Карно. Порядок битов abcd.', bits.map((_,i)=>String(i)),
      matches(['4','5','6','7'],'Наборы от 0100 до 0111 образуют четвёрку. Биты c и d меняются и исчезают при склеивании.','Первые два бита должны быть 01. Последние два могут принимать любые значения.')],
    '3a':['Пройди по всем вершинам ровно один раз. Нажимай номера по порядку.', vertices,path,'path'],
    '3b':['Закрашивать ли точку, если она принадлежит ровно двум из трёх множеств?', ['Да','Нет'],matches(['Да'],'Точка входит в объединение и не входит в тройное пересечение.','Убирают только общую часть сразу трёх множеств.'),'one'],
    '4':['Выбери все наборы abcd, для которых функция равна 1.',bits,v=>{
      for (const word of bits) {
        const [a,b,c,d]=[...word].map(Number)
        const x=+((!b||c)&&(a||b)), y=+(!d&&c), z=+(((!b&&!a)||c)&&(a||b))
        if (v.includes(word)!==Boolean(x||y||z)) return result(false,'Сверь '+word+'. Три слагаемых по порядку дают '+[x,y,z].join(', ')+'. Объедини их через ИЛИ.')
      }
      return result(true,'Найдены все девять единичных наборов. Для каждого запиши четыре буквы, ставя черту над буквами с нулевым битом.')
    }],
    '5':['Какие рёбра пересекают границу группы вершин 4 и 5?',letters,
      matches(['c','g'],'Рёбра 2–4 и 4–6 выходят наружу. Ребро 4–5 целиком внутри группы.','У нужного ребра ровно один конец лежит в группе. Не удаляй внутреннее ребро.')],
    '6':['Отметь все вершины нечётной степени.',vertices,
      matches(['4','5','6','8'],'Их степени равны 3, 1, 5 и 3. Заодно видно, что граф неоднородный.','Пройди по таблице концов. Каждое появление номера увеличивает степень на единицу.')],
    '7':['Выбери один набор abcd, на котором L и R различаются. Знак ∼ означает равнозначность.',bits,counter,'one'],
    '8':['Какие рёбра смежны с a в полном списке из 12 рёбер исходного графа G?',letters,
      matches(['b','d','e','j'],'С вершиной 1 связано j, а с 3 — b, d, e. На диагонали нуль.','Ищи рёбра, у которых есть конец 1 или 3. Само ребро a исключи.')],
    '9':['На каких парах ab первое произведение (a XOR b) · (a ↓ b) равно 1?', ['00','01','10','11','Ни на одной'],
      matches(['Ни на одной'],'Стрелка Пирса даёт 1 только на 00, но тогда XOR равен 0.','Для XOR нужны разные биты, для стрелки Пирса — два нуля. Проверь совместимость условий.')],
    '12':['Пусть A = {1}, B = C = {2}. Чему равны левая и правая части по порядку?', ['∅ и ∅','{(1, 2)} и ∅','∅ и {(1, 2)}','Обе равны {(1, 2)}'],
      matches(['{(1, 2)} и ∅'],'Правая часть пуста из-за разности одинаковых множеств. Это контрпример.','Сначала вычисли три разности. Произведение с пустым множеством пусто.'),'one'],
    '13':['Если на непустом множестве R совпадает с тождественным отношением I, какие свойства есть у R?', ['Рефлексивность','Симметричность','Асимметричность','Транзитивность'],
      matches(['Рефлексивность','Симметричность','Транзитивность'],'На непустом множестве все петли есть, каждая обратна себе. Строгое включение в первом критерии исключило бы этот пример.','Представь непустое множество с петлёй у каждой вершины. Вспомни, какое свойство запрещает петли.')],
    '14':['Отметь все пары (a, b) из списка, для которых a = b².', ['(0,16; −0,4)','(−0,2; 0,04)','(0; 0)','(0,16; 0,4)','(0,256; 0,16)','(0,04; −0,2)'],
      matches(['(0,16; −0,4)','(0; 0)','(0,16; 0,4)','(0,04; −0,2)'],'Это все четыре пары. Для обратного отношения поменяй координаты местами.','Возведи вторую координату в квадрат. Помни, что 0,16² = 0,0256.')]
  }
  function view(id) {
    const [prompt,options,,mode]=specs[id]
    return `<details class="tk-practice"><summary>Проверить себя <span aria-hidden="true">⌄</span></summary>
      <div class="tk-exercise"><p>${prompt}</p>
      <div class="tk-options" role="group" aria-label="${prompt}">${options.map(x=>`<button aria-pressed="false" data-value="${x}">${x}</button>`).join('')}</div>
      <div class="tk-prompt">${mode==='path'?'Выбери первую вершину':mode==='one'?'Выбери один вариант':'Можно выбрать несколько вариантов'}</div>
      <div class="tk-tools"><button class="btn tk-verify" disabled>Проверить</button><button class="tk-reset">Сбросить</button></div>
      <div class="tk-feedback" role="status"></div></div></details>`
  }
  function bind(node,id) {
    if (!node) return
    const [,,evaluate,mode]=specs[id]
    let selected=[]
    const verify=node.querySelector('.tk-verify'), message=node.querySelector('.tk-feedback')
    const update=()=>{
      node.querySelectorAll('[data-value]').forEach(b=>b.setAttribute('aria-pressed',selected.includes(b.dataset.value)))
      if (mode==='path') node.querySelector('.tk-prompt').textContent=selected.join(' → ')||'Выбери первую вершину'
      message.textContent=''
      verify.disabled=!selected.length
    }
    node.querySelector('.tk-options').onclick=e=>{
      const btn=e.target.closest('[data-value]')
      if (!btn) return
      const value=btn.dataset.value
      if (mode==='one') selected=[value]
      else if (selected.includes(value)) selected=mode==='path'?selected.slice(0,selected.indexOf(value)):selected.filter(x=>x!==value)
      else selected.push(value)
      update()
    }
    node.querySelector('.tk-reset').onclick=()=>{selected=[];update()}
    verify.onclick=()=>{
      const {ok,text}=evaluate(selected)
      message.dataset.correct=ok
      message.textContent=(ok?'Верно. ':'Пока не сходится. ')+text
    }
  }
  return {view,bind}
})()
