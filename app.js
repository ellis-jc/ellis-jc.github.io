const $ = (s, el = document) => el.querySelector(s)
const all = (s, el = document) => [...el.querySelectorAll(s)]
const gallery = $('#gallery'),
  detail = $('#detail'),
  shell = $('#shell'),
  player = $('#player')
const groups = ['All', 'Featured', 'Products', 'Experiments', 'Tools', 'Games']

const find = (id) => projects.find((p) => p.id === id)
const arrow =
  '<svg class="arrow" viewBox="0 0 16 16" stroke="currentColor" stroke-width="1.45" fill="none" aria-hidden="true"><path d="M3 13L13 3M3.5 3H13v9.5"/></svg>'
const groupOf = (g) =>
  projects.filter(
    (p) => g === 'All' || (g === 'Featured' ? p.highlight : p.category === g),
  )
let group = 'All',
  visible = projects,
  opener,
  returnURL
const statusFilter = $('#statusFilter'),
  order = $('#order')
const tone = (s) =>
  ({
    Product: 'mint',
    Service: 'purple',
    'Building now': 'mint',
    'For myself': 'sky',
    Playable: 'peach',
    'Open source': 'mint',
    Benchmark: 'purple',
    Experiment: 'purple',
    Retired: 'ash',
    Dead: 'ash',
    Archived: 'ash',
  })[s] || 'sand'
const active = (p) =>
  p.ongoing &&
  ['Building now', 'Active', 'Product', 'Still using it'].includes(p.status)
const shortDate = (date) =>
  new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date))
const days = (p) => p.activity?.weeks.reduce((total, n) => total + n, 0) ?? -1
const snapshot = projects.find((p) => p.activity)?.activity.asOf
const byUpdate = (a, b) =>
  (b.activity?.last || '').localeCompare(a.activity?.last || '')
function compare(a, b) {
  const newest = b.date.localeCompare(a.date)
  if (order.value === 'old') return -newest
  if (order.value === 'recent') return byUpdate(a, b) || newest
  if (order.value === 'active')
    return days(b) - days(a) || byUpdate(a, b) || newest
  return newest
}
const ranked = () => ['active', 'recent'].includes(order.value)
function lastChange(p) {
  if (!p.activity) return 'History unavailable'
  const count = days(p)
  return order.value === 'active'
    ? count + ' active ' + (count === 1 ? 'day' : 'days')
    : 'Updated ' + shortDate(p.activity.last)
}
const dateLabel = (p) => {
  if (active(p)) return p.year + '–present'
  const [y, m, d] = p.date.split('-')
  if (!m) return p.period ? y + ' · ' + p.period : y
  return [
    d && Number(d),
    'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[m - 1],
    y,
  ]
    .filter(Boolean)
    .join(' ')
}
const labels = (p, showDate = true) =>
  `<div class="labels"><span class="badge ${tone(p.status)}">${p.status}</span>${showDate ? '<span>' + dateLabel(p) + '</span>' : ''}${p.parent && find(p.parent) ? '<span class="parent">Spring Prompt</span>' : ''}</div>`
for (const name of [...new Set(projects.map((p) => p.status))].sort())
  statusFilter.add(new Option(name, name))
statusFilter.onchange = () => show('All')
order.onchange = () => show(group)
function show(g) {
  group = g
  const subset = (name) =>
    groupOf(name).filter(
      (p) => !statusFilter.value || p.status === statusFilter.value,
    )
  visible = subset(g)
  visible.sort(compare)
  $('#ranking-note').hidden = !ranked()
  if (ranked()) {
    const n = visible.filter((p) => p.activity).length
    const how =
      order.value === 'active'
        ? 'Days with commits in the 13 weeks ending '
        : 'Latest recorded commit as of '
    $('#ranking-note').textContent = n
      ? how +
        shortDate(snapshot) +
        '. ' +
        n +
        ' of ' +
        visible.length +
        ' tracked.' +
        (n < visible.length
          ? ' Projects without commit history follow in start-date order.'
          : '')
      : 'No commit history for this selection. Showing newest starts first.'
  }
  $('#archive').textContent = g === 'All' ? 'All projects' : g
  const years = [...new Set(visible.map((p) => p.year))]

  // The overview always reads forwards, even when browsing the archive backwards.
  const yearsAscending = [...years].sort((a, b) => a - b)
  $('#years').innerHTML =
    `<div class="year-caption"><b>${visible.length} ${visible.length === 1 ? 'project' : 'projects'}</b><span>Jump to start year ↓</span></div><div class="bars-by-year">${yearsAscending
      .map((year) => {
        const entries = visible
          .filter((p) => p.year === year)
          .sort((a, b) => a.date.localeCompare(b.date))
        return `<button data-year="${year}" aria-label="${year}, ${entries.length} projects"><b>${entries.length}</b><span class="marks" aria-hidden="true">${entries.map((p) => (p.highlight ? '<em>★</em>' : '<i></i>')).join('')}</span>${year}</button>`
      })
      .join('')}</div>`
  $('#filters').innerHTML = groups
    .map((name) => {
      const n = subset(name).length
      return `<button data-group="${name}" aria-pressed="${g === name}" ${n ? '' : 'disabled'}>${name}<sup>${n}</sup></button>`
    })
    .join('')
  gallery.innerHTML = visible
    .map((p, i) => {
      const first = !ranked() && p.year !== visible[i - 1]?.year
      const star =
        '<span class="star" aria-label="Featured" title="Featured">★</span>'
      const date = ranked()
        ? `<span class="measure">${lastChange(p)}</span>`
        : `<time datetime="${p.date}">${dateLabel(p)}</time>`
      const desc = p.highlight
        ? `<span class="blurb">${p.update || p.summary || p.lead}</span>`
        : ''
      return `<a href="#${p.id}" class="card${p.highlight ? ' highlight' : ''}${active(p) ? ' ongoing' : ''}" ${first ? 'id="y' + p.year + '"' : ''}>
      <div class="when">${p.highlight ? star + '<b>Featured</b>' : '<i></i>'}${date}</div>
      ${cover(p)}
      <div class="caption"><div class="titles"><h2>${p.highlight ? star : ''}${p.name}</h2>${arrow}</div>${labels(p, false)}${date}</div>
      <p>${p.question}${desc}</p></a>`
    })
    .join('')
}
$('#years').onclick = (e) => {
  const btn = e.target.closest('button')
  if (btn) {
    if (ranked()) {
      order.value = 'new'
      show(group)
    }
    const target = $('#y' + btn.dataset.year)
    target.focus({ preventScroll: true })
    target.scrollIntoView()
  }
}
$('footer a').after($('.social').cloneNode(true))
const coffee = $('.intro .coffee')
$('footer').before(coffee.cloneNode(true))
if (!snapshot)
  all('#order option')
    .filter((o) => ['recent', 'active'].includes(o.value))
    .forEach((o) => o.remove())
const leaders = projects
  .filter(
    (p) =>
      p.highlight &&
      p.activity &&
      days(p) > 0 &&
      ['Product', 'Building now', 'Active'].includes(p.status),
  )
  .sort(byUpdate)
  .slice(0, 3)
if (leaders.length) {
  $('#spotlight').hidden = false
  $('#leaders').innerHTML = leaders
    .map(
      (p) => `
    <a class="leader" href="#${p.id}">
      ${cover(p)}
      <div class="leader-text">
        <div class="titles"><h3>${p.name}</h3>${arrow}</div>
        <p>${p.summary || p.lead}</p>
        <div class="pulse">
          <div class="week-chart" aria-hidden="true">${p.activity.weeks.map((n) => `<i style="height:${n ? 3 + n * 3 : 2}px" class="${n ? 'on' : ''}"></i>`).join('')}</div>
          <b>${days(p)} active ${days(p) === 1 ? 'day' : 'days'}</b>
        </div>
        <div class="last-change">Last commit <time datetime="${p.activity.last}">${shortDate(p.activity.last)}</time></div>
      </div>
    </a>`,
    )
    .join('')
  $('#method summary').textContent =
    'How I count activity · 13 weeks to ' + shortDate(snapshot)
  $('#method p').textContent =
    'Each bar is one week. I count a day once if a project had any commits on its main branches, even across several repositories. These are team changes, including content and maintenance. The cards above show up to three featured products, ordered by their latest commit.'
}
$('#to-archive').onclick = () => {
  statusFilter.value = ''
  order.value = 'new'
  show('All')
  $('#archive').focus({ preventScroll: true })
  $('#archive').scrollIntoView()
}
$('#filters').onclick = (e) => {
  let b = e.target.closest('button')
  if (b) {
    show(b.dataset.group)
    $(`[data-group="${group}"]`).focus({ preventScroll: true })
  }
}
$('#views').onclick = (e) => {
  const b = e.target.closest('button')
  if (!b) return
  const buttons = all('#views button')
  buttons.forEach((x) => x.setAttribute('aria-pressed', x === b))
  gallery.classList.toggle('list', buttons[1] === b)
}
const samples = {
  sparkler: `<label for="tabs">How many tabs do you have open? &nbsp;<b id="guess"></b></label><input type="range" min="0" max="50" value="17" id="tabs"><p aria-live="polite" id="reveal"></p><p class="fine">Try moving the slider. This sample room of 42 people is simulated.</p>`,
  book: `<b>Tap a word to translate it</b><p lang="fr" id="words"></p><p id="translation" aria-live="polite"></p>`,
  'spring-prompt': `<label for="quality">Minimum tests passed &nbsp; <b id="min"></b></label><input type="range" min="7" max="9" value="9" id="quality"><p id="decision" aria-live="polite"></p><p class="fine">Foglio Furbo · November 2026 · Cost per 1,000 answers</p>`,
  'timezone-planner': `<div class="times"></div><input id="utc" type="range" min="0" max="23" value="14" aria-label="UTC hour"><p class="fine">A January weekday, in local time</p>`,
  pastry: `<b>What does “boulangerie” mean?</b><div id="answers"><button>Library</button><button>Bakery</button><button>Butcher’s</button></div><p id="reaction" aria-live="polite">One correct answer buys you some peace.</p>`,
  bobbin: `<b>Try the dependency rule</b><div id="finish"></div><p id="status" aria-live="polite"></p>`,
}
function interactive(id) {
  const range = (selector, fn) => {
    const slider = $(selector)
    slider.oninput = () => fn(+slider.value)
    slider.oninput()
  }
  if (id === 'sparkler')
    range('#tabs', (n) => {
      const bucket = Math.min(Math.floor(n / 5), 9)
      $('#guess').textContent = n === 50 ? '50+' : n
      $('aside .phone strong').textContent = $('#guess').textContent
      const track = $('aside .phone div')
      track.style.setProperty('--at', n * 2 + '%')
      all('aside .bars i').forEach((b, i) => {
        b.style.height =
          ((tabCounts[i] + (i === bucket ? 1 : 0)) / 12) * 100 + '%'
        b.style.background = i === bucket ? '#e3fa70' : '#9f8aff'
      })
      $('#reveal').textContent =
        tabCounts[bucket] +
        ' other ' +
        (tabCounts[bucket] === 1 ? 'person is' : 'people are') +
        ' in your range (' +
        (bucket === 9 ? '45+' : bucket * 5 + '–' + (bucket * 5 + 4)) +
        ').'
    })
  if (id === 'spring-prompt')
    range('#quality', (n) => {
      $('#min').textContent = n + '/9'
      all('aside .result').forEach(
        (el, i) => (el.style.opacity = models[i][1] >= n ? '1' : '.28'),
      )
      $('#decision').textContent =
        n === 7
          ? 'All three qualify, including the model already in use. Raise the bar by one case.'
          : 'Two qualify. Sol passed all nine for $2.44. Opus cost $9.07 for the same score.'
    })
  if (id === 'book') {
    const words =
      'Un lapin en béret rouge entra dans une boulangerie. Il en ressortit avec trois croissants et un alibi.'.split(
        ' ',
      )
    const en =
      'a|rabbit|wearing|beret|red|walked|into|a|bakery|he|from there|came back out|with|three|croissants|and|an|alibi'.split(
        '|',
      )
    $('#words').innerHTML = words
      .map((w) => `<button class="word">${w}</button>`)
      .join(' ')
    const buttons = all('.word')
    buttons.forEach(
      (b, i) =>
        (b.onclick = () => {
          buttons.forEach((x) => x.setAttribute('aria-pressed', x === b))
          $('#translation').textContent =
            words[i].replace('.', '') + ' → ' + en[i]
          $('aside .meaning').innerHTML =
            '<b>' +
            words[i].replace('.', '') +
            '</b>' +
            en[i] +
            ' <span>FR → EN</span>'
          $('aside .page div').innerHTML = words
            .map((w, j) => (j === i ? '<mark>' + w + '</mark>' : w))
            .join(' ')
        }),
    )
    buttons[8].click()
  }
  if (id === 'timezone-planner')
    range('#utc', (n) => {
      const times = [7, 0, -8].map(
        (x) => String((n + x + 24) % 24).padStart(2, '0') + ':00',
      )
      all('aside .clocks b').forEach((b, i) => (b.textContent = times[i]))
      $('.times').innerHTML = ['Bangkok', 'London', 'San Francisco']
        .map(
          (s, i) => '<span>' + s + '<strong>' + times[i] + '</strong></span>',
        )
        .join('')
    })
  if (id === 'pastry')
    all('#answers button').forEach(
      (b, i) =>
        (b.onclick = () => {
          const right = i === 1
          all('aside .roll').forEach((r) => (r.hidden = right))
          $('#reaction').textContent = right
            ? 'Bien joué. You’re free to scroll.'
            : 'Wrong. Have another croissant.'
          $('aside .bubble').textContent = right ? 'À bientôt !' : 'Encore !'
          if (!right) {
            const r = $('aside .roll').cloneNode()
            r.style.cssText =
              'left:' + Math.random() * 80 + '%;top:' + Math.random() * 85 + '%'
            $('aside .art').append(r)
          }
        }),
    )
  if (id === 'bobbin') {
    let stage = 0
    const jobs = ['Build the API', 'Connect the client', 'Test the integration']
    const next = () => {
      const rows = all('aside .tasks div')
      rows.forEach((el, i) => {
        el.innerHTML =
          '<i></i>' +
          jobs[i] +
          (stage > i ? ' ✓' : i === stage ? '<em>READY</em>' : '')
        el.style.background = i === stage ? '#efe8ff' : 'transparent'
        el.style.color = i > stage ? '#888' : '#20183a'
      })
      $('aside .tasks small').textContent =
        stage === 3 ? 'All done' : '1 of ' + (3 - stage)
      $('#finish').innerHTML =
        '<button>' +
        (stage === 3 ? 'Start over' : 'Finish “' + jobs[stage] + '”') +
        '</button>'
      $('#status').textContent = [
        'Two jobs are waiting for the API.',
        'The client can now be connected.',
        'The integration is ready to test.',
        'Nothing left to do.',
      ][stage]
      $('#finish button').onclick = () => {
        stage = (stage + 1) % 4
        next()
      }
    }
    next()
  }
}
function stopGame() {
  player.close()
  $('iframe', player)?.remove()
}
function play(p) {
  const f = document.createElement('iframe')
  f.title = p.name
  f.onload = () => f.focus()
  if (window.games)
    f.srcdoc = new TextDecoder().decode(
      Uint8Array.from(atob(window.games[p.url]), (c) => c.charCodeAt(0)),
    )
  else f.src = 'games/' + p.url + '.html'
  $('b', player).textContent = p.name
  player.append(f)
  player.showModal()
  f.focus()
}
window.addEventListener('message', (e) => {
  if (
    e.source === $('iframe', player)?.contentWindow &&
    e.data === 'return-to-arcade'
  )
    stopGame()
})
$('#stop').onclick = stopGame
player.oncancel = (e) => {
  e.preventDefault()
  stopGame()
}
const outside = (href, label) =>
  `<a class="primary" href="${href}" target="_blank" rel="noopener">${label} ↗</a>`
const about = `<div class="bio">
<div class="photos"><div class="headshot"><img src="${$('.portrait img').src}" alt="Ellis Crosby"></div>${find('scarlett-panda') ? `<a class="story-photo" href="#scarlett-panda" aria-label="Read about Scarlett Panda">${picture('panda.webp')}</a>` : ''}</div>
<div class="copy"><h2 id="title">Hi, I’m Ellis.</h2>
<p>I worked in marketing and data before we built <a href="#incremento">our first app</a> to automate some of the work. My introduction to prompt engineering was trying to get GPT to write <a href="#adtiplier">a Google Ads headline</a> in 30 characters. It had a lot to say.</p>
<p>We were playing with a little blog-writing tool when we wondered what else it could write. We tried personalised bedtime stories. That became <a href="#scarlett-panda">Scarlett Panda</a>, which we launched before ChatGPT.</p>
<p>By the time other teams started asking us for help with their prompts, we’d spent a lot of time getting a model to write longer stories and keep a dragon the same colour for twelve pages.</p></p>
<p>Every time a new model came out, I had the same question. Would it actually be better at the things people asked our software to do? Working with clients, I found the hard part was often agreeing on what a better answer looked like and measuring that reliably. That’s why I’m building <a href="#spring-prompt">Spring Prompt</a>.</p>
<p>In my spare time I’ve been learning French. So far that’s produced <a href="#book">a translation tool</a>, <a href="#motlingo">a revision app</a>, <a href="#paris">a spy game</a> and <a href="#pastry">a man who throws croissants</a>.</p>${coffee.outerHTML}${$('.social').outerHTML}</div></div>`
let sequence = []
function openPage(id) {
  const p = find(id)
  if (!p && id !== 'about') return
  let steps = ''
  if (p) {
    if (!sequence.includes(p))
      sequence = visible.includes(p) ? visible : [...projects].sort(compare)
    const pos = sequence.indexOf(p)
    steps = `<div class="steps"><button data-step="-1" aria-label="Previous project">←</button>${pos + 1} / ${sequence.length}<button data-step="1" aria-label="Next project">→</button></div>`
  }
  const move = (delta) =>
    navigate(
      sequence[
        (sequence.indexOf(p) + delta + sequence.length) % sequence.length
      ].id,
    )
  let content = about
  if (p) {
    let action = ''
    if (p.category === 'Games')
      action =
        '<button class="primary" id="play">Play ' +
        p.name +
        ' →</button><span class="fine">Best on desktop</span>'
    else if (p.url)
      action = outside(
        p.url,
        p.id === 'sparkler' ? 'Try a live slide' : 'Visit ' + p.name,
      )
    if (id === 'spring-prompt')
      action += outside(
        'https://springprompt.com/case-studies/foglio-furbo',
        'Read the case study',
      )
    const family = projects.filter((q) => q.parent === p.id)
    const more = family.length
      ? `<div class="family"><b>Built as part of ${p.name}</b>${family.map((q) => `<a href="#${q.id}">${q.name} ↗</a>`).join('')}</div>`
      : ''
    content = `<div class="split"><aside>${cover(p, true)}${samples[id] ? '<div class="demo">' + samples[id] + '</div>' : ''}</aside><div class="copy">${labels(p)}<h2 id="title">${p.name}</h2><h3 class="ask">${p.question}</h3>${[
      p.lead,
      p.body,
      p.detail,
    ]
      .filter(Boolean)
      .map((t) => '<p>' + t + '</p>')
      .join(
        '',
      )}${p.update ? `<div class="change-note"><b>What’s new</b><p>${p.update}</p></div>` : ''}<p class="tech">${p.tech}</p><div class="actions">${action}</div>${find(p.parent) ? `<a class="related" href="#${p.parent}"><span>Part of</span>Spring Prompt →</a>` : ''}${find(p.related) && p.related !== p.parent ? `<a class="related" href="#${p.related}"><span>Related project</span> ${find(p.related).name} →</a>` : ''}${more}</div></div>`
  }
  shell.innerHTML = `<div class="controls"><button id="close">× &nbsp;Close</button>${steps}</div>${content}`
  all('.bio a[href^="#"]', shell).forEach((a) => {
    if (!find(a.hash.slice(1))) a.replaceWith(a.textContent)
  })
  detail.classList.toggle('about', !p)
  $('#close').onclick = closePage
  if (!detail.open) detail.showModal()
  if (p) {
    all('[data-step]').forEach((b) => (b.onclick = () => move(+b.dataset.step)))
    interactive(id)
    if ($('#play')) $('#play').onclick = () => play(p)
  }
  detail.onkeydown = (e) => {
    if (!p || e.target.matches('input') || player.open || e.altKey || e.metaKey)
      return
    if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault()
      move(e.key === 'ArrowRight' ? 1 : -1)
    }
  }
  detail.scrollTop = 0
  $('#close').focus({ preventScroll: true })
}
function hidePage() {
  if (player.open) stopGame()
  detail.close()
  shell.replaceChildren()
  sequence = []
  opener?.focus({ preventScroll: true })
}
function closePage() {
  if (returnURL && history.state?.project) {
    history.back()
    return
  }
  try {
    history.replaceState(null, '', location.href.split('#')[0])
  } catch {}
  hidePage()
}
function navigate(id) {
  if (!detail.open) {
    opener = document.activeElement
    returnURL = location.href
  }

  try {
    history[detail.open ? 'replaceState' : 'pushState'](
      { project: true },
      '',
      '#' + id,
    )
  } catch {}
  openPage(id)
}
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]')
  if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return
  e.preventDefault()
  if (link.hash === '#top') {
    window.scrollTo(0, 0)
    return
  }
  navigate(link.hash.slice(1))
})
detail.oncancel = (e) => {
  e.preventDefault()
  closePage()
}
detail.onclick = (e) => {
  if (e.target === detail) closePage()
}
function route() {
  const id = location.hash.slice(1)
  if (find(id) || id === 'about') openPage(id)
  else if (detail.open) hidePage()
}
window.addEventListener('popstate', route)
if (!active(find('spring-prompt') || {})) $('.now').remove()
if (!find('spring-prompt') || !find('paris') || !find('pastry')) {
  $('.intro p').textContent =
    'I got into AI trying to squeeze an ad into 30 characters. If I’m curious about an idea over lunch, I can usually try it that afternoon.'
}
show(group)
route()
