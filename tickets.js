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
  function read(id) {
    try { return JSON.parse(localStorage.getItem(key(id))) || {} } catch { return {} }
  }
  function write(id, fields) {
    try {
      localStorage.setItem(key(id), JSON.stringify({...read(id), ...fields}))
      return true
    } catch {
      document.querySelector('.tk-alert').textContent = 'Хранилище недоступно. Записи сохранятся только до смены билета.'
      return false
    }
  }

  function picker(ticket) {
    const done = tickets.filter(t => read(t.id).done)
    return `<aside class="tk-pick" aria-label="Выбор билета">
      <div class="tk-art"><img width="360" height="164" alt="" src="tickets-art.svg"></div>
      <button class="btn tk-random">${glyph('shuffle')}Вытянуть билет</button>
      <div class="tk-label"><strong>Все билеты</strong><span>Изучено ${done.length} из ${tickets.length}</span></div>
      <div class="tk-nums">${tickets.map(t => `<a href="${url(t)}" ${t===ticket?'aria-current="page"':''}
        aria-label="Билет № ${t.number}${done.includes(t)?', изучен':''}">${t.number}${done.includes(t)?icon('check',13):''}</a>`).join('')}</div>
      <p>На фото два разных билета № 3. В 3А задача по графам, в 3Б — по множествам. № 10 и 11 в подборке нет.</p>
    </aside>`
  }
  function question(ticket, i) {
    const written = i===2
    const prompt = ticket.questions[i]
    const graphData = ticket.graph ? '<div class="tk-edges">Рёбра и их концы</div>' + edges + `<details class="tk-graph"><summary>Посмотреть граф ${glyph('down')}</summary>
      <div role="img" aria-label="Граф из таблицы рёбер">${graph}</div></details>` : ''
    return `<section class="tk-task">
      <div class="tk-heading"><span class="tk-index">${i+1}</span><div class="tk-mode ${written?'tk-written':''}">${icon(written?'pen':'mic',16)}${written?'Письменно':'Устно'}</div></div>
      <h3>${math(prompt)}</h3>
      ${written?`<div class="tk-text">${graphData}${math(ticket.given)}</div>
        <details class="tk-draft" ${read(ticket.id).notes?'open':''}><summary>${icon('pen',17)} Черновик ${glyph('down')}</summary>
        <textarea aria-label="Черновик решения" placeholder="Запиши ход решения. Черновик сохранится в этом браузере.">${esc(read(ticket.id).notes||'')}</textarea></details>`:''}
      <details class="tk-answer"><summary><span>Показать ${written?'решение':'ответ'}</span><span>Скрыть ${written?'решение':'ответ'}</span>${glyph('down')}</summary>
        <div class="tk-text">${math(ticket.answers[i])}
        ${written?'':`<a class="tk-lesson" href="#lesson/${ticket.lessons[i]}">${icon('course',18)} Перейти к уроку № ${ticket.lessons[i]}${glyph('right')}</a>`}
        </div></details>
    </section>`
  }
  function render(id) {
    current = tickets.find(t => t.id===id) || tickets[0]
    const idx = tickets.indexOf(current)
    const prev = tickets.at(idx-1), next = tickets[(idx+1)%tickets.length]
    const label = 'Билет № ' + current.number
    app.innerHTML = `<div class="tk">
      <div class="tk-title"><div><h1>Экзаменационные билеты</h1>
        <p>13 билетов УГНТУ · Два устных вопроса и одна письменная задача</p></div>
        <a class="tk-pdf" href="tickets.pdf" download="Дискретная математика — билеты.pdf">${glyph('download')}Все билеты в PDF</a>
      </div>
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
          ${current.questions.map((_,i)=>question(current,i)).join('')}
          <div class="tk-finish">
            <label><input type="checkbox" ${read(current.id).done?'checked':''}> Билет изучен</label>
            <a href="${url(next)}">К билету № ${next.number} ${glyph('right')}</a>
          </div>
          <div class="tk-alert" role="status"></div>
        </article>
      </div>
    </div>`
    app.querySelectorAll('.tk-text .scroll,.tk-text .eq').forEach(el => {
      el.tabIndex = 0
      el.setAttribute('role','group')
      el.setAttribute('aria-label', el.classList.contains('eq') ? 'Формула' : 'Таблица')
    })
    $('.tk-arrows button').onclick = () => window.print()
    $('.tk-draft textarea').oninput = e => write(current.id, {notes:e.target.value})
    $('.tk-finish input').onchange = e => {
      if (write(current.id, {done:e.target.checked})) $('.tk-pick').outerHTML = picker(current)
    }
    $('.tk').onclick = e => {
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
  return {render, title:()=> 'Билет № '+current.number}
})()
