function visualBool(n, k = 0) {
  const purple='#6747e8', green='#15a88c', orange='#e97838', ink='#252440', muted='#62617d', line='#c6c5dc', white='#ffffff'
  const lilac='#ece7ff', mint='#d8f6ee', peach='#ffebdc', pale='#edeef6', teal='#096452', amber='#963a09'
  let body=''
  const text=(x,y,v,c=ink,s=19,w=750)=>body+='<text x="'+x+'" y="'+(y+s*.345)+'" fill="'+c+'" font-size="'+s+'" font-weight="'+w+'">'+notationSVG(v)+'</text>'
  const box=(x,y,w,h,fill=white,edge='none',r=10)=>body+='<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+edge+'" stroke-width="2"/>'
  const dot=(x,y,r,fill,edge='none',sw=2)=>body+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+edge+'" stroke-width="'+sw+'"/>'
  const path=(d,c=line,sw=3,f='none')=>body+='<path d="'+d+'" stroke="'+c+'" stroke-width="'+sw+'" fill="'+f+'" stroke-linecap="round" stroke-linejoin="round"/>'
  const four=[0,1,2,3], bits=['00','01','10','11']
  function panel(title,labels,captions){
    const caption=captions[k]
    const svg='<svg viewBox="0 0 480 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+notationLabel(title+'. '+caption)+'" text-anchor="middle" font-family="Manrope, Arial, sans-serif">'+body+'</svg>'
    return {title,labels,svg,caption}
  }
  if(n===26) {
    // The third signal has no effect on the simplified circuit.
    const [x,y,z]=['010','110','111','101'][k].split('').map(Number), f=x*y
    path('M159 45 H195 V69 H219',x?purple:line,4)
    path('M159 125 H195 V101 H219',y?purple:line,4)
    path('M303 85 H372',f?orange:line,4)
    ;[x,y,z].forEach((v,i)=>{
      const cy=45+i*80
      text(53,cy,['Дверь','Охрана','Свет'][i],ink,18)
      box(133,cy,62,40,v?lilac:white,v?purple:line,14)
      text(133,cy,'xyz'[i]+'='+v,v?purple:ink,19)
    })
    path('M219 45 H259 A40 40 0 0 1 259 125 H219 Z',purple,3,lilac)
    text(255,85,'И',purple,26)
    dot(398,85,32,f?peach:pale,f?orange:line,3)
    text(398,85,f,f?amber:ink,25)
    if(f)path('M398 38 V23 M359 52 L348 41 M437 52 L448 41 M445 85 H459',orange,4)
    text(398,140,'Сирена',ink,18)
    box(327,205,252,42,f?peach:pale)
    text(327,205,'f = '+x+' ∧ '+y+' = '+f,f?amber:ink,21)
    return panel('От чего зависит сирена?', ['Дверь закрыта','Открыть','Включить свет','Снять охрану'],[
      'Охрана включена (y = 1), но дверь закрыта (x = 0). Для И нужны две единицы, поэтому сирена молчит.',
      'Открываем дверь. Сменился только x. Теперь x = y = 1, сирена звучит. Эта пара опытов доказывает существенность x.',
      'Меняем только z. Сирена продолжает звучать. В упрощённой схеме f = x ∧ y свет вообще не подключён, поэтому он не влияет на ответ при любых x и y.',
      'Меняем только y. При открытой двери сирена умолкает. Значит, y тоже существенна. Сравни со схемой до снятия охраны.'
    ])
  }
  if(n===27) {
    const cols=['0011','0101','1100','1101'],mid=[75,163,258,379]
    mid.forEach((x,j)=>{
      const show=j<=k+1, current=show&&(j===k+1||!k&&!j)
      box(x,117,j===3?126:76,209,current?j===3?mint:lilac:white)
      text(x,36,['x','y','¬x','¬x ∨ y'][j],show?ink:muted,20)
      path('M'+(x-28)+' 58 h56',line,1.5)
      four.forEach(i=>{
        const y=82+i*39
        if(k===2&&i===2)box(x,y,52,32,peach,orange)
        text(x,y,show?cols[j][i]:'·',!show?muted:k===2&&i===2?amber:current?j===3?teal:purple:ink,21)
      })
    })
    return panel('Заполняем таблицу ¬x ∨ y',['Входы','Столбец НЕ','Выход ИЛИ'],[
      'Два входа дают четыре строки. В первом столбце бит меняется через две строки, во втором — в каждой строке.',
      'В третьем столбце меняем каждый бит x на противоположный. Для 0011 получается 1100.',
      'Сравниваем столбцы ¬x и y построчно. Только в выделенной строке оба бита нулевые. Ответ сверху вниз — 1101.'
    ])
  }
  if(n===28) {
    text(111,19,'Булев куб',ink,18)
    text(350,19,'Карта Карно',ink,18)
    const coords=[[33,105],[129,105],[33,195],[129,195]]
    if(k>0)box(81,150,96,90,mint,'none',0)
    coords.forEach(([x,y])=>path('M'+x+' '+y+' l62 -42',line,2))
    path('M95 63 H191 V153 H95 Z',line,2)
    path('M33 105 H129 V195 H33 Z',k>0?green:line,k>0?4:2)
    for(const z of [1,0])coords.forEach(([x,y],j)=>{
      const hit=k>0&&!z
      x+=z*62;y-=z*42
      box(x,y,52,32,hit?mint:white,hit?green:line,9)
      text(x,y,bits[j]+z,hit?teal:ink,18)
    })
    text(246,62,'x',muted,18)
    text(246,84,'yz',muted,17)
    ;['00','01','11','10'].forEach((pair,j)=>{
      let x=282+j*51
      text(x,72,pair,ink,18)
      for(let i=0;i<2;i++){
        const y=117+i*48,hit=k===2&&(j===0||j===3)
        if(!j)text(243,y,i)
        box(x,y,47,44,hit?mint:white,hit?green:line,8)
        text(x,y,k===2?Number(hit):'·',hit?teal:muted,21)
      }
    })
    if(k===2){
      path('M282 194 V207 H435 V194',orange,3)
      box(358,207,67,31,peach)
      text(358,207,'z = 0',amber,17)
    }
    return panel('Одна грань и два края',['Координаты','Выбрать ¬z','Перенести'],[
      'В каждой вершине записаны биты xyz. Горизонтальные рёбра меняют y, вертикальные — x, наклонные — z. В карте x задаёт строку, а yz — столбец.',
      'Для f = ¬z нужны вершины, где последний бит равен нулю. Все четыре лежат на одной грани куба.',
      'Поставь единицы в столбцы yz = 00 и 10 для обеих строк. Края карты соседствуют, ведь при переходе между этими столбцами меняется только y.'
    ])
  }
  if(n===29) {
    const a=['x ∧ y','¬(x ∧ y)','¬(x ∧ y)'][k],b=['¬x,  ¬y','¬x ∨ ¬y','¬x ∨ ¬y'][k]
    text(70,32,'xy',muted)
    text(70,95,a,purple,19)
    text(70,192,b,teal,19)
    four.forEach(i=>{
      let x=169+82*i
      text(x,32,bits[i],ink,18)
      if(k===2){
        path('M'+x+' 115 v56',green,3)
        dot(x,143,16,mint)
        text(x,143,'=',teal,19)
      }
      box(x,95,66,50,lilac,purple)
      box(x,192,66,50,mint,green)
      text(x,95,(k?'1110':'0001')[i],purple,21)
      text(x,192,k?'1110'[i]:['1, 1','1, 0','0, 1','0, 0'][i],teal,21)
    })
    return panel('Проверяем закон де Моргана',['Части формул','Вычислить','Сравнить'],[
      'Каждый столбец рисунка — свой вход xy. Сверху вычисляем И. Снизу отдельно отрицаем каждый из двух битов и записываем пару.',
      'В верхнем ряду отрицаем результат И. В нижнем ряду объединяем два полученных бита через ИЛИ.',
      'Результаты совпали во всех четырёх столбцах. Значит, ¬(x ∧ y) ≡ ¬x ∨ ¬y. Пропущенный вход оставил бы проверку незавершённой.'
    ])
  }
  if(n===30) {
    const xx=[100,194,288,382]
    text(240,22,'Когда x и y совпадают?',ink,20)
    xx.forEach((x,i)=>{
      let hit=i===0||i===3
      box(x,68,72,41,hit?lilac:white,hit?purple:line)
      text(x,68,bits[i],hit?purple:muted,21)
      if(hit&&k>0)path('M'+x+' 89 V105',purple,3)
      else if(!hit)text(x,111,'0',muted,18)
    })
    if(k>0){
      box(100,132,147,45,white,purple)
      text(100,132,'¬x ∧ ¬y',purple,20)
      box(382,132,147,45,white,purple)
      text(382,132,'x ∧ y',purple,20)
    }
    if(k===2){
      path('M100 155 V171 H240 V183 M382 155 V171 H240',green,3)
      box(240,204,330,43,mint,green)
      text(240,204,'(¬x ∧ ¬y) ∨ (x ∧ y)',teal,20)
    }else{
      box(240,199,244,42,lilac)
      text(240,199,'Вектор   1  0  0  1',purple,20)
    }
    return panel('Формула из двух единиц',['Найти единицы','Записать И','Связать через ИЛИ'],[
      'Нужна функция, которая проверяет равенство битов. Вектор 1001 выбирает первый и четвёртый входы, то есть 00 и 11.',
      'Для 00 нужны два нуля. Отрицаем оба входа, чтобы они дали две единицы для И. Для 11 достаточно x ∧ y.',
      'Достаточно любого из этих двух случаев. Объединяем условия через ИЛИ и получаем формулу эквивалентности в булевом базисе.'
    ])
  }
  if(n===31) {
    // All four assignments, including 00 outside both events.
    box(240,91,424,161,white,line,17)
    dot(192,91,67,k?lilac:white)
    if(k<2)path('M240 44.255 A67 67 0 0 1 240 137.745 A67 67 0 0 1 240 44.255 Z','none',0,mint)
    dot(192,91,67,'none',purple,3)
    dot(288,91,67,'none',green,3)
    text(161,60,'x',purple,22)
    text(319,60,'y',teal,22)
    text(406,39,'00',muted,18)
    text(170,97,'10',k?purple:muted,19)
    text(240,97,'11',k===2?purple:teal,19)
    text(310,97,'01',muted,19)
    box(240,205,269,41,k===0?mint:lilac)
    text(240,205,['x ∧ y','x ∨ (x ∧ y)','x ∨ (x ∧ y) = x'][k],k===0?teal:purple,21)
    return panel('Почему ИЛИ поглощает И',['Пересечение','Добавить x','Упростить'],[
      'Круг x содержит все входы с x = 1, круг y — все входы с y = 1. В пересечении только один набор 11.',
      'ИЛИ объединяет выделенные области. Берём весь левый круг вместе с пересечением. В результате подходят 10 и 11.',
      'Закрашен в точности круг x. Пересечение лежало в нём с самого начала. Поэтому условие x ∧ y не добавило ни одного нового входа.'
    ])
  }
  if(n===32) {
    const terms=['1','x','y','xy'], active=[0,1,1,1],xs=[76,185,294,403]
    text(240,24,'Ищем полином для x ∨ y',ink,20)
    xs.forEach((x,i)=>{
      const c=i>k?line:i===k?orange:active[i]?green:line
      box(x,81,96,64,i>k?white:i===k?peach:active[i]?mint:pale,c)
      text(x,66,terms[i],i>k?muted:ink,19)
      text(x,94,i>k?'?':active[i]?'берём':'убираем',i>k?muted:i===k?amber:teal,17)
      if(i===k)path('M'+x+' 114 v11',orange,3)
    })
    box(240,148,424,43,peach)
    text(240,148,['00     0 = a₀','10     1 = 0 ⊕ a₁','01     1 = 0 ⊕ a₂','11     1 = 0 ⊕ 1 ⊕ 1 ⊕ a₃'][k],amber,20)
    text(240,201,['P = a₁x ⊕ a₂y ⊕ a₃xy','P = x ⊕ a₂y ⊕ a₃xy','P = x ⊕ y ⊕ a₃xy','P = x ⊕ y ⊕ xy'][k],purple,21)
    return panel('Четыре коэффициента ИЛИ',['Вход 00','Вход 10','Вход 01','Вход 11'],[
      'Пишем P = a₀ ⊕ a₁x ⊕ a₂y ⊕ a₃xy. На входе 00 все члены с переменными равны нулю. Ответ ИЛИ равен 0, значит, a₀ = 0.',
      'На входе 10 равен единице только x. Чтобы ИЛИ выдало 1, нужен a₁ = 1. Берём x.',
      'На входе 01 равен единице только y. Получаем a₂ = 1. Берём y.',
      'На входе 11 сумма x ⊕ y равна нулю. Чтобы получить 1, добавляем произведение xy. Оно меняет только эту строку. Итак, a₃ = 1.'
    ])
  }
  if(n===33) {
    text(240,21,'(x ⊕ y)(1 ⊕ x)',ink,22)
    text(211,57,'1',purple,20)
    text(330,57,'x',purple,20)
    text(110,97,'x',purple,20)
    text(110,146,'y',purple,20)
    four.forEach(i=>{
      const x=211+119*(i%2),y=i<2?97:146
      const cancel=k===2&&i<2
      box(x,y,111,42,cancel?peach:k&&i===1?lilac:white,cancel?orange:k&&i===1?purple:line)
      text(x,y,['x',k?'x':'x²','y','xy'][i],cancel?amber:ink,20)
      if(cancel)path('M'+(x-18)+' '+(y+11)+' l36 -22',orange,3)
    })
    text(240,204,['x ⊕ x² ⊕ y ⊕ xy','x ⊕ x ⊕ y ⊕ xy','y ⊕ xy'][k],k===2?teal:purple,22)
    return panel('Произведение двух сумм',['Раскрыть скобки','Убрать степень','Сократить пару'],[
      'Умножаем каждое слагаемое слева на каждое справа. Читаем четыре клетки и складываем их по модулю два (XOR).',
      'В верхней правой клетке x · x = x². Проверим оба случая. Ноль в квадрате равен нулю, единица в квадрате равна единице. Поэтому x² = x.',
      'Два одинаковых x в сумме по модулю два дают 0. Остаются разные слагаемые y и xy. Сократить их между собой нельзя.'
    ])
  }
  if(n===34) {
    const xx=[156,240,324,408]
    text(71,23,'Вход xy',ink,17)
    text(71,65,'f',purple,21)
    if(k>0)text(71,143,'Обратно',ink,17)
    if(k>1)text(71,202,'f*',teal,21)
    if(k>0)xx.forEach((x,i)=>{
      const c=i===0||i===3?purple:orange
      const d='M'+x+' 81 L'+xx[3-i]+' 127'
      path(d,white,8)
      path(d,c,3)
    })
    xx.forEach((x,i)=>{
      text(x,23,bits[i],muted,18)
      const outer=i===0||i===3
      box(x,65,58,36,outer?lilac:peach)
      text(x,65,'0010'[i],outer?purple:amber,20)
      if(k>0){
        box(x,143,58,36,outer?lilac:peach)
        text(x,143,'0100'[i],outer?purple:amber,20)
      }
      if(k>1){
        path('M'+x+' 162 v21',green,3)
        box(x,202,58,36,mint,green)
        text(x,202,'1011'[i],teal,20)
      }
    })
    if(k===0)text(277,147,'f = x ∧ ¬y',purple,24)
    if(k===1)text(277,202,'00 ↔ 11       01 ↔ 10',ink,19)
    return panel('Двойственность по вектору',['Исходный вектор','Развернуть','Инвертировать'],[
      'Для x ∧ ¬y берём порядок входов 00, 01, 10, 11. Только на входе 10 результат равен единице. Получаем 0010.',
      'Меняем каждый вход на противоположный. Для 00 берём прежний ответ на 11, для 01 — ответ на 10 и так далее. Обратный порядок даёт 0100.',
      'Теперь меняем в среднем ряду нули на единицы и единицы на нули. Получаем 1011. Это вектор двойственной функции x ∨ ¬y.'
    ])
  }
}
