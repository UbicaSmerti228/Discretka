const Express = (() => {
  const days = [
    {
      "title": "Множества и отношения",
      "intro": "Запиши одно отношение тремя способами — парами, таблицей и стрелками. Разберись, чем эквивалентность отличается от порядка и когда соответствие задаёт функцию.",
      "warm": [
        "Выпиши все подмножества {а, б}. Чем элемент отличается от подмножества?",
        "Подмножества — ∅, {а}, {б}, {а, б}. Буква а — элемент. Множество {а} — подмножество. Запиши это как а ∈ {а, б} и {а} ⊆ {а, б}."
      ],
      "blocks": [
        {
          "from": 1,
          "to": 4,
          "min": 50,
          "name": "Множества",
          "ask": "Пусть A = {1,2}, B = {2,3}. Выпиши A ∖ B, A × B и все подмножества A.",
          "hint": "Выбирай каждый элемент независимо. В упорядоченной паре важна позиция.",
          "answer": "A ∖ B = {1}, потому что 2 входит и в B. A × B = {(1,2), (1,3), (2,2), (2,3)}. Подмножества A — ∅, {1}, {2}, {1,2}. Пара (2,2) допустима, поскольку 2 входит в оба множества."
        },
        {
          "from": 5,
          "to": 8,
          "min": 65,
          "name": "Пары и свойства",
          "ask": "На {1,2,3} даны пары (1,2), (2,3). Что добавить для транзитивности? Будет ли отношение симметричным?",
          "hint": "Для каждой цепочки x → y → z проверь наличие стрелки x → z.",
          "answer": "Добавь (1,3), чтобы замкнуть путь из двух шагов. Симметрии нет, ведь у (1,2) нет обратной пары (2,1)."
        },
        {
          "from": 9,
          "to": 12,
          "min": 65,
          "name": "Классы, порядок и функции",
          "ask": "Разбей числа от 0 до 5 по чётности. Является ли отображение числа в остаток от деления на 2 биекцией на {0,1}?",
          "hint": "Сгруппируй входы, которые дают один и тот же остаток.",
          "answer": "Классы {0,2,4} и {1,3,5}. Оба остатка достигаются, значит есть сюръекция. 0 и 2 имеют один образ, поэтому нет инъекции и биекции."
        }
      ],
      "practice": [
        "3b",
        "14",
        "13",
        "12"
      ],
      "practiceMin": 30,
      "final": [
        "Без конспекта назови три свойства эквивалентности. Нарисуй отношение ≤ на {1,2,3} и объясни, почему это порядок.",
        "Рефлексивность, симметричность, транзитивность. У ≤ есть все петли и стрелки 1→2, 1→3, 2→3. Оно антисимметрично и транзитивно. Любые два элемента сравнимы."
      ]
    },
    {
      "title": "Графы",
      "intro": "Начни с рисунка. Сначала посчитай степени, затем проверь связность. Для Эйлера следи за рёбрами, для Гамильтона — за вершинами.",
      "warm": [
        "Назови три свойства эквивалентности. Чем инъекция отличается от сюръекции?",
        "Рефлексивность, симметричность, транзитивность. При инъекции разные входы дают разные выходы. При сюръекции у каждого элемента целевого множества есть хотя бы один прообраз."
      ],
      "blocks": [
        {
          "from": 13,
          "to": 16,
          "min": 55,
          "name": "Как читать граф",
          "ask": "Нарисуй квадрат ABCD с диагональю AC. Найди степени, число рёбер и дополнение.",
          "hint": "Считай концы рёбер у каждой вершины. В дополнении оставь отсутствующие пары.",
          "answer": "Степени по порядку 3, 2, 3, 2. Сумма 10 даёт 5 рёбер. Из шести возможных пар отсутствует только BD. Это единственное ребро дополнения."
        },
        {
          "from": 17,
          "to": 21,
          "min": 65,
          "name": "Связность и деревья",
          "ask": "В квадрате ABCD с диагональю AC оставь только AB, BC, CD. Найди центр, радиус и диаметр полученного дерева. Сколько рёбер удалено?",
          "hint": "Для каждой вершины посчитай расстояние до самой дальней. Сравни четыре числа.",
          "answer": "Это путь A–B–C–D. Максимальные расстояния от вершин равны 3,2,2,3. Центр образуют B и C, радиус 2, диаметр 3. Удалили 5 − (4 − 1) = 2 ребра."
        },
        {
          "from": 22,
          "to": 25,
          "min": 60,
          "name": "Обходы, раскраска и планарность",
          "ask": "В квадрате ABCD с диагональю AC построй эйлерову цепь и гамильтонов цикл. Сколькими цветами раскрасишь вершины?",
          "hint": "Начни в вершине нечётной степени. Для второго обхода попробуй пройти по периметру.",
          "answer": "A–B–C–D–A–C проходит все пять рёбер. A–B–C–D–A обходит вершины. Треугольник ABC требует трёх цветов, D можно покрасить как B."
        }
      ],
      "practice": [
        "6",
        "1",
        "3a",
        "5",
        "8"
      ],
      "practiceMin": 50,
      "final": [
        "Может ли дерево с четырьмя вершинами иметь эйлеров цикл? А открытую эйлерову цепь?",
        "Цикла нет, у дерева есть листья степени 1. Открытая цепь есть у пути с двумя листьями. У звезды с тремя листьями четыре нечётные вершины, обход невозможен."
      ]
    },
    {
      "title": "Булевы функции",
      "intro": "Выпиши на бумаге строки 00, 01, 10, 11. Проверяй на них каждое преобразование с двумя переменными.",
      "warm": [
        "Чем эйлерова цепь отличается от гамильтоновой? Построй остов треугольника.",
        "Первая использует каждое ребро один раз, вторая посещает каждую вершину один раз. Чтобы получить остов треугольника, удали любую сторону."
      ],
      "blocks": [
        {
          "from": 26,
          "to": 31,
          "min": 75,
          "name": "Операции и законы",
          "ask": "Выпиши векторы для XOR, импликации, штриха Шеффера и стрелки Пирса. Почему (x ⊕ y) ∧ (x ↓ y) всегда равно 0?",
          "hint": "Проверь, при каких входах стрелка Пирса даёт единицу. В билетах штрих Шеффера записан как |, в уроках встречается ↑.",
          "answer": "В порядке 00, 01, 10, 11 получаем 0110, 1101, 1110, 1000. Стрелка Пирса даёт 1 только на 00, где XOR равен 0. Это первый шаг в билете № 9."
        },
        {
          "from": 32,
          "to": 35,
          "min": 55,
          "name": "Жегалкин, двойственность и разложение",
          "ask": "Представь x ∨ y полиномом Жегалкина. Что меняется на строке 11, если ограничиться x ⊕ y?",
          "hint": "Сравни векторы ИЛИ и XOR. Подбери слагаемое, равное единице только там, где они различаются.",
          "answer": "На 11 сумма по модулю 2 равна 0 вместо 1. Добавь по модулю 2 произведение xy. Оно меняет только эту строку. Итого x ⊕ y ⊕ xy."
        },
        {
          "from": 36,
          "to": 38,
          "min": 70,
          "name": "Нормальные формы и минимизация",
          "ask": "Для вектора 0011 в порядке 00, 01, 10, 11 построй СДНФ и СКНФ, затем упрости функцию.",
          "hint": "В СДНФ ищи единичные строки, в СКНФ — нулевые. Проследи за знаком каждой переменной.",
          "answer": "Единицы 10 и 11 дают (x ∧ ¬y) ∨ (x ∧ y). Нули 00 и 01 дают (x ∨ y) ∧ (x ∨ ¬y). Обе формы равны x, поскольку значение не зависит от y."
        }
      ],
      "practice": [
        "18",
        "9",
        "4",
        "2",
        "7"
      ],
      "practiceMin": 50,
      "final": [
        "Построй обе совершенные формы для XOR. Объясни, откуда берутся отрицания.",
        "СДНФ равна (¬x ∧ y) ∨ (x ∧ ¬y). СКНФ равна (x ∨ y) ∧ (¬x ∨ ¬y). В первой каждый член должен дать 1 на своей строке, во второй каждая скобка должна дать 0."
      ]
    },
    {
      "title": "Теорема Поста и зачёт",
      "intro": "Научись проверять полноту системы по пяти классам Поста. Затем реши два учебных варианта и один билет с фото без конспекта.",
      "warm": [
        "Выпиши векторы XOR и И в порядке 00, 01, 10, 11. Представь ИЛИ полиномом Жегалкина.",
        "Получается 0110 и 0001. Для ИЛИ имеем x ⊕ y ⊕ xy. На входе 11 произведение добавляет недостающую единицу."
      ],
      "blocks": [
        {
          "from": 39,
          "to": 40,
          "min": 45,
          "name": "Как выразить базис",
          "ask": "Построй НЕ, И и ИЛИ только через штрих Шеффера ↑.",
          "hint": "Сначала подай одну переменную на оба входа. Потом используй закон де Моргана.",
          "answer": "x ↑ x = ¬x. Если t = x ↑ y, то t ↑ t = xy. По де Моргану (x ↑ x) ↑ (y ↑ y) = x ∨ y. Значит, одного штриха хватает для полного базиса."
        },
        {
          "from": 41,
          "to": 42,
          "min": 55,
          "name": "Пять проверок Поста",
          "ask": "Докажи полноту {¬, ∧}. Укажи для каждого класса операцию, которая в него не входит.",
          "hint": "Проверь значения на всех нулях и всех единицах, противоположные наборы, монотонность и степень полинома.",
          "answer": "Отрицание меняет 0 на 1 и 1 на 0, поэтому не входит в T₀ и T₁. Оно нарушает монотонность (M), так как 0 < 1, но ¬0 > ¬1. Конъюнкция не входит в S, поскольку на противоположных наборах 01 и 10 оба ответа равны 0. Она не входит и в L, поскольку полином xy имеет степень 2. Для каждого класса нашли функцию вне него, значит система полна."
        }
      ],
      "practice": [],
      "practiceMin": 90,
      "final": [
        "Полна ли система {∧, ∨}? Достаточно одного аргумента.",
        "Нет. Обе функции монотонны, суперпозиция останется монотонной. Отрицание так получить нельзя. Для неполноты достаточно одного общего класса Поста."
      ]
    }
  ]
  // Авторские задания. Первые два поля — номера уроков, а не билетов.
  const variants = [
    [2,32,'Проверь, задают ли один и тот же граф рёбра 12, 23, 34, 41 и рёбра AC, CB, BD, DA с точностью до переименования.',
      'Оба графа — циклы длины 4. Подставь 1→A, 2→C, 3→B, 4→D. Все четыре ребра перейдут в рёбра второго графа, а обе отсутствующие диагонали останутся отсутствующими. Это изоморфизм.'],
    [10,26,'В графе на вершинах 1, 2, 3, 4, 5 есть рёбра 12, 23, 34, 45, 51, 13. Сколько цветов нужно для вершин?',
      'Треугольник 123 требует трёх цветов. По порядку вершин подойдут красный, синий, зелёный, красный, синий. Концы каждого ребра различаются, значит минимум равен трём.'],
    [12,34,'У связного плоского графа 6 вершин и 9 рёбер. Сколько у него ограниченных граней?',
      'По формуле Эйлера 6 − 9 + f = 2, поэтому f = 5. В это число входит одна внешняя грань. Остаются 4 ограниченные грани.'],
    [14,31,'На {1, 2, 3, 6} задай отношение «x делит y» списком пар. Линейный ли это порядок?',
      'Пары (1,1), (1,2), (1,3), (1,6), (2,2), (2,6), (3,3), (3,6), (6,6). Это частичный порядок. Числа 2 и 3 несравнимы, поэтому он не линейный.'],
    [16,27,'Даны A = {0, 1, 2}, B = {1, 2, 3}, C = {2, 3}. Найди (A ∪ B) ∖ C и сравни с (A ∖ C) ∪ (B ∖ C). Верно ли равенство всегда?',
      'Слева исключаем 2 и 3, остаётся {0, 1}. Справа объединяем {0, 1} и {1}. В обоих случаях элемент должен быть в A или B и одновременно вне C. Это доказывает равенство для любых множеств.'],
    [20,36,'Для функции f(x,y) с вектором 1010 в порядке 00, 01, 10, 11 найди фиктивную переменную и запиши двойственную функцию.',
      'При фиксированном y изменение x не влияет на ответ. Значит x фиктивна, а f = ¬y. По определению f*(x,y) = ¬f(¬x,¬y) = ¬y, функция самодвойственна.'],
    [24,42,'Пусть f переводит каждое число из {−2, −1, 0, 1, 2} в его квадрат в {0, 1, 4}. Есть ли обратная функция? Как сузить область определения для биекции?',
      'Все три значения достигаются, но у 1 и 4 по два прообраза. Обратное отношение не является функцией. Оставь входы 0, 1, 2. Получится биекция с обратной функцией извлечения квадратного корня.'],
    [25,33,'Построй полином Жегалкина для x → y и проверь его на всех четырёх входах.',
      'Импликация равна нулю только на 10. Индикатор этой строки равен x(1 ⊕ y). Отрицаем его и раскрываем скобки. Получаем 1 ⊕ x ⊕ xy с вектором 1101 в порядке 00, 01, 10, 11.'],
    [1,28,'Найди дополнение простого графа на четырёх вершинах с рёбрами 12, 23, 34. Связно ли оно?',
      'Из шести пар исключаем три данных ребра. Остаются 13, 14, 24. Путь 3–1–4–2 содержит все вершины, поэтому дополнение связно.'],
    [3,30,'Даны рёбра 12, 23, 31, 34, 45. Найди все мосты и точки сочленения.',
      'Рёбра 34 и 45 — мосты. Каждое отсекает часть графа. На треугольнике всегда есть обходной путь. Удаление вершины 3 или 4 увеличивает число компонент. Других точек сочленения нет.'],
    [4,29,'В дереве на 7 вершинах одна вершина степени 3, а остальные имеют степень 1 или 2. Сколько листьев?',
      'У дерева 6 рёбер, значит сумма степеней 12. Если листьев k, то 3 + k + 2(6 − k) = 12. Отсюда k = 3.'],
    [5,35,'В связном графе 8 вершин и 12 рёбер. Сколько рёбер можно удалить, сохранив связность? Любой ли набор такого размера подойдёт?',
      'Остов содержит 7 рёбер, значит можно удалить 5. Произвольный выбор не гарантирует связность. Сначала выдели остов и удали только рёбра вне него.'],
    [6,37,'Для пути 1–2–3–4–5–6 выпиши эксцентриситеты, центр, радиус и диаметр.',
      'Самая дальняя вершина всегда один из концов. Эксцентриситеты по порядку равны 5, 4, 3, 3, 4, 5. Минимум 3 достигается в вершинах 3 и 4. Это центр. Радиус 3, диаметр 5.'],
    [7,38,'В полном двудольном графе с долями размера 2 и 3 возможен ли эйлеров цикл? А открытая эйлерова цепь?',
      'В первой доле степени 3 и 3, во второй — 2, 2, 2. Граф связен. Ровно две нечётные вершины, поэтому цикла нет, а открытая цепь есть. Для долей {a,b} и {1,2,3} подходит a–1–b–2–a–3–b.'],
    [8,39,'Проверь, есть ли гамильтонова цепь в звезде с центром O и тремя листьями. Обоснуй ответ.',
      'Лист может быть только концом простой цепи, поскольку из него ведёт одно ребро. У цепи всего два конца, а листьев три. Посетить все вершины без повтора невозможно.'],
    [9,40,'На {0, 1, 2} заданы пары (0,1), (1,2), (2,0). Запиши матрицу отношения и его обратное отношение.',
      'В порядке 0, 1, 2 строки равны 010, 001, 100. Транспонирование меняет координаты местами. Получаем (1,0), (2,1), (0,2).'],
    [11,41,'Упрости (x ∨ y) ∧ (¬x ∨ y) и определи число единичных строк таблицы при двух переменных.',
      'Вынеси y за скобки по дистрибутивности. Получится y ∨ (x ∧ ¬x) = y. Единицы на 01 и 11, всего две строки.'],
    [13,21,'Разбей целые числа от −3 до 3 по равным остаткам при делении на 3. В какой класс попадает −1?',
      'Классы по остаткам 0, 1, 2 равны {−3,0,3}, {−2,1}, {−1,2}. Число −1 имеет остаток 2, так как −1 = 3·(−1) + 2.'],
    [15,22,'Известно, что f(0,y) = y и f(1,y) = ¬y. Восстанови функцию разложением по x и назови операцию.',
      'При x = 0 нужен первый случай, при x = 1 второй. Получаем (¬x ∧ y) ∨ (x ∧ ¬y). Это XOR, или неравнозначность.'],
    [17,23,'Полна ли система {⊕, 1, ∧}? Обоснуй через известный базис.',
      'Да. Выразим отрицание как 1 ⊕ x. Вместе с конъюнкцией это даёт дизъюнкцию по закону де Моргана. Теперь доступны все операции полного булева базиса.'],
    [18,19,'Для вектора 0111 в порядке 00, 01, 10, 11 запиши СДНФ и СКНФ. Упрости ответ.',
      'Единичные строки дают (¬x ∧ y) ∨ (x ∧ ¬y) ∨ (x ∧ y). Единственная нулевая строка 00 даёт одну скобку СКНФ (x ∨ y). Это и есть упрощённая функция.']
  ]
  function training() {
    const photographed = new Set(examPapers.tickets.flatMap(t=>t.lessons))
    const extra = L.filter(l=>!photographed.has(l.n))
    return `<section class="xp-extra" data-place="variants">
      <h2>Вся программа · 21 учебный вариант</h2>
      <p>Это тренировочные задания, составленные по программе. В ${examPapers.tickets.length} билетах с фото среди устных вопросов отсутствуют ${extra.length} тем. Они отмечены ниже. Пройди сначала эти варианты.</p>
      ${fold('Какие темы добавить к билетам с фото?',extra.map(lessonLink).join(''))}
      <p id="xp-total" role="status"></p>
      <button class="btn" id="xp-random">Выбрать вариант</button>
      <div class="xp-list">${variants.map(([x,y,q,a],i)=>{
        const pair = [lesson(x),lesson(y)]
        const missing = pair.some(l=>!photographed.has(l.n))
        return `<details class="xp-topic xp-ticket xp-variant" data-extra="${missing}">
          <summary><span>Тренировка ${num(i+1)} · Темы ${x} и ${y}${missing?'<em>Дополнительные темы</em>':''}</span></summary>
          <div class="xp-read">
            ${pair.map((l,j)=>`<p><b>${j+1}. Устно.</b> ${notationText(l.topic)}</p>
              ${fold('Образец ответа',`<div data-model="${l.n}"></div>`+lessonLink(l))}`).join('')}
            <p><b>3. Письменно.</b> ${notationText(q)}</p>${solution(a)}
            ${mark('variant'+i,'Ответил самостоятельно')}
          </div></details>`
      }).join('')}</div>
    </section>`
  }
  function selectVariant() {
    const all = [...app.querySelectorAll('.xp-variant')]
    const fresh = all.filter(v=>!v.querySelector('input').checked && !v.open)
    const priority = fresh.filter(v=>v.dataset.extra==='true')
    const pick = shuffle(priority.length?priority:fresh.length?fresh:all)[0]
    all.forEach(v=>v.open=v===pick)
    pick.querySelectorAll('details').forEach(v=>v.open=false)
    pick.querySelector('summary').focus()
    pick.scrollIntoView({block:'start'})
  }
  function countVariants() {
    const count = app.querySelectorAll('.xp-variant input:checked').length
    $('#xp-total').textContent = 'Пройдено учебных вариантов — '+count+' из '+variants.length
  }
  const captions = ['Множества','Графы','Логика','Зачёт']
  const pictures = ['sets','graph','logic','hero']
  const labels = {
    1:'Построить остов', 2:'Минимизировать ДНФ', '3a':'Найти обходы графа',
    '3b':'Проверить равенство множеств', 4:'Построить СДНФ', 5:'Найти разрез',
    6:'Вычислить степени вершин', 7:'Сравнить формулы', 8:'Записать матрицу смежности рёбер',
    9:'Упростить формулу', 12:'Проверить тождество с произведениями',
    13:'Доказать свойства отношения', 14:'Построить обратное отношение',
    18:'Разложить функцию по b и c в ДНФ'
  }
  const ticket = id => examPapers.tickets.find(t => t.id === id)
  const state = () => S.express ||= {day:1, marks:{}, papers:[]}
  const topics = day => L.slice(day.blocks[0].from-1,day.blocks.at(-1).to)
  const duration = day => {
    const min = 30 + day.blocks.reduce((sum,b)=>sum+b.min,0) + day.practiceMin + (day.practice.length?0:20)
    return Math.floor(min/60)+' ч'+(min%60?' '+min%60+' мин':'')
  }
  const fold = (label,html) => `<details><summary>${label}</summary>${html}</details>`
  const mark = (id, label) => `<label class="xp-mark"><input type="checkbox" data-mark="${id}" ${state().marks[id]?'checked':''}>${label}</label>`
  const title = (name,min) => `<div class="xp-title"><h2>${name}</h2><span>${min} мин</span></div>`
  const solution = text => fold('Сверить ответ',`<p class="xp-solution">${notationText(text)}</p>`)
  const glossary = [
    [['∈ и ⊆','3 ∈ A означает, что 3 — элемент A. Запись {3} ⊆ A означает, что все элементы множества {3} входят в A.'],
      ['∪, ∩, ∖','Объединение берёт всё из двух множеств, пересечение оставляет общее, A ∖ B оставляет элементы A вне B.'],
      ['× и →','A × B содержит все пары (x,y) с x из A и y из B. У функции f: A → B каждому входу из A соответствует ровно один выход из B.']],
    [['G = (V, E)','V — множество вершин, E — множество рёбер. Обычно n обозначает число вершин, m — число рёбер.'],
      ['Степень и расстояние','Степень считает концы рёбер в вершине. Расстояние считает рёбра в кратчайшем пути.'],
      ['Эйлер и Гамильтон','Для Эйлера отмечай пройденные рёбра, для Гамильтона — посещённые вершины. В цикле вернись к старту.']],
    [['Черта сверху, ∧, ∨','Черта меняет 0 на 1 и 1 на 0. И требует двух единиц, ИЛИ — хотя бы одной. Записи xy и x ∧ y равносильны.'],
      ['⊕ и ↔','XOR (неравнозначность) даёт 1 на разных битах. Равнозначность даёт 1 на одинаковых битах.'],
      ['→, | и ↓','Импликация равна 0 только на 10. Штрих Шеффера | отрицает И. Стрелка Пирса ↓ отрицает ИЛИ.'],
      ['Как читать 0110','Для двух переменных идём по входам 00, 01, 10, 11. Цифры вектора — ответы функции на этих входах. Здесь единицы на 01 и 10.']],
    [['T₀ и T₁','Проверь крайние строки таблицы. T₀ требует нуль на всех нулях. T₁ требует единицу на всех единицах.'],
      ['S и M','Для S ответы на противоположных наборах должны быть противоположны. Для M при замене нулей на единицы ответ не должен уменьшаться.'],
      ['L и критерий Поста','В упрощённом полиноме Жегалкина линейной функции нет произведений разных переменных. Для полноты системы нужен хотя бы один выход из каждого из пяти классов.']]
  ]
  // Тексты, схемы и задания берём из тех же источников, что и полный курс.
  const lessonLink = l => `<button class="link xp-tolesson" data-open-topic="${l.n}">№ ${l.n} · ${l.title}</button>`
  function vocabulary(n) {
    const group = n <= 12 ? [0,2,9,10] : n <= 25 ? [14,15,16,18] : [20,21,22,23,24,25,30]
    const ids = new Set([...symbols.flatMap((s,i)=>s[3]===n?[i]:[]), ...group])
    const list = [...ids].map(i=>{
      const [sym,name,text] = symbols[i]
      return `<div><dt>${notationText(sym)} · ${esc(name)}</dt><dd>${notationText(text)}</dd></div>`
    }).join('')
    return fold('Как читать обозначения',`<dl class="xp-terms">${list}</dl>`)
  }
  function guided(l) {
    const [example,question,reply] = expressNotes[l.n]
    const matches = examPapers.tickets.filter(t=>t.lessons.includes(l.n))
    const section = (name,body) =>
      `<details class="ug-unit"><summary>${name}</summary><div>${body}</div></details>`
    return `<p class="ug-question">${notationText(l.topic)}</p>
      <div class="theory-pair">
        ${Theory.picker(true)}
        ${Theory.source(l.n)}
        <div class="guide-only">${Usptu.brief(l)}
      <div class="ug-units">
        ${section(l.n===40?'Базисы · билет № 3А':'Теория УГНТУ',
          `<div data-ug-topic="${l.n}"></div>${Laws.reference(l.n)}${vocabulary(l.n)}`)}
        ${section('Простыми словами',`
          <p>${notationText(l.intro)}</p>
          <div class="xp-example"><b>На примере</b><p>${notationText(example)}</p></div>
          ${l.steps.map((s,i)=>`<div class="para"><span>${i+1}</span><p>${notationText(s)}</p></div>`).join('')}
          <div class="formula">${notationText(l.formula)}</div>`)}
        ${section('Схема по шагам',`<div class="xp-show"><div class="xp-stage" data-stage="${l.n}"></div></div>`)}
        ${section('Как записать в тетради',`
          <ol>${l.example.map(e=>'<li>'+notationText(e)+'</li>').join('')}</ol>
          <div data-equation="${l.n}"></div>`)}
        ${section('Частая ошибка',`<p class="xp-trap">${notationText(l.pitfall)}</p>`)}
      </div></div></div>
      <div class="ug-units">
        ${section('Попробуй сам',`<div class="xp-try" data-lab="${l.n}"></div>`)}
      </div>
      <div class="xp-say"><div class="guide-only"><b>${icon('mic',18)} Ответь без подсказки</b>
        <p>${notationText(question)}</p>${solution(reply)}
        ${fold('Пример для устного ответа',`<p>${notationText(l.eg)}</p>`)}
        </div><div class="original-only">Закрой конспект и объясни тему вслух. Назови определение и приведи пример.</div>
        ${mark('oral'+l.n,'Могу объяснить своими словами')}</div>
      ${matches.map(t=>fold('Билет № '+t.number+' · вопрос с фото',`<div class="tk" data-oral="${t.id}" data-question="${t.lessons.indexOf(l.n)}"></div>`)).join('')}
      <h3>Проверь себя</h3>`
  }

  const jump = (node, focus=node) => {
    if (!focus.hasAttribute('tabindex') && !focus.matches('summary,button')) focus.tabIndex=-1
    focus.focus({preventScroll:true})
    node.scrollIntoView({block:'start'})
  }
  function openTopic(n,taskId) {
    const node=app.querySelector('[data-topic="'+n+'"]')
    if (!node) return
    const group=node.closest('.xp-archive')
    if (group) group.open=true
    node.open=true
    prepare(node)
    const target=taskId && node.querySelector('[data-id="'+taskId+'"]')
    if (target) jump(target)
    else jump(node,node.querySelector('summary'))
  }
  function prepare(node) {
    if (node.dataset.ready) return
    const n=+node.dataset.topic
    node.querySelector('[data-ug-topic]').innerHTML=Usptu.detail(n)
    step(n)
    node.querySelector('[data-equation]').innerHTML=notation(n)
    node.dataset.ready='true'
  }
  function directory(day,d) {
    const rows = day.blocks.map(b=>`<optgroup label="${b.name}">${L.slice(b.from-1,b.to).map(l=>
      `<option value="${l.n}">${num(l.n)} · ${l.title}</option>`).join('')}
      <option value="paper${b.from}">Задача на бумаге · ${b.name}</option></optgroup>`).join('')
    return `<div class="xp-toolbar">
      <select aria-label="Содержание дня">
        <option value="">Содержание дня</option>
        <option value="start">Разминка</option>${rows}
        <option value="speak">Пять вопросов вслух</option>
        <option value="tasks">${d===4?'Репетиция зачёта':'Задачи из билетов'}</option>
        ${day.practice.map(id=>`<option value="ticket${id}">№ ${ticket(id).number} · ${labels[id]}</option>`).join('')}
        ${d===4?'<option value="variants">21 учебный вариант</option><option value="archive">Уроки дней 1–3</option>':''}
        <option value="mistakes">Работа над ошибками</option>
        <option value="final">Проверка дня</option>
      </select>
      <button class="btn" id="xp-resume"></button>
    </div>`
  }
  function bindDay(day,d) {
    const root=$('.xp'), resume=$('#xp-resume')
    const s=state()
    s.lastTopic ||= {}
    const setResume=()=>{
      const list=topics(day)
      const last=list.find(l=>l.n===s.lastTopic[d])
      const target=last || list.find(l=>!S.done.includes(l.n)) || list[0]
      resume.textContent=(last?'К теме № ':'Начать с № ')+target.n
      resume.title=target.title
      resume.onclick=()=>openTopic(target.n)
    }
    setResume()
    root.querySelector('select').onchange=e=>{
      const id=e.target.value
      e.target.selectedIndex=0
      if (!id) return
      if (+id) return openTopic(+id)
      const section=root.querySelector('[data-place="'+id+'"]')
      if (section.matches('details')) section.open=true
      jump(section,section.matches('details')?section.querySelector('summary'):section)
    }
    root.addEventListener('click',e=>{
      const work=e.target.closest('[data-work]')
      if (work) return openPaper(work.dataset.work)
      const button=e.target.closest('[data-open-topic]')
      if (button) openTopic(+button.dataset.openTopic,button.dataset.retry)
    })
    root.addEventListener('toggle',e=>{
      const node=e.target
      if (!node.open || !node.isConnected) return
      if (node.dataset.topic) {
        prepare(node)
        if (!node.closest('.xp-archive')) {
          s.lastTopic[d]=+node.dataset.topic
          save()
          setResume()
        }
      }
      const target=node.querySelector(':scope > div > [data-lab],:scope > [data-oral]')
      if (!target || target.hasChildNodes()) return
      if (target.dataset.lab) lab(+target.dataset.lab,target)
      else Tickets.oral(target,target.dataset.oral,+target.dataset.question)
    },true)
    root.querySelectorAll('[data-topic]').forEach(node=>{
      const next=node.nextElementSibling
      const button=node.querySelector('.xp-next')
      const archive=node.closest('.xp-archive')
      button.textContent=next?'Следующая тема →':archive?'К повторению →':'К задаче на бумаге →'
      button.onclick=()=>{
        node.open=false
        if (next) openTopic(+next.dataset.topic)
        else jump(archive?$('#xp-review'):node.closest('.xp-block').querySelector('.xp-paper'))
      }
    })
  }
  function mistakes() {
    const day=days[state().day-1]
    const visible=day.practice.length?topics(day):L
    const ids=S.wrong.filter(id=>visible.some(l=>l.n===+id.split('.')[0]))
    $('#xp-errors').innerHTML=ids.length?ids.map(id=>{
      const [n,j]=id.split('.')
      return `<button class="xp-fix" data-open-topic="${n}" data-retry="${id}"><b>№ ${n} · ${lesson(n).title}</b><span>${notationText(lesson(n).quiz[j][0])}</span></button>`
    }).join(''):'<p>Ошибок для повтора пока нет. Если ошибёшься в тесте, здесь появится кнопка возврата к этому заданию.</p>'
  }
  function archive() {
    return `<section data-place="archive"><h2>Уроки первых трёх дней</h2>
      <p>Открой любую тему для повторения. Здесь доступны и схемы, и задания.</p>
      ${days.slice(0,3).map((day,i)=>`<details class="xp-archive"><summary>День ${i+1} · ${day.title}</summary>
        <div class="xp-list">${topics(day).map(row).join('')}</div></details>`).join('')}
    </section>`
  }

  // Устный ответ оценивается отдельно от двух тестовых вопросов.
  function oralPractice(list, d) {
    const box = $('#xp-oral')
    let pool = [], pos = 0
    const draw = () => {
      const l = pool[pos]
      if (!l) {
        box.innerHTML = '<p>Серия закончена. Проверь темы, которые пока не удалось объяснить.</p><button class="btn">Ещё пять вопросов</button>'
        box.querySelector('button').onclick = start
        return
      }
      const [q,a] = Math.random()<0.5 ? usptuTopics[l.n].check : expressNotes[l.n].slice(1)
      box.innerHTML = `<p><b>${pos+1} из ${pool.length} · Тема ${l.n}</b></p>
        <p>${notationText(q)}</p>
        ${fold('Показать ответ',`<p>${notationText(a)}</p><div class="actions">
          <button class="btn alt" data-rate="repeat">Повторить позже</button>
          <button class="btn" data-rate="ok">Объяснил</button></div>`)}`
      box.querySelectorAll('button').forEach(button=>button.onclick=()=>{
        const yes = button.dataset.rate==='ok'
        state().marks['oral'+l.n] = yes
        const check = app.querySelector('[data-mark="oral'+l.n+'"]')
        if (check) check.checked = yes
        save()
        refresh()
        pos++
        draw()
        box.querySelector('summary,button').focus({preventScroll:true})
      })
    }
    function start() {
      const priority = l => state().marks['oral'+l.n] ? 1 : 0
      pool = shuffle(d===4?L:list).sort((a,b)=>priority(a)-priority(b)).slice(0,5)
      pos = 0
      draw()
    }
    box.querySelector('button').onclick = start
  }

  const row = l => `<details class="xp-topic" data-topic="${l.n}">
    <summary><span class="xp-num">${num(l.n)}</span><span>${l.title}<span class="original-only xp-source-ref">${Theory.range(l.n)}</span></span><small></small></summary>
    <div class="xp-read">
      ${guided(l)}
      ${[0,1].map(j=>task(key(l.n,j))).join('')}
      <div class="xp-result" role="status"></div>
      ${related(l.n)}
      <button class="link xp-next">Дальше →</button>
    </div></details>`
  function block(b) {
    return `<section class="xp-block">${title(b.name,b.min)}
      <div class="xp-list">${L.slice(b.from-1,b.to).map(row).join('')}</div>
      <div class="xp-paper" data-place="paper${b.from}"><b>${icon('pen',17)} На бумаге</b>
        <p>${notationText(b.ask)}</p>${fold('Подсказка','<p>'+notationText(b.hint)+'</p>')}
        ${solution(b.answer)}${mark('b'+b.from,'Решил без подсказки')}
      </div></section>`
  }
  // Письменная часть часто относится к другому разделу, чем оба устных вопроса.
  const methods = {
    '3b': [2,'Сначала проверь включение. Если одна область целиком лежит внутри другой, симметрическая разность оставляет только внешнюю часть.'],
    '12': [4,'Вычисли каждую разность отдельно. Помни, что декартово произведение с пустым множеством пусто. Чтобы опровергнуть тождество, хватит одного контрпримера.'],
    '13': [8,'Запиши определение каждого свойства через пары. Для равенства множеств проверь включение в обе стороны.'],
    '14': [6,'Перебирай b, вычисляй b² и проверяй, входит ли результат в M. Для обратного отношения поменяй координаты местами.'],
    '6': [13,'Сделай по строке для каждой вершины. Для каждого ребра прибавь по единице обоим концам. Проверь сумму степеней по формуле 2m.'],
    '8': [15,'Сначала выпиши рёбра выбранного суграфа. Ими подпиши строки и столбцы. Для двух разных рёбер ставь единицу, если есть общий конец.'],
    '5': [18,'Раздели вершины на две непустые группы и выпиши каждое ребро между группами. Для разделяющего множества проверь, какие вершины нужно удалить для потери связности.'],
    '1': [20,'Для n вершин в остове должно быть n − 1 ребро. Убирай по одному ребру цикла и проверяй, что все вершины всё ещё связаны.'],
    '3a': [22,'Сначала проверь связность и сосчитай нечётные степени для обхода рёбер. Для обхода вершин отдельно проверь листья и попробуй построить путь без повторов.'],
    '7': [29,'Начни с одинакового набора для обеих частей. Выполняй операции от внутренних скобок к внешним. Если ответы различаются, у тебя есть контрпример.'],
    '9': [31,'Замени штрих Шеффера на отрицание И, а стрелку Пирса на отрицание ИЛИ. Проверь, могут ли оба множителя первого произведения одновременно дать единицу.'],
    '18': [35,'Перебери bc в порядке 00, 01, 10, 11. В каждой строке оставь a свободной. Умножь результат на условие этой строки и соедини произведения через ИЛИ.'],
    '4': [37,'Выпиши все наборы, где функция равна 1. Для каждой такой строки запиши произведение всех переменных. Над переменными со значением 0 поставь черту.'],
    '2': [38,'Расположи метки карты Карно в порядке 00, 01, 11, 10. Собирай прямоугольники из единиц, учитывая соседство через край. Оставляй только неизменные переменные.']
  }
  function related(n) {
    return Object.entries(methods).filter(([,v])=>v[0]===n).map(([id])=>
      `<button class="xp-related" data-work="${id}">Задача из билета № ${ticket(id).number} · ${labels[id]} →</button>`
    ).join('')
  }
  function openPaper(id) {
    const node=app.querySelector('[data-place="ticket'+id+'"]')
    const bank=node.closest('.xp-all-papers')
    if (bank) bank.open=true
    node.open=true
    jump(node,node.querySelector('summary'))
  }

  function paper(id, full = false) {
    const name = full ? 'Билет № '+ticket(id).number : '№ '+ticket(id).number+' · '+labels[id]
    return `<details class="xp-topic xp-ticket" data-place="ticket${id}">
      <summary><span>${name}</span></summary>
      <div class="xp-read">
        ${methods[id]?fold('Как подойти к задаче',`<p>${notationText(methods[id][1])}</p>${lessonLink(lesson(methods[id][0]))}`):''}
        <div class="tk" data-paper="${id}" data-full="${full}"></div>
        ${mark((full?'exam':'work')+id,full?'Ответил на все три вопроса самостоятельно':'Решил самостоятельно')}

      </div></details>`
  }
  function practice(day) {
    if (day.practice.length) return `<section data-place="tasks">${title('Задачи из билетов',day.practiceMin)}
      <p>Начни с первых двух задач. Остальные реши, если останется время. Сначала запиши решение, затем проверь ключевой шаг. Если застрял, открой «Как подойти к задаче».</p>
      <div class="xp-list">${day.practice.map(id=>paper(id)).join('')}</div></section>`
    return `<section data-place="tasks">${title('Репетиция зачёта',90)}
      <p>Выбери два учебных варианта и один билет с фото. На каждый отведи 10 минут подготовки, 5 минут на устный ответ и 5 минут на сверку. За оставшиеся 30 минут исправь ошибки. Для каждой темы приведи свой пример.</p>
      <div class="xp-mode"><button class="link" id="xp-jump">К учебным вариантам ↓</button></div>
      <h3>Билеты с фото · доступно ${examPapers.tickets.length}</h3><p>Это часть набора преподавателя. Выбери любой билет или вытяни три случайных. У каждого вопроса есть подсказка и разбор.</p><div id="xp-exam"></div></section>
      ${training()}
      <section>${title('Повторение',20)}
        <div id="xp-review"></div>
        <button class="link" data-return-papers>Повторить билеты с фото ↑</button>
      </section>`
  }
  function exam() {
    const root = $('#xp-exam')
    const ids = state().papers
    const rest = examPapers.tickets.filter(t=>!ids.includes(t.id))
    root.innerHTML = (ids.length?'<div class="xp-list">'+ids.map(id=>paper(id,true)).join('')+'</div>':'')+
      `<button class="btn">${ids.length?'Вытянуть другую тройку':'Вытянуть три билета'}</button>`
    root.insertAdjacentHTML('beforeend',`<details class="xp-all-papers" ${ids.length?'':'open'}>
      <summary>${ids.length?'Остальные билеты':'Все билеты с фото'} · ${rest.length}</summary>
      <div class="xp-list">${rest.map(t=>paper(t.id,true)).join('')}</div></details>`)
    root.querySelector(':scope > button').onclick = () => {
      state().papers = shuffle(examPapers.tickets.map(t=>t.id).filter(id=>!ids.includes(id))).slice(0,3)
      save()
      exam()
      const first=root.querySelector('.xp-ticket')
      jump(first,first.querySelector('summary'))
    }
    bindPapers(root)
  }
  function bindPapers(root) {
    root.querySelectorAll('.xp-ticket:not(.xp-variant)').forEach(el=>{
      el.ontoggle = () => {
        const node = el.querySelector('[data-paper]')
        if (el.open && !node.hasChildNodes()) Tickets.embed(node,node.dataset.paper,node.dataset.full==='true')
      }
    })
  }
  function refresh() {
    days.forEach((day,i)=>{
      const list = topics(day)
      const n = list.filter(l=>S.done.includes(l.n)).length
      const tab = $('.xp-days a:nth-child('+(i+1)+')')
      tab.querySelector('small').textContent = n+' из '+list.length
      tab.querySelector('i').style.width = 100*n/list.length+'%'
    })
    app.querySelectorAll('[data-topic]').forEach(node=>{
      const n = +node.dataset.topic
      const passed = [0,1].filter(j=>S.passed.includes(key(n,j))).length
      const retry = S.wrong.some(id=>id.split('.')[0]===String(n))
      const done = S.done.includes(n)
      node.querySelector('summary small').textContent = retry?'Повторить':done?'Пройдено':passed+'/2'
      node.classList.toggle('xp-ok',done&&!retry)
      node.querySelector('.xp-result').textContent = retry?'Попробуй ещё раз. Ошибка также сохранена в тренажёре.':
        done?'Оба задания зачтены. Закрой тему и объясни её своими словами.':'Зачтено заданий — '+passed+' из 2.'
    })
    const oral = $('#xp-count')
    oral.textContent = 'Могу объяснить вслух · '+L.filter(l=>state().marks['oral'+l.n]).length+' из '+L.length
    mistakes()
    const review = $('#xp-review')
    if (review) {
      const revisits = L.filter(l=>!S.done.includes(l.n)||S.wrong.some(id=>id.split('.')[0]===String(l.n)))
      review.innerHTML = revisits.length?'Темы с ошибками и непройденные тесты'+revisits.map(lessonLink).join(''):
        'Все тесты зачтены. Вспомни три определения, в которых сомневался, и приведи по контрпримеру.'
    }
  }
  function render(part) {
    const s = state()
    const d = /^[1-4]$/.test(part) ? Number(part) : s.day
    s.day = d
    save()
    const day = days[d-1]
    app.innerHTML = `<div class="xp">
      <div class="xp-tabs" role="group" aria-label="Дни экспресс-курса">
        <div class="xp-days">${days.map((item,i)=>`<a href="#express/${i+1}" ${i+1===d?'aria-current="page"':''}>
          <b>День ${i+1}</b><span>${captions[i]}</span><small></small><i></i></a>`).join('')}</div>
      </div>
      ${Theory.picker()}
      <div class="xp-cover">
        <div class="tag">${icon('express',17)} УГНТУ · День ${d} из 4</div>
        <h1>${day.title}</h1>
        <p>${day.intro}</p>
        <strong>${duration(day)} на основу · ${topics(day).length} ${d===4?'темы':'тем'}</strong>
        <img src="${pictures[d-1]}.webp" alt="">
      </div>
      ${directory(day,d)}
      <div class="xp-path">
        ${fold('Как распределить время на четыре дня',`<p>В плане 17 часов на основные задания. Открой «Содержание дня», чтобы перейти прямо к теме или задаче. Кнопка рядом возвращает к последней открытой теме этого дня. Если начинаешь с нуля, заложи ещё 1–2 часа в день на схемы, разбор ошибок и устные ответы. Каждый час делай перерыв на 10 минут сверх плана.</p>
          <ol>${days.map((item,i)=>`<li><a class="link" href="#express/${i+1}">${item.title}</a> · ${duration(item)}</li>`).join('')}</ol>
          <p>Прочитай конспект или выбери вариант с пояснениями и разбери пример. Сверни подсказки, объясни тему вслух и реши два теста. Прогресс общий с основным курсом. Галочки под задачами нужны для самооценки.</p>`)}
        ${fold('Обозначения на сегодня',glossary[d-1].map(([term,text])=>'<p><b>'+term+'</b> · '+text+'</p>').join(''))}
        <section class="xp-warm" data-place="start">${title('Разминка',15)}<p>${notationText(day.warm[0])}</p>${solution(day.warm[1])}</section>
        <p class="xp-how"><span class="original-only">В каждой теме открываются страницы исходного конспекта. Нажми на страницу, чтобы увеличить её. В PDF сохранены авторские формулировки и опечатки.</span><span class="guide-only">Сначала прочитай ответ на зачёте. Нажми на него, чтобы скрыть и повторить по памяти. Ниже можно раскрыть подробные объяснения и примеры.</span></p>
        ${day.blocks.map(block).join('')}
        <section class="xp-warm" data-place="speak"><h2>Пять вопросов вслух</h2>
          <p>${d===4?'Вопросы из всех четырёх дней.':'Вопросы по темам этого дня.'} Сначала попробуй ответить без конспекта. На повтор попадут в первую очередь темы без отметки.</p>
          <p class="xp-result" id="xp-count" aria-live="polite"></p>
          <div id="xp-oral"><button class="btn">Начать устный повтор</button></div>
        </section>
        ${practice(day)}
        ${d===4?archive():''}
        <section class="xp-warm" data-place="mistakes"><h2>Работа над ошибками</h2><div id="xp-errors"></div></section>
        <div class="tk-alert" role="status"></div>
        <section class="xp-warm" data-place="final">${title('Проверка дня',15)}<p>${notationText(day.final[0])}</p>
          ${solution(day.final[1])}${mark('day'+d,'Могу ответить по памяти')}</section>
        <div class="actions">${d>1?`<a class="link" href="#express/${d-1}">← День ${d-1}</a>`:''}
          ${d<4?`<a class="btn" href="#express/${d+1}">День ${d+1} · ${days[d].title} →</a>`:'<button class="btn" data-return-papers>К билетам с фото ↑</button>'}
        </div>
      </div>
    </div>`
    $('.xp').onchange = e=>{
      if (e.target.dataset.mark) {
        s.marks[e.target.dataset.mark] = e.target.checked
        if (d===4) countVariants()
        if (e.target.dataset.mark.startsWith('oral')) refresh()
        save()
      }
    }
    bindPapers(app)
    oralPractice(topics(day),d)
    bindDay(day,d)
    if (d===4) {
      exam()
      app.querySelectorAll('[data-return-papers]').forEach(btn=>btn.onclick=()=>jump($('#xp-exam')))
      countVariants()
      app.querySelectorAll('[data-model]').forEach(node=>{
        const details = node.parentElement
        details.ontoggle = () => {
          if (details.open && !node.hasChildNodes()) node.innerHTML = answer(lesson(+node.dataset.model))
        }
      })
      $('#xp-random').onclick = selectVariant
      $('#xp-jump').onclick = () => $('.xp-extra').scrollIntoView()
    }
    refresh()
  }
  return { render, refresh, openTopic }
})()
