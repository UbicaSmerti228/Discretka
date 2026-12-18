function lab(n,host=$('#lab')){
let buttons=[]
function btn(label,on,f,a=label){
let i=buttons.push(f)-1;return `<button type="button" class="tab ${on?'on':''}" aria-label="${notationLabel(a)}" aria-pressed="${!!on}" data-i="${i}">${notationText(label)}</button>`}
host.onclick=e=>{let b=e.target.closest('button');if(!b)return;let i=+b.dataset.i;buttons[i]();show();host.querySelector('[data-i="'+i+'"]')?.focus({preventScroll:true})}
const group=x=>'<div class="flex">'+x+'</div>',set=a=>a.length?'{'+a.join(', ')+'}':'∅'
const out=(ask,body,result)=>`<p>${ask}</p><div class="lab">${body}<div class="result" aria-live="polite">${result}</div></div>`
const range=n=>Array.from({length:n},(_,i)=>i),vs=range(4)
let A=[1,2,3],B=[3,4],op=n==2?1:0
function sets(){
let all=[1,2,3,4],ops=['A ∪ B','A ∩ B','A ∖ B','B ∖ A','A △ B']
function picker(a,k){return group(k+' '+all.map(x=>btn(x,a.includes(x),()=>{if(a.includes(x))a.splice(a.indexOf(x),1);else a.push(x);a.sort()},k+' содержит '+x)).join(''))}
let p=picker(A,'A')
if(n==1)return out('Нажимай на числа, чтобы добавить их в A или убрать. Сможешь получить пустое множество?',p,'A = '+set(A)+'<br>Мощность |A| = '+A.length)
if(n==3)return out('Меняй состав A и наблюдай за его булеаном. Удали все элементы и проверь, сколько подмножеств осталось.',p,'Подмножеств — '+2**A.length+'<br>'+range(2**A.length).map(mask=>set(A.filter((x,i)=>mask>>i&1))).join(' · '))
p+=picker(B,'B')
if(n==4)return out('Измени любой набор. Проверь, что получится, когда один из них пуст.',p,'|A × B| = '+A.length+' · '+B.length+' = '+A.length*B.length+'<br>'+set(A.flatMap(x=>B.map(y=>'('+x+', '+y+')'))))
let parts=[A.filter(x=>!B.includes(x)),A.filter(x=>B.includes(x)),B.filter(x=>!A.includes(x))],select=[[0,1,2],[1],[0],[2],[0,2]][op]
let paths=['M180 48 A84 84 0 1 0 180 182 A84 84 0 0 1 180 48','M180 48 A84 84 0 0 1 180 182 A84 84 0 0 1 180 48','M180 48 A84 84 0 1 1 180 182 A84 84 0 0 0 180 48']
return out('Выбери операцию и меняй наборы. Фиолетовым выделена область результата.',p+group(ops.map((x,i)=>btn(x,i==op,()=>op=i)).join(''))+`<svg width="360" viewBox="0 0 360 218" text-anchor="middle" fill="#36286b"><text x="109" y="23">A</text><text x="251" y="23">B</text>${paths.map((d,i)=>`<path d="${d}" fill="${select.includes(i)?'#c0afff':'#fff'}" stroke="#8368ed"/>`).join('')}${parts.map((a,i)=>`<text x="${[96,180,264][i]}" y="120">${a.join(' ')}</text>`).join('')}</svg>`,ops[op]+' = '+set(select.flatMap(i=>parts[i]).sort()))
}
let R=(n==10?'111011001':n==9?'110110001':n==6?'011001000':'100010001').split('').map(Number)
function relation(){
let v=[0,1,2],f=(i,j)=>R[3*i+j]
let table='<table><tr><th>R</th><th>1</th><th>2</th><th>3</th></tr>'+v.map(i=>'<tr><th>'+(i+1)+'</th>'+v.map(j=>'<td>'+btn(f(i,j),f(i,j),()=>R[3*i+j]^=1,'Строка '+(i+1)+', столбец '+(j+1)+', значение '+f(i,j))+'</td>').join('')+'</tr>').join('')+'</table>'
let pairs=R.flatMap((x,k)=>x?['('+(1+Math.floor(k/3))+', '+(k%3+1)+')']:[])
const every=g=>v.every(i=>v.every(j=>g(i,j)))
let re=v.every(i=>f(i,i)),sy=every((i,j)=>!f(i,j)||f(j,i)),an=every((i,j)=>i==j||!f(i,j)||!f(j,i)),tr=every((i,j)=>v.every(k=>!f(i,j)||!f(j,k)||f(i,k)))
let properties=[['Рефлексивность',re],['Симметричность',sy],['Антисимметричность',an],['Транзитивность',tr],['Эквивалентность',re&&sy&&tr],['Нестрогий порядок',re&&an&&tr]]
let counts=v.map(i=>v.filter(j=>f(i,j)).length),func=counts.every(c=>c==1)
let diagram=`<svg viewBox="0 0 310 198" width="310" text-anchor="middle" aria-label="Стрелки для отмеченных пар"><defs><marker id="rHead${n}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5 0 10Z" fill="#795fe4"/></marker></defs>
<text x="52" y="19" fill="#55506e">Строки</text><text x="258" y="19" fill="#55506e">Столбцы</text>
${v.map(i=>[52,258].map(x=>`<circle cx="${x}" cy="${51+59*i}" r="20" fill="${x==52?'#6747e8':'#0c846c'}"/><text x="${x}" y="${57+59*i}" font-weight="800" fill="#fff">${i+1}</text>`).join('')).join('')}
${R.map((z,k)=>z?`<line x1="74" y1="${51+59*Math.floor(k/3)}" x2="235" y2="${51+59*(k%3)}" marker-end="url(#rHead${n})" stroke="#795fe4" stroke-width="2.7"/>`:'').join('')}</svg>`
table='<div class="matrixPair">'+table+diagram+'</div>'
let desc='R = '+set(pairs)+'<br>'
if(n==5||n>=11)desc+=func?(v.every(j=>v.some(i=>f(i,j)))?'Функция и биекция':'Функция, но не биекция'):'Это не функция на всём множестве. В строке '+(counts.findIndex(x=>x!=1)+1)+' должно быть ровно по одной единице, как и в каждой другой строке.'
else desc+=properties.map(([k,a])=>k+' — '+(a?'да':'нет')).join('<br>')
return out('Матрица на множестве {1, 2, 3}. Нажми на ячейку, чтобы добавить или убрать пару (строка, столбец). '+(n==9?'Попробуй нарушить симметричность.':n==10?'Можно ли убрать пару (1, 3) и сохранить порядок?':n>=11||n==5?'Попробуй получить функцию с одним общим значением.':'Проверь, что изменится, если убрать все пары.'),table,desc)
}
const edges=['12','13','14','23','24','34'],presets={'Путь':'12 23 34','Цикл':'12 23 34 14','Звезда':'12 13 14','Полный':edges.join(' ')}
let E=(n==20||n==22?'12 23 34 14 13':n==25?presets.Полный:n==23||n==24?presets.Цикл:presets.Путь).split(' ')
function graph(){
let xy=[[65,43],[275,43],[275,187],[65,187]],has=(i,j)=>E.includes([i+1,j+1].sort().join(''))
let matrix=vs.map(i=>vs.map(j=>Number(has(i,j)))),deg=matrix.map(r=>r.reduce((a,b)=>a+b)),d=matrix.map((a,i)=>a.map((x,j)=>x?1:i==j?0:Infinity))
for(let k of vs)for(let i of vs)for(let j of vs)d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j])
let comp=vs.filter(i=>!vs.some(j=>j<i&&isFinite(d[i][j]))).length,tree=comp==1&&E.length==3,odd=deg.filter(x=>x%2).length
let ecc=d.map(r=>Math.max(...r)),conn=comp==1,active=comp-deg.filter(x=>x==0).length==1
let perm=vs.flatMap(i=>vs.filter(j=>j!=i).flatMap(j=>vs.filter(k=>k!=i&&k!=j).map(k=>[i,j,k,6-i-j-k])))
let paths=perm.filter(([a,b,c,d])=>has(a,b)&&has(b,c)&&has(c,d)),cycle=paths.find(p=>has(p[0],p[3]))
let coloring
for(let m=1;m<=4&&!coloring;m++)for(let k=0;k<m**4;k++){let a=vs.map(i=>Math.floor(k/m**i)%m);if(vs.every(i=>vs.every(j=>!has(i,j)||a[i]!=a[j]))){coloring=a;break}}
let nodes=xy.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="22" fill="${n==24?['#6747e8','#10765d','#b8541a','#3761ad'][coloring[i]]:'#6747e8'}"/><text x="${x}" y="${y+6}" fill="white" text-anchor="middle" font-weight="800">${i+1}</text>`)
let lines=E.map(e=>{let [a,b]=e.split('').map(x=>xy[x-1]);return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#48436a" stroke-width="4"/>`})
let info='Рёбер — '+E.length+' · Компонент — '+comp+'<br>Степени вершин 1–4 по порядку — '+deg.join(', ')
if(n==14)info+='<br>Изоморфен пути 1–2–3–4 — '+([...deg].sort().join('')=='1122'?'да, степени 1, 1, 2, 2 однозначно задают путь на четырёх вершинах':'нет, набор степеней отличается')
if(n==15){
let inc=vs.map(i=>E.map(e=>Number(e.includes(String(i+1)))))
let different=(arr,head)=>'<table class="mxt"><tr><th></th>'+head.map(c=>'<th>'+c+'</th>').join('')+'</tr>'+arr.map((r,i)=>'<tr><th>'+(i+1)+'</th>'+r.map(a=>'<td class="'+(a?'hit':'')+'">'+a+'</td>').join('')+'</tr>').join('')+'</table>'
info+='<br>Матрица смежности'+different(matrix,[1,2,3,4])+'Матрица инцидентности'+(E.length?different(inc,E):'<br>У матрицы нет столбцов, так как рёбер нет.')
}
if(n==16)info+='<br>Рёбра дополнения — '+set(edges.filter(x=>!E.includes(x)))
if(n==19||n==20)info+='<br>'+(tree?'Это дерево. Все рёбра нужны для связности.':E.length==4-comp?'Это несвязный лес.':conn?'Есть цикл. Чтобы получить остов, убери рёбра цикла по одному, сохраняя связность. Осталось убрать '+(E.length-3)+'.':'Граф несвязный и содержит цикл.')
if(n==21)info+=conn?'<br>Диаметр — '+Math.max(...ecc)+', радиус — '+Math.min(...ecc)+'<br>Центр — '+set(vs.filter(i=>ecc[i]==Math.min(...ecc)).map(i=>i+1)):'<br>Сначала соедини все компоненты.'
if(n==22)info+='<br>Нечётных вершин — '+odd+'<br>'+(!E.length?'Добавь ребро.':!active||odd>2?'Эйлеровой цепи нет':odd?'Есть открытая эйлерова цепь':'Есть эйлеров цикл')
if(n==23)info+='<br>'+(cycle?'Гамильтонов цикл — '+[...cycle,cycle[0]].map(x=>x+1).join('–'):paths.length?'Есть только гамильтонова цепь — '+paths[0].map(x=>x+1).join('–'):'Гамильтоновой цепи нет')
if(n==24)info+='<br>Хроматическое число — '+new Set(coloring).size
if(n==25)info+='<br>Все простые графы на четырёх вершинах планарны. '+(has(0,2)&&has(1,3)?'Вынеси одну диагональ за пределы квадрата, и пересечение исчезнет.':'Эта укладка без пересечений.')
return out('Меняй рёбра кнопками под рисунком. Например, 12 соединяет вершины 1 и 2. '+(n==18?'Попробуй увеличить число компонент удалением одного ребра.':'Сравни путь, цикл и звезду.'),group(Object.keys(presets).map(k=>btn(k,[...E].sort().join(' ')==presets[k].split(' ').sort().join(' '),()=>E=presets[k].split(' '))).join(''))+'<svg width="340" viewBox="0 0 340 230">'+lines.join('')+nodes.join('')+'</svg>'+group(edges.map(e=>btn(e,E.includes(e),()=>E=E.includes(e)?E.filter(x=>x!=e):[...E,e])).join('')),info)
}
let savedFunctions=[]
let funcs={'И':'0001','ИЛИ':'0111','XOR':'0110','¬x':'1100','И-НЕ':'1110','ИЛИ-НЕ':'1000','Импликация':'1101','¬y':'1010','Равнозначность':'1001','0':'0000','1':'1111','x':'0011','y':'0101','y → x':'1011','x ∧ ¬y':'0010','¬x ∧ y':'0100'}
let V=(n==32?'0111':n==38?'0011':n==42||n==40?'1110':n>27?'0110':'0001').split('').map(Number)
function logic(){
let [a,b,c,d]=V,lin=!(a^b^c^d),post=[!a,d,a!=d&&b!=c,a<=b&&a<=c&&b<=d&&c<=d,lin]
let t=group(Object.keys(funcs).map(k=>btn(k,V.join('')==funcs[k],()=>V=funcs[k].split('').map(Number))).join(''))
t+='<table><tr><th>x</th><th>y</th><th>f(x, y)</th></tr>'+vs.map(i=>'<tr><td>'+Math.floor(i/2)+'</td><td>'+i%2+'</td><td>'+btn(V[i],V[i],()=>V[i]^=1,'Изменить значение для '+Math.floor(i/2)+(i%2))+'</td></tr>').join('')+'</table>'
let terms=['¬x ∧ ¬y','¬x ∧ y','x ∧ ¬y','x ∧ y'],sop=V.flatMap((x,i)=>x?['('+terms[i]+')']:[]).join(' ∨ ')||'0',pos=V.flatMap((x,i)=>x?[]:['('+terms[3-i].replace('∧','∨')+')']).join(' ∧ ')||'1'
let pol=[a,a^c,a^b,a^b^c^d].flatMap((x,i)=>x?['1','x','y','xy'][i]:[]).join(' ⊕ ')||'0'
let vars=[a!=c||b!=d?'x':'',a!=b||c!=d?'y':''].filter(Boolean)
let result='Вектор — '+V.join('')+' · '+Object.keys(funcs).find(k=>funcs[k]==V.join(''))+'<br>'
if(n<=27)result+='Существенные переменные — '+(vars.join(', ')||'нет')
if(n==28||n==38)t+='<div class="result">Карта Карно</div><table><tr><th>x / y</th><th>0</th><th>1</th></tr>'+[0,1].map(x=>'<tr><th>'+x+'</th>'+[0,1].map(y=>'<td style="background:'+(V[x*2+y]?'#d7caff':'white')+'">'+V[x*2+y]+'</td>').join('')+'</tr>').join('')+'</table>'
if(n>=29&&n<=31||n==36||n==37)result+='СДНФ · '+sop+'<br>СКНФ · '+pos
if(n==32||n==33)result+='Полином Жегалкина · '+pol
if(n==34)result+='Двойственная функция · '+[...V].reverse().map(x=>1-x).join('')+'<br>'+(post[2]?'Функция самодвойственна':'Функция не самодвойственна')
if(n==35){let f=(i,j)=>['0','y','¬y','1'][i*2+j];result+='(¬x ∧ '+f(a,b)+') ∨ (x ∧ '+f(c,d)+')'}
if(n==38)result+='Минимальная ДНФ · '+['0','x ∧ y','x ∧ ¬y','x','¬x ∧ y','y',sop,'x ∨ y','¬x ∧ ¬y',sop,'¬y','x ∨ ¬y','¬x','¬x ∨ y','¬x ∨ ¬y','1'][parseInt(V.join(''),2)]
if(n>=39){
const cols=['T₀','T₁','S','M','L']
let entries=[...savedFunctions,V.join('')].filter((x,i,a)=>a.indexOf(x)==i)
let lines=entries.map(str=>{let [e,f,g,h]=str.split('').map(Number);return [!e,!!h,e!=h&&f!=g,e<=f&&e<=g&&f<=h&&g<=h,!(e^f^g^h)]})
let blocked=cols.filter((c,k)=>lines.every(row=>row[k]))
t+='<h3>Таблица Поста</h3><p>Текущая функция уже в таблице. Закрепи её и выбери другую, чтобы проверить систему вместе.</p>'+group(btn(savedFunctions.includes(V.join(''))?'Открепить':'Закрепить',savedFunctions.includes(V.join('')),()=>{let x=V.join('');savedFunctions=savedFunctions.includes(x)?savedFunctions.filter(z=>z!=x):[...savedFunctions,x]})+btn('Очистить закреплённые',false,()=>savedFunctions=[]))
t+='<table class="posttable"><tr><th>Вектор</th>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr>'+lines.map((row,i)=>'<tr><th>'+entries[i]+'</th>'+row.map(x=>'<td class="'+(x?'':'minus')+'">'+(x?'+':'−')+'</td>').join('')+'</tr>').join('')+'</table>'
result=blocked.length?'Система неполна. Все функции входят в '+blocked.join(', ')+'. В этих столбцах нет минуса.':'Система полна. В каждом столбце есть хотя бы один минус.'
if(entries.length==1)result+='<br>Сейчас проверяется только одна функция.'
}
return out('Выбери функцию или нажимай на выходные биты в последнем столбце. '+(n>=39?'Сравни И с И-НЕ. Какие знаки поменялись?':'Проследи, как меняется запись функции.'),t,result.split('<br>').map(notationText).join('<br>'))
}
function show(){buttons=[];host.innerHTML=n<5?sets():n<13?relation():n<26?graph():logic()}
show()
}
