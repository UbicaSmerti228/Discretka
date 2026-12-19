// Пояснения в учебном тексте. Состояние курса и ответы пользователя не меняем.
;(() => {
  const clean = s => s.toLowerCase().replaceAll('ё','е')
  const entries = termRows.map(([lesson,title,aliases,body,example],i)=>({
    lesson:+lesson,title,body,example,i,aliases:aliases.split('/'),signs:[]
  }))
  const names = new Map(entries.map(e=>[e.title,e]))
  const signs = new Map()
  function sign(title, ...tokens) {
    const e=names.get(title)
    for (const token of tokens) { signs.set(token,e); e.signs.push(token) }
  }
  sign('Принадлежность','∈')
  sign('Не принадлежит','∉')
  sign('Пустое множество','∅')
  sign('Мощность','|A|')
  sign('Задание множества','{x | …}')
  sign('Натуральные числа','ℕ')
  sign('Целые числа','ℤ')
  sign('Действительные числа','ℝ')
  sign('Неравенство','≤','≥','≠','⩽','⩾','<','>')
  sign('Степень двойки','2ⁿ')
  sign('Декартов квадрат','A²')
  sign('Дополнение множества','Aᶜ','Bᶜ')
  sign('Дополнительное отношение','Rᶜ')
  sign('Дополнение графа','G̅')
  sign('Обратное соответствие','R⁻¹')
  sign('Обратная функция','f⁻¹')
  sign('Запись отношения','aRb','xRy','yRz','xRz')
  sign('Сумма степеней','Σ','∑')
  sign('Двойственная функция','f*','fᵈ')
  sign('Эквивалентность','~')
  sign('Объединение','∪','⋃')
  sign('Пересечение','∩','⋂')
  sign('Разность множеств','∖')
  sign('Симметрическая разность','△','⊖')
  sign('Подмножество','⊆','⊇')
  sign('Собственное подмножество','⊊','⊂')
  sign('Универсум','U')
  sign('Булеан','𝒫','𝓟','B(A)','2ᴬ')
  sign('Декартово произведение','×')
  sign('Квантор всеобщности','∀')
  sign('Квантор существования','∃','∃!')
  sign('Логическое следствие','⇒','⇔','⟹','⟺')
  sign('Тождественное отношение','Δ')
  sign('Строгий порядок','≺')
  sign('Частичный порядок','⪯')
  sign('Класс эквивалентности','[a]','[x]')
  sign('Делимость','∣')
  sign('Композиция функций','∘')
  sign('Изоморфизм графов','≅')
  sign('Степень вершины','deg')
  sign('Полный граф','Kₙ','K₄','K₅')
  sign('Полный двудольный граф','K₃,₃','Kₘ,ₙ')
  sign('Разрез','δ')
  sign('Округление вверх','⌈','⌉')
  sign('Хроматическое число','χ')
  sign('Хроматический индекс','χ′')
  sign('Тотальная раскраска','χ″')
  sign('Отрицание','¬')
  sign('Конъюнкция','∧','⋀')
  sign('Дизъюнкция','∨','⋁')
  sign('XOR · неравнозначность','⊕','⨁')
  sign('Импликация','→')
  sign('Равнозначность','↔','∼')
  sign('Расстояние','d(u,v)')
  sign('Эксцентриситет','e(v)')
  sign('Равносильность','≡')
  sign('Штрих Шеффера','↑','|')
  sign('Стрелка Пирса','↓')
  sign('Замыкание','[F]')
  sign('Функциональная полнота','P₂')
  sign('Сохранение нуля','T₀')
  sign('Сохранение единицы','T₁')
  sign('Монотонность','M')
  sign('Обратная импликация','←')
  sign('Самодвойственность','S')
  sign('Линейность','L')

  // Ищем самую длинную фразу с учётом склонения. «Матрица смежности»
  // должна открываться целиком, даже если отдельно известны оба слова.
  const patterns=new Map()
  for (const e of entries) {
    for (const alias of e.aliases) {
      const phrase=clean(alias)
      const re=new RegExp(phrase.replaceAll('*','[а-я]*').replaceAll(' ','\\s+')+'(?![а-яa-z0-9])','y')
      const prefix=phrase.slice(0,2)
      if (!patterns.has(prefix)) patterns.set(prefix,[])
      patterns.get(prefix).push({e,re})
    }
    e.search=clean([e.title,...e.signs,...e.aliases].join(' ')).replaceAll('*','')
  }
  function wordAt(s,start) {
    let best=null
    for (const {e,re} of patterns.get(s.slice(start,start+2))||[]) {
      re.lastIndex=start
      if (re.test(s) && (!best||best.end<re.lastIndex)) best={e,end:re.lastIndex}
    }
    return best
  }

  function numberOf(node) {
    const topic=node.closest('[data-gl-lesson],[data-topic]')
    if (topic?.hasAttribute('data-gl-lesson')) return Number(topic.dataset.glLesson)
    if (topic) return Number(topic.dataset.topic)
    if (route==='lesson') return Number(part)
    if (route==='express') return [0,1,13,26,41][S.express.day]
    return 0
  }
  function context(token,s,n,pos=0) {
    const before=s.slice(0,pos), after=s.slice(pos+token.length)
    const logic = n>=26 || /[∧∨⊕¬↔↓↑∼]/.test(s)
    if (token==='→') {
      if (/[fgh]\s*:\s*[^:]*$/i.test(before)) return names.get('Функция')
      if (!logic && /[а-яё]\s*$/i.test(before) && /^\s*[а-яё]/i.test(after)) return
      if (/\b[A-Z]\s*$/.test(before) && /^\s*[A-Z]\b/.test(after) && !logic)
        return names.get(n>=13?'Дуга':'Функция')
      if (!logic && n>0) return names.get(n>=13?'Дуга':'Соответствие')
    }
    if (n===2 && token==='⊕') return names.get('Симметрическая разность')
    if (n===5 && token==='∘') return names.get('Композиция соответствий')
    if (n>=39 && token==='Σ') return names.get('Класс функций')
    if (token==='∼' && (n===9 || /отношение эквивалентност/i.test(s))) return names.get('Эквивалентность')
    if (token==='¬' && n>0 && n<=4) return names.get('Дополнение множества')
    if (token==='2ⁿ' && n>=26) return names.get('Число входных наборов')
    if (n>=26 && /^(xy|yz|xz|ab|bc|ac|xyz|abc)$/.test(token)) return names.get('Конъюнкция')
    if (token==='делит' && n===10) return names.get('Делимость')
    if (/^набор(а|у|ом|е|ы|ов|ах|ам|ами)?$/i.test(token) && n>=26 && n<=38 && !/^\s+операц/.test(after)) return names.get('Входной набор')
    if (/^класс(а|у|ом|е|ы|ов|ах|ам|ами)?$/i.test(token) && n===9) return names.get('Класс эквивалентности')
    if (/^класс(а|у|ом|е|ы|ов|ах|ам|ами)?$/i.test(token) && n>=39) return names.get('Класс функций')
    if (token==='Δ' && (n>=13 || /степен/.test(s))) return names.get('Максимальная степень')
    if (token==='×' && (/\d\s*$/.test(before)||/размер/.test(s))) return names.get('Матрица')
    if (token==='|' || token==='∣') {
      if (before.lastIndexOf('{')>before.lastIndexOf('}') && n<26) return names.get('Задание множества')
      if (n>=26 && logic && !/\|[A-Z]\|/.test(s)) return names.get('Штрих Шеффера')
      if (/^\s*[A-Z∅{𝒫]/u.test(after) || /[A-Z∅})]\s*$/.test(before) && before.includes('|')) return names.get('Мощность')
      if (n===10 || /делимост|делит/.test(s)) return names.get('Делимость')
      return names.get('Штрих Шеффера')
    }
    if (token==='M'||token==='S'||token==='L') {
      if (!(n>=39||/Поста|T₀|T₁|монотон|самодвойств|линейн/.test(s))) return
    }
    if (token==='U' && n>12) return
    if (token==='И'||token==='ИЛИ'||token==='НЕ') {
      if (!logic || token==='И' && /^\s*[а-яё]/.test(after) && !before.trim()) return
      return names.get({И:'Конъюнкция',ИЛИ:'Дизъюнкция',НЕ:'Отрицание'}[token])
    }
    if (/^степен/i.test(token)) {
      if (n>=13 && n<=25) return names.get('Степень вершины')
      if (n===32 || n===33) return names.get('Степень полинома')
    }
    if (/^поряд/.test(token) && n!==10 && !/отношен|нестрог|строг|линейн/.test(s)) return
    if (/^пересечени/i.test(token) && n===15) return names.get('Ячейка матрицы')
    if (/^пересечени/i.test(token) && n===25) return names.get('Пересечение рёбер')
    if (/^дополнени/.test(token) && n===16) return names.get('Дополнение графа')
    return signs.get(token)
  }
  const tokens=/K₃,₃|Kₘ,ₙ|B\(A\)|\[[axF]\]|χ[′″]|∃!|2[ᴬⁿ]|[ABR]ᶜ|A²|G̅|[Rf]⁻¹|f[*ᵈ]|d\(u,v\)|e\(v\)|[а-яёa-z][а-яёa-z0-9₀₁₂₃₄₅ₙ]*|[~<>Σ∑∈∉∅ℕℤℝ≤≥≠⩽⩾∪⋃∩⋂∖△⊖⊆⊇⊊⊂𝒫𝓟×∀∃⇒⇔⟹⟺Δ≺⪯∣∘≅δ⌈⌉χ¬∧⋀∨⋁⊕⨁→←↔∼≡↑|↓]/giu
  function matches(text,n) {
    const s=clean(text), out=[]
    let cursor=0
    for (const m of text.matchAll(tokens)) {
      const start=m.index
      if (start<cursor) continue
      const token=m[0]
      const word=wordAt(s,start)
      let e=word?.e || context(token,text,n,start)
      if (n===10 && e?.title==='Функциональная полнота') e=names.get('Линейный порядок')
      if (n===28 && /^лист/i.test(token)) continue
      if (n===18 && /^блок[а-я]*$/i.test(token)) e=names.get('Блок графа')
      if (e?.title==='Остаток от деления' && n===35) e=names.get('Остаточная функция')
      if (e?.title==='Равносильность' && n>0 && n<=4) e=names.get('Тождество множеств')
      if (e?.title==='Симметричность' && n===15) e=names.get('Симметричная матрица')
      if (e?.title==='График функции' && n>=5 && n<=10) e=names.get('График отношения')
      if (e?.title==='Эквивалентность' && n>=26) e=names.get('Равносильность')
      if (e?.title==='Однозначность' && n!==5 && n!==11 && n!==12) continue
      if (e?.title==='Образ' && /таким\s*$/i.test(text.slice(0,start))) continue
      if (word && word.end===start+token.length && /^(поряд|пересечени|дополнени)/i.test(token))
        e=context(token,text,n,start) || (word.e.title==='Порядок'?null:word.e)
      if (!e) continue
      cursor=word?.end || start+token.length
      out.push({start,end:cursor,e})
    }
    return out
  }
  const modal=document.createElement('dialog')
  modal.className='gl-dialog'
  modal.setAttribute('aria-labelledby','gl-heading')
  document.body.append(modal)
  const stack=[]
  let origin
  const byId = id=>entries[Number(id)]
  const titleOf=e=>esc(e.title)
  const close=()=>modal.close()
  const keyOf=e=>e.signs.length?' · '+esc(e.signs.slice(0,3).join('  ')):''
  const trigger=(e,label)=>`<button type="button" class="gl-choice" data-card="${e.i}">${label}</button>`
  function draw(view) {
    const {e,q='',list}=view
    const label=e?titleOf(e):list?'Знаки в формуле':'Словарь'
    modal.innerHTML=`<article>
      <div class="gl-head">
        ${stack.length>1?'<button type="button" class="gl-back">← Назад</button>':'<span>Дискретка</span>'}
        ${e||list?'<button type="button" class="gl-browse">Словарь</button>':''}
        <button type="button" class="gl-close" aria-label="Закрыть подсказку">×</button>
      </div>
      <div class="gl-content">
        <h2 tabindex="-1" id="gl-heading">${label}</h2>
        ${e?`<div class="gl-sub">Тема № ${e.lesson}${keyOf(e)}</div>
          <p>${esc(e.body)}</p><div class="gl-example"><b>Пример</b><p>${esc(e.example)}</p></div>
          <div class="gl-related"></div>`:list?`<div class="gl-list">${list.map(item=>trigger(item,titleOf(item)+keyOf(item))).join('')}</div>`:
          `<input type="search" aria-label="Найти термин или знак" placeholder="Например, биекция или ⊕">
           <div class="gl-sub" role="status"></div>
           <div class="gl-list"></div>`}
      </div></article>`
    modal.querySelector('.gl-close').onclick=close
    const back=modal.querySelector('.gl-back')
    if (back) back.onclick=()=>{stack.pop();draw(stack.at(-1))}
    const browse=modal.querySelector('.gl-browse')
    if (browse) browse.onclick=()=>show({})
    const input=modal.querySelector('input')
    if (input) {
      const results=modal.querySelector('.gl-list')
      const filter=()=>{
        view.q=input.value
        const part=clean(input.value.trim())
        const hit=part?wordAt(part,0)?.e:null
        const found=entries.filter(item=>item===hit || item.search.includes(part) || (part && clean(item.body).includes(part)))
        const score=item=>item===hit||item.signs.includes(input.value.trim())?0:clean(item.title).startsWith(part)?1:item.search.includes(part)?2:3
        found.sort((a,b)=>score(a)-score(b)||a.title.localeCompare(b.title,'ru'))
        modal.querySelector('.gl-sub').textContent=found.length?'Терминов в списке · '+found.length:'Попробуй часть слова или другое обозначение'
        results.innerHTML=found.map(item=>trigger(item,titleOf(item)+keyOf(item))).join('')
      }
      input.value=q
      input.oninput=filter
      filter()
      results.scrollTop=view.scroll||0
      results.onscroll=()=>view.scroll=results.scrollTop
    } else if (e) {
      for (const p of modal.querySelectorAll('.gl-content p')) markText(p.firstChild,e)
      const related=new Set(matches(e.body+' '+e.example,e.lesson).map(x=>x.e))
      related.delete(e)
      const group=modal.querySelector('.gl-related')
      if (related.size) group.innerHTML='<b>Связанные понятия</b><div>'+[...related].slice(0,4).map(t=>trigger(t,titleOf(t))).join('')+'</div>'
    }
    if (!modal.open) modal.showModal()
    ;(input || modal.querySelector('h2')).focus({preventScroll:true})
    modal.scrollTop=0
  }
  function show(view,anchor) {
    if (!modal.open) { origin=anchor;stack.length=0 }
    stack.push(view)
    draw(view)
  }
  modal.addEventListener('click',event=>{
    if (event.target===modal) return close()
    const card=event.target.closest('[data-card]')
    if (card) show({e:byId(card.dataset.card)})
  })
  modal.onclose=()=>{
    if (origin?.isConnected && !modal.open) origin.focus({preventScroll:true})
    origin=null
  }
  window.addEventListener('hashchange',()=>{if (modal.open) close()})

  function link(node,e) {
    node.dataset.gl=String(e.i)
    node.classList.add('gl-ref')
    node.setAttribute('aria-haspopup','dialog')
    node.setAttribute('role','button')
    node.tabIndex=0
  }
  function markText(node,card) {
    const text=node.data
    if (!text.trim()) return
    const hits=matches(text,card?.lesson ?? numberOf(node.parentElement)).filter(hit=>hit.e!==card)
    if (!hits.length) return
    const frag=document.createDocumentFragment()
    let last=0
    for (const {start,end,e} of hits) {
      if (start>last) frag.append(text.slice(last,start))
      const span=document.createElement(card?'button':'span')
      if (card) {
        span.className='gl-ref'
        span.type='button'
        span.dataset.card=e.i
      } else link(span,e)
      span.textContent=text.slice(start,end)
      frag.append(span)
      last=end
    }
    if (last<text.length) frag.append(text.slice(last))
    node.replaceWith(frag)
  }

  // У KaTeX сохраняем исходное дерево формулы и невидимую разметку MathML.
  const formulaMap = new WeakMap()
  function formula(node) {
    if (formulaMap.has(node)) return
    const visual=node.querySelector('.katex-html')
    if (!visual) return
    const n=numberOf(node), s=visual.textContent
    const items=new Map()
    for (const span of visual.querySelectorAll('span')) {
      if (span.childElementCount) continue
      const token=span.textContent.trim()
      if (!token) continue
      let e=context(token,s,n,s.indexOf(token))
      if (token==='∣' && !/[a-z]\s*∣\s*[a-z]/i.test(s) && /[∨∧→↓⊕]/.test(s)) e=names.get('Штрих Шеффера')
      if ((token==='∣'||token==='|') && /[∣|].+[∣|]/.test(s) && !/[∨∧→↓⊕]/.test(s)) e=names.get('Мощность')
      if (e) {items.set(span,e);span.classList.add('gl-sign')}
    }
    for (const part of visual.querySelectorAll('.overline,.accent')) {
      const v=part.textContent.trim()
      const name=/^G/.test(v)?'Дополнение графа':/^[ABR]/.test(v)?'Дополнение множества':'Отрицание'
      items.set(part,names.get(name))
      part.classList.add('gl-sign')
    }
    formulaMap.set(node,items)
    if (!items.size) return
    node.classList.add('gl-math')
    node.setAttribute('aria-haspopup','dialog')
    node.tabIndex=0
  }
  function activate(el,target) {
    if (el.classList.contains('gl-open')) return show({},el)
    if (el.hasAttribute('data-gl')) return show({e:byId(el.dataset.gl)},el)
    const items=formulaMap.get(el)
    if (!items) return
    const e=items.get(target.closest('.gl-sign'))
    const list=[...new Set(items.values())]
    show(e?{e}:list.length===1?{e:list[0]}:{list},el)
  }
  const action='.gl-ref,.gl-open,.gl-math'
  app.addEventListener('click',event=>{
    const el=event.target.closest(action)
    if (!el || !window.getSelection().isCollapsed) return
    activate(el,event.target)
  })
  app.addEventListener('keydown',event=>{
    if (!['Enter',' '].includes(event.key) || !event.target.matches('.gl-ref,.gl-math')) return
    event.preventDefault()
    activate(event.target,event.target)
  })

  // Не меняем кнопки упражнений, редактируемый текст, рисунки и заголовки раскрывающихся блоков.
  const skip='.theory-picker,.source-pages,.source-gap,.source-nav,.ug-fig,button,a,summary,label,input,textarea,select,script,style,svg,math,[contenteditable],.gl-ref,.gl-math,.gl-intro,.xp-toolbar,.tk-exercise,.lawDrill,.tk-nums,.tk-counter,.xp-title,.tag,.xp-entry,.xp-days,[data-id]>h3,.tk-heading,.tk-mode,.tk-label'
  function scan(root) {
    if (!root.isConnected || root.closest(skip+' ,details:not([open]),[hidden]')) return
    const tasks=[]
    const walk=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{
      acceptNode(node) {
        if (node.nodeType===3) return NodeFilter.FILTER_ACCEPT
        if (node.matches(skip+' ,details:not([open]),[hidden]')) return NodeFilter.FILTER_REJECT
        if (node.matches('.katex,.overbar')) {tasks.push(node);return NodeFilter.FILTER_REJECT}
        return NodeFilter.FILTER_SKIP
      }
    })
    let node
    while ((node=walk.nextNode())) tasks.push(node)
    for (const item of tasks) {
      if (item.nodeType===3) markText(item)
      else if (item.classList.contains('katex')) formula(item)
      else link(item,names.get(item.textContent==='G'?'Дополнение графа':/^[ABR]/.test(item.textContent)?'Дополнение множества':'Отрицание'))
    }
  }
  function mount() {
    const toolbar=app.querySelector('.xp-toolbar')
    const entry=toolbar||app.querySelector('.study .return,.tk-title .tk-links,.tk-return,.laws .return')
    if (entry && !entry.querySelector('.gl-open')) {
      const button=document.createElement('button')
      button.type='button'
      button.className='gl-open'
      button.title='Словарь терминов и знаков'
      button.setAttribute('aria-label',button.title)
      button.setAttribute('aria-haspopup','dialog')
      button.innerHTML=icon('guide',19)
      entry.append(button)
    }
    const how=app.querySelector('.xp-how')
    if (how && !app.querySelector('.gl-intro')) {
      const tip=document.createElement('div')
      tip.className='gl-intro'
      tip.innerHTML=icon('guide',17)+'<span>Нажми на <button type="button" class="gl-open gl-sample">слово с пунктиром</button> или знак в формуле, чтобы увидеть объяснение и пример.</span>'
      app.querySelector('.xp-path').prepend(tip)
    }
    if (route==='guide' && !app.querySelector('.gl-open')) {
      app.querySelector('.sub')?.insertAdjacentHTML('afterend','<button class="gl-open gl-index" type="button">Открыть словарь терминов и знаков</button>')
    }
  }
  const observer=new MutationObserver(records=>{
    const roots=new Set()
    for (const r of records) {
      if (!r.target.isConnected || r.type==='childList' && !r.addedNodes.length) continue
      roots.add(r.target)
    }
    if (!roots.size) return
    observer.disconnect()
    if (roots.has(app)) mount()
    for (const root of roots) {
      if (roots.has(app) && root!==app) continue
      scan(root)
    }
    observe()
  })
  function observe() {
    observer.observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['open','hidden']})
  }
  mount()
  scan(app)
  observe()
})()
