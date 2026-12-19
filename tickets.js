const Tickets = (() => {
  const { tickets, graph, edges } = examPapers
  const paths = {
    left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7',
    down: 'M5 9l7 7 7-7', download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
    shuffle: 'M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3-1 5-4m4-6q2-2 4-2h3m-3-3 3 3-3 3',
    print: 'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11.5h1'
  }
  const glyph = name => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`
  const math = html => html.replace(/\$([^$]+)\$/g, (_, tex) =>
    katex.renderToString(tex.replaceAll('–','\\text{–}'), {strict:'ignore',throwOnError:false}))
  let current
  const url = ticket => '#tickets/' + ticket.id
  const key = id => 'discretika.paper.' + id
  const volatile = new Map()
  function read(id) {
    if (volatile.has(id)) return volatile.get(id)
    try { return JSON.parse(localStorage.getItem(key(id))) || {} } catch { return {} }
  }
  function write(id, fields) {
    try {
      localStorage.setItem(key(id), JSON.stringify({...read(id), ...fields}))
      volatile.delete(id)
      return true
    } catch {
      volatile.set(id,{...read(id),...fields})
      warnStorage()
      return true
    }
  }

  function warnStorage() {
    if (volatile.size) $('.tk-alert').textContent = 'Хранилище недоступно. Новые записи сохранятся только до перезагрузки страницы.'
  }
  // Статус вопроса ведём отдельно от отметки «Билет изучен».
  const cards = tickets.flatMap(ticket => ticket.questions.map((prompt,i) => ({ticket,i,prompt})))
  const rating = ({ticket,i}) => read(ticket.id)['q'+i]
  const flagged = () => cards.filter(c=>rating(c)==='again')
  const known = () => cards.filter(c=>rating(c)==='known')
  const reviewLink = () => `<a class="tk-recall" href="#tickets/review">
    ${icon('course',19)} Быстрый повтор<span>${known().length} / ${cards.length}</span></a>`
  const hint = (ticket,i) => `<details class="tk-hint ${i<2?'guide-only':''}"><summary>Подсказка ${glyph('down')}</summary>
    <div>${math(recallNotes[ticket.id][i][0])}</div></details>`
  const given = ticket => (ticket.graph ? '<div class="tk-edges">Рёбра и их концы</div>' + edges +
    `<details class="tk-graph"><summary>Посмотреть граф ${glyph('down')}</summary>
      <div role="img" aria-label="Граф из таблицы рёбер">${graph}</div></details>` : '') + math(ticket.given)
  function mark(ticket,i) {
    const active=rating({ticket,i})==='again'
    return `<button class="tk-flag" data-flag="${i}" aria-pressed="${active}"
      aria-label="Повторить вопрос ${i+1} отдельно">${active?icon('check',16):'+ '} ${active?'На повторе':'Повторить'}</button>`
  }
  function focusTables() {
    app.querySelectorAll('.tk-text .scroll,.tk-text .eq').forEach(el => {
      el.tabIndex = 0
      el.setAttribute('role','group')
      el.setAttribute('aria-label', el.classList.contains('eq') ? 'Формула' : 'Таблица')
    })
  }
  const decks = {
    all: ['Все', () => cards],
    oral: ['Устные', () => cards.filter(c=>c.i<2)],
    tasks: ['Письменные', () => cards.filter(c=>c.i===2)],
    again: ['На повторе', flagged]
  }
  let session
  function begin(mode) {
    const pool=decks[mode][1]()
    // Сначала возвращаем отмеченные вопросы, затем новые, затем знакомые.
    const queue=shuffle(pool).sort((a,b)=>score(a)-score(b))
    function score(c) {return rating(c)==='again'?0:rating(c)==='known'?2:1}
    session={mode,queue,at:0,correct:0}
    study()
  }
  function study() {
    const {mode,queue,at,correct}=session
    const card=queue[at]
    const passed=known().length
    app.innerHTML=`<div class="tk tk-study">
      <div class="tk-return"><a href="#tickets">${glyph('left')} Билеты с фото</a><span>Помню ${passed} из ${cards.length}</span></div>
      <h1>Быстрый повтор</h1>
      <p class="tk-intro">Ответь по памяти, сверь ответ и отметь, что стоит повторить.</p>
      ${Theory.picker()}<div class="tk-decks" role="group" aria-label="Выбор вопросов">${Object.entries(decks).map(([k,[name,list]])=>
        `<button data-deck="${k}" aria-pressed="${k===mode}">${name} <span>${list().length}</span></button>`).join('')}</div>
      <article class="tk-paper">
       ${card?reviewQuestion(card,at,queue.length):`
         <div class="tk-end"><h2 tabindex="-1">${queue.length?'Серия завершена':'Список для повтора пуст'}</h2>
         <p>${queue.length?'Ты отметил «Помню» для '+correct+' из '+queue.length+' вопросов этой серии.':'Нажми «Повторить» рядом с вопросом в билете или после ответа в карточке.'}</p>
         ${flagged().length?`<button class="btn" data-deck="again">Повторить сложные · ${flagged().length}</button>`:''}
         <button class="btn alt" data-deck="all">Новая серия</button></div>`}
       <div class="tk-alert" role="status"></div>
      </article>
    </div>`
    focusTables()
    warnStorage()
    const root=$('.tk-study')
    root.querySelectorAll('[data-deck]').forEach(btn=>btn.onclick=()=>{
      if (btn.getAttribute('aria-pressed')!=='true') begin(btn.dataset.deck)
    })
    if (card) {
      if (card.i===2) PaperPractice.bind(root.querySelector('.tk-practice'),card.ticket.id)
      root.querySelector('.tk-uncover').onclick=()=>{
        root.querySelector('.tk-uncover').hidden=true
        root.querySelector('.tk-hint').open=false
        const practice=root.querySelector('.tk-practice')
        if (practice) practice.open=false
        const short=root.querySelector('.tk-short')
        short.hidden=false
        short.focus({preventScroll:true})
        if (short.getBoundingClientRect().bottom>innerHeight) short.scrollIntoView({block:'nearest'})
      }
      root.querySelectorAll('[data-rate]').forEach(btn=>btn.onclick=()=>{
        const value=btn.dataset.rate
        write(card.ticket.id,{['q'+card.i]:value})
        if (value==='known') session.correct++
        session.at++
        study()
      })
    }
    const heading=root.querySelector('h2')
    heading.focus({preventScroll:true})
    if (at && root.querySelector('article').getBoundingClientRect().top<0) root.querySelector('article').scrollIntoView()
    else if (!at) scrollTo(0,0)
  }
  function reviewQuestion({ticket,i,prompt},at,count) {
    const explanation=`<div class="tk-quick"><strong>${i===2?'Ключ к решению':'Суть ответа'}</strong>${math(recallNotes[ticket.id][i][1])}</div>
        <details class="tk-answer"><summary>Полный разбор ${glyph('down')}</summary><div class="tk-text">${math(ticket.answers[i])}</div></details>`
    return `<div class="tk-counter"><a href="${url(ticket)}">Билет № ${ticket.number} · ${i===2?'Письменно':'Устно'} ${glyph('right')}</a><span>${at+1} из ${count}</span></div>
      <div class="track"><i style="width:${100*(at+1)/count}%"></i></div>
      <h2 tabindex="-1">${math(prompt)}</h2>
      ${i===2?`<div class="tk-text">${given(ticket)}</div>${PaperPractice.view(ticket.id)}`:''}
      ${hint(ticket,i)}
      <button class="btn tk-uncover">Сверить ответ ${glyph('down')}</button>
      <div class="tk-short" tabindex="-1" hidden>
        ${i===2?explanation:Theory.pair(ticket.lessons[i],explanation)}
        <div class="tk-grade"><button class="btn alt" data-rate="again">Повторить</button><button class="btn" data-rate="known">${icon('check')} Помню</button></div>
      </div>`
  }

  function picker(ticket) {
    const done = tickets.filter(t => read(t.id).done)
    return `<aside class="tk-pick" aria-label="Выбор билета">
      <div class="tk-art"><img width="360" height="164" alt="" src="tickets-art.svg"></div>
      <button class="btn tk-random">${glyph('shuffle')}Вытянуть билет</button>
      <div class="tk-label"><strong>Билеты с фото</strong><span>Изучено ${done.length} из ${tickets.length}</span></div>
      <div class="tk-nums">${tickets.map(t => `<a href="${url(t)}" ${t===ticket?'aria-current="page"':''}
        aria-label="Билет № ${t.number}${done.includes(t)?', изучен':''}">${t.number}${done.includes(t)?icon('check',13):''}</a>`).join('')}</div>
      ${flagged().length?`<a class="tk-tough" href="#tickets/again">Повторить сложные · ${flagged().length} ${glyph('right')}</a>`:''}
      <p>3А — графы, 3Б — множества. Доступна только часть набора. <a class="link" href="#express/4">Все 42 темы в учебных вариантах →</a></p>
    </aside>`
  }
  function question(ticket, i, compact = false) {
    const written = i===2
    const prompt = ticket.questions[i]
    // Контекст нужен для неоднозначных обозначений в тексте и формулах.
    const topic = ticket.lessons[i] ?? ({1:20,2:38,'3a':22,'3b':2,4:37,5:18,6:13,7:29,8:15,9:31,12:4,13:8,14:6,18:35})[ticket.id]
    const explanation=`<div class="tk-text">${math(ticket.answers[i])}
        ${written||compact?'':Usptu.supplement(topic)}
        ${written||compact?'':`<a class="tk-lesson" href="#lesson/${topic}">${icon('course',18)} Перейти к уроку № ${topic}${glyph('right')}</a>`}
        </div>`
    return `<section class="tk-task" data-gl-lesson="${topic||0}">
      <div class="tk-heading"><span class="tk-index">${i+1}</span><div class="tk-mode ${written?'tk-written':''}">${icon(written?'pen':'mic',16)}${written?'Письменно':'Устно'}</div>${compact?'':mark(ticket,i)}</div>
      <h3>${math(prompt)}</h3>
      ${written?`<div class="tk-text">${given(ticket)}</div>
        ${PaperPractice.view(ticket.id)}
        <details class="tk-draft" ${read(ticket.id).notes?'open':''}><summary>${icon('pen',17)} Черновик ${glyph('down')}</summary>
        <textarea aria-label="Черновик решения" placeholder="Запиши ход решения. Черновик сохранится в этом браузере.">${esc(read(ticket.id).notes||'')}</textarea></details>`:''}
      ${hint(ticket,i)}
      <details class="tk-answer" ${!written&&!compact&&Theory.original?'open':''}>
        <summary><span>Показать ${written?'решение':'ответ'}</span><span>Скрыть ${written?'решение':'ответ'}</span>${glyph('down')}</summary>
        ${written?explanation:Theory.pair(topic,explanation)}
      </details>
    </section>`
  }
  function render(id) {
    if (id==='review'||id==='again') {
      current=null
      return begin(id==='again'?'again':'all')
    }
    current = tickets.find(t => t.id===id) || tickets[0]
    const idx = tickets.indexOf(current)
    const prev = tickets.at(idx-1), next = tickets[(idx+1)%tickets.length]
    const label = 'Билет № ' + current.number
    app.innerHTML = `<div class="tk">
      <div class="tk-title"><div><h1>Экзаменационные билеты</h1>
        <p>${tickets.length} билетов с фото · Два устных вопроса и одна письменная задача</p></div>
        <div class="tk-links">${reviewLink()}<a class="tk-pdf" href="tickets.pdf?v=18" download="Дискретная математика — билеты.pdf">${glyph('download')}Билеты и решения · PDF</a></div>
      </div>
      ${Theory.picker()}
      <div class="tk-layout">
        ${picker(current)}
        <article class="tk-paper">
          <div class="tk-head">
            <div><div class="tk-kicker">Дискретная математика</div><h2 tabindex="-1">${label}</h2></div>
            <div class="tk-arrows">
              <button class="icon" aria-label="Распечатать задания" title="Распечатать задания">${glyph('print')}</button>
              <a class="icon" aria-label="Предыдущий билет № ${prev.number}" href="${url(prev)}">${glyph('left')}</a>
              <a class="icon" aria-label="Следующий билет № ${next.number}" href="${url(next)}">${glyph('right')}</a>
            </div>
          </div>
          <div class="source-nav" role="group" aria-label="Перейти к вопросу">
            ${['1 · Устно','2 · Устно','3 · Задача'].map((name,i)=>`<button data-task="${i}">${name}</button>`).join('')}
          </div>
          ${current.questions.map((_,i)=>question(current,i)).join('')}
          <div class="tk-finish">
            <label><input type="checkbox" ${read(current.id).done?'checked':''}> Билет изучен</label>
            <a href="${url(next)}">К билету № ${next.number} ${glyph('right')}</a>
          </div>
          <div class="tk-alert" role="status"></div>
        </article>
      </div>
    </div>`
    focusTables()
    warnStorage()
    PaperPractice.bind($('.tk-practice'),current.id)
    $('.tk-arrows button').onclick = () => window.print()
    $('.tk-draft textarea').oninput = e => write(current.id, {notes:e.target.value})
    $('.tk-finish input').onchange = e => {
      if (write(current.id, {done:e.target.checked})) $('.tk-pick').outerHTML = picker(current)
    }
    $('.tk').onclick = e => {
      const shortcut=e.target.closest('[data-task]')
      if (shortcut) {
        const task=app.querySelectorAll('.tk-paper > .tk-task')[shortcut.dataset.task]
        if (shortcut.dataset.task!=='2') task.querySelector('.tk-answer').open=true
        task.tabIndex=-1
        task.focus({preventScroll:true})
        task.scrollIntoView({block:'start'})
      }
      const flag=e.target.closest('[data-flag]')
      if (flag) {
        const i=+flag.dataset.flag
        const value=flag.getAttribute('aria-pressed')==='true' ? null : 'again'
        write(current.id,{['q'+i]:value})
        flag.outerHTML=mark(current,i)
        $('.tk-pick').outerHTML=picker(current)
        $('.tk-recall').outerHTML=reviewLink()
        $(`[data-flag="${i}"]`).focus({preventScroll:true})
      }
      if (e.target.closest('.tk-random')) {
        const rest = tickets.filter(t => t!==current)
        const fresh = rest.filter(t => !read(t.id).done)
        const pool = fresh.length ? fresh : rest
        location.hash = url(pool[Math.floor(Math.random()*pool.length)])
      }
    }
    if (id) {
      const heading = $('.tk-head h2')
      heading.focus({preventScroll:true})
      if (matchMedia('(max-width: 860px)').matches) {
        requestAnimationFrame(() => { if (heading.isConnected) $('.tk-paper').scrollIntoView() })
      }
    }
  }
  // В экспресс-курсе используем те же условия, разборы и черновики.
  function oral(root,id,i) {
    const t=tickets.find(t=>t.id===id)
    root.innerHTML=question(t,i,true)
    focusTables()
  }
  function embed(root, id, full) {
    const ticket = tickets.find(t => t.id === id)
    const theory = () => [0,1].map(i=>question(ticket,i,true)).join('')
    root.innerHTML = full ? theory()+question(ticket,2,true) :
      question(ticket,2,true)+'<details class="tk-theory"><summary>Оба устных вопроса этого билета '+glyph('down')+'</summary><div></div></details>'
    const extra=root.querySelector('.tk-theory')
    if (extra) extra.ontoggle=()=>{
      if (!extra.open || extra.lastElementChild.hasChildNodes()) return
      extra.lastElementChild.innerHTML=theory()
      focusTables()
    }
    PaperPractice.bind(root.querySelector('.tk-practice'),id)
    root.querySelector('textarea').oninput = e => write(id,{notes:e.target.value})
    focusTables()
    warnStorage()
  }
  return {render, embed, oral, title:()=>current?'Билет № '+current.number:'Быстрый повтор'}
})()
