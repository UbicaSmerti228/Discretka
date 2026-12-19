// Режимы используют один и тот же урок, задания и черновики. При смене режима
// переключаем видимость, не заменяя разметку уже решённых заданий.
const Theory = (() => {
  const key = 'discretika.theory'
  const pdf = 'SPUT_Diskretka.pdf'
  let mode = 'original'
  try { if (localStorage.getItem(key)==='guide') mode='guide' } catch {}
  document.documentElement.dataset.theory = mode

  function select(value) {
    if (!['original','guide'].includes(value)) return
    mode=value
    document.documentElement.dataset.theory = mode
    document.querySelectorAll('.source-tabs button[data-version]').forEach(button=>{
      button.setAttribute('aria-pressed',String(button.dataset.version===mode))
    })
    try { localStorage.setItem(key,mode) } catch {}
  }

  const pdfLink = (page,text) =>
    `<a class="source-link" href="${pdf}#page=${page}" target="_blank" rel="noopener">${text} ${icon('external',15)}</a>`

  function picker(compact=false) {
    const button = (value,num,title) =>
      `<button type="button" data-version="${value}" aria-pressed="${mode===value}">
         <span>${num}</span>${title}</button>`
    return `<div class="theory-picker${compact?' local-picker':''}">
      ${compact?'':`<div class="source-name">${icon('course',23)}<div><b>Теория к зачёту</b>
        <div>${pdfLink(1,'Весь конспект · 62 стр.')}</div></div></div>`}
      <div class="source-tabs" role="group" aria-label="Вариант теории">
        ${button('original',1,'Оригинал УГНТУ')}
        ${button('guide',2,'С пояснениями')}
      </div>
    </div>`
  }

  function range(n) {
    const pages = originalPages[n]
    if (!pages.length) return 'Нет в PDF'
    return 'Стр. '+pages[0][0]+(pages.length===1?'':'–'+pages.at(-1)[0])
  }

  function source(n) {
    const pages=originalPages[n]
    if (!pages.length) return `<div class="original-only source-gap">
      <b>В конспекте пропущен вопрос № 40</b>
      <p>На ${pdfLink(60,'странице 60')} после № 39 идёт № 41. Вопрос о базисах есть в билете 3А.</p>
      <p>В оригинале смотри <a href="#lesson/39/original">определение базиса в № 39</a> и
        <a href="#lesson/32/original">примеры в базисе Жегалкина в № 32</a>.</p>
      <button type="button" class="link" data-version="guide">Открыть вариант 2 с разбором →</button></div>`
    return `<div class="original-only source-pages" data-source="${n}">
      <div class="source-head"><b>${icon('course',18)} УГНТУ · № ${n}</b>
        ${pdfLink(pages[0][0],'Открыть PDF')}</div>
      ${pages.map(([p,file,w,h],i)=>`<figure>
        <figcaption><span>Страница ${p}</span>
          <button type="button" data-zoom-page="${i}">${icon('search',15)} Увеличить</button>
        </figcaption>
        <button type="button" class="source-page" data-zoom-page="${i}" aria-label="Увеличить страницу ${p}">
          <img loading="lazy" decoding="async" width="${w}" height="${h}" src="original/${file}.webp"
            alt="Вопрос № ${n}. ${esc(lesson(n).title)}. Конспект УГНТУ, стр. ${p}">
        </button>
      </figure>`).join('')}
    </div>`
  }

  function pair(n,html) {
    return `<div class="theory-pair">${picker(true)}${source(n)}<div class="guide-only">${html}</div></div>`
  }

  // Полноэкранное чтение с масштабом, переходами внутри вопроса и доступом к PDF.
  const viewer=document.createElement('dialog')
  viewer.className='source-viewer'
  viewer.setAttribute('aria-label','Страницы конспекта УГНТУ')
  viewer.innerHTML=`<div class="source-tools">
    <strong aria-live="polite"></strong>
    <div><button data-zoom="-1" aria-label="Уменьшить">−</button>
    <button data-zoom="0" aria-label="По ширине"></button>
    <button data-zoom="1" aria-label="Увеличить">+</button></div>
    <button data-close aria-label="Закрыть" autofocus>×</button></div>
    <div class="source-scroll" tabindex="0"><img alt=""></div>
    <div class="source-tools"><button data-move="-1">← Назад</button>
    <span></span><button data-move="1">Дальше →</button></div>`
  document.body.append(viewer)
  const find=s=>viewer.querySelector(s)
  const scroll=find('.source-scroll'), picture=find('img')
  let number, pageIndex, zoom
  function scale(change) {
    const previous=zoom
    zoom=change?Math.min(4,Math.max(1,zoom+change*0.5)):1
    picture.style.width=zoom*100+'%'
    find('[data-zoom="0"]').textContent=Math.round(zoom*100)+'%'
    find('[data-zoom="-1"]').disabled=zoom===1
    find('[data-zoom="1"]').disabled=zoom===4
    if (scroll.scrollTop) scroll.scrollTop=(scroll.scrollTop+scroll.clientHeight/2)*zoom/previous-scroll.clientHeight/2
    if (scroll.scrollLeft) scroll.scrollLeft=(scroll.scrollLeft+scroll.clientWidth/2)*zoom/previous-scroll.clientWidth/2
  }
  function show(index) {
    const pages=originalPages[number]
    if (!pages[index]) return
    pageIndex=index
    const [page,file,w,h]=pages[index]
    picture.width=w
    picture.height=h
    picture.alt=lesson(number).title+' · стр. '+page
    picture.src='original/'+file+'.webp'
    find('strong').textContent='№ '+number+' · стр. '+page
    find('[data-move="-1"]').disabled=index===0
    find('[data-move="1"]').disabled=index===pages.length-1
    find('.source-tools span').innerHTML=pdfLink(page,'В PDF')
    scroll.scrollTo(0,0)
  }
  viewer.onclick=e=>{
    const button=e.target.closest('button')
    if (!button) return
    if (button.hasAttribute('data-close')) viewer.close()
    if (button.hasAttribute('data-zoom')) scale(+button.dataset.zoom)
    if (button.hasAttribute('data-move')) show(pageIndex+Number(button.dataset.move))
  }
  viewer.onkeydown=e=>{
    if (zoom!==1) return
    if (e.key==='ArrowRight') show(pageIndex+1)
    if (e.key==='ArrowLeft') show(pageIndex-1)
  }
  window.addEventListener('hashchange',()=>viewer.close())
  document.addEventListener('click',e=>{
    const button=e.target.closest('#app button')
    if (!button) return
    if (button.dataset.version) {
      const holder=button.closest('.theory-pair,.theory-picker,.study')
      const anchor=holder.querySelector('.source-tabs')
      const top=anchor.getBoundingClientRect().top
      select(button.dataset.version)
      // В длинном билете смена варианта меняет высоту предыдущих ответов.
      if (button.getClientRects().length) {
        window.scrollBy({top:anchor.getBoundingClientRect().top-top,behavior:'instant'})
      } else {
        anchor.querySelector('[data-version="guide"]').focus({preventScroll:true})
        anchor.scrollIntoView({block:'center'})
      }
      if (route==='lesson') follow()
    }
    if (button.hasAttribute('data-zoom-page')) {
      number=Number(button.closest('[data-source]').dataset.source)
      viewer.showModal()
      zoom=1
      scale(0)
      show(+button.dataset.zoomPage)
    }
  })
  return {picker,source,pair,range,select,get original(){return mode==='original'}}
})()
