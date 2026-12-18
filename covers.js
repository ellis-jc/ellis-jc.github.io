const picture = (file, cls = '') =>
  `<img class="${cls}" src="assets/${file}" alt="" loading="lazy">`
const chart = (values) =>
  values.map((v) => `<i style="height:${v}%"></i>`).join('')
const models = [
  ['GPT-6.1 Sol', 9, '$2.44'],
  ['Claude Opus 5.5', 9, '$9.07'],
  ['Claude Haiku 5.5', 7, 'Original'],
]
const rows = models
  .map(
    ([m, n]) =>
      `<div class="result"><b>${m}</b><span>${'<i></i>'.repeat(n)}${'<i class="fail"></i>'.repeat(9 - n)}</span><b>${n}/9</b></div>`,
  )
  .join('')
const tabCounts = [1, 4, 6, 11, 8, 5, 3, 2, 1, 1]
const plot = (values) =>
  `<svg viewBox="0 0 260 90"><path d="M0 90V${values[0]} ${values.map((v, i) => 'L' + (i * 260) / (values.length - 1) + ' ' + v).join(' ')} V90" fill="currentColor" opacity=".15"/><polyline points="${values.map((v, i) => (i * 260) / (values.length - 1) + ',' + v).join(' ')}" fill="none" stroke="currentColor" stroke-width="3"/></svg>`
function cover(p, example = false) {
  const art = {
    sparkler: `<div class="slide">${picture('sparkler.svg')}<b>How many tabs<br>do you have open?</b><div class="bars">${chart(tabCounts.map((n) => n * 9))}</div><div class="axis">0<span>50+</span></div></div><div class="phone"><i></i><small>Your guess</small><strong>17</strong><div></div><em>Send answer</em></div>`,
    book: `<div class="page"><i>Le suspect</i><div>Un lapin en béret rouge entra dans une <mark>boulangerie</mark>. Il en ressortit avec trois croissants et un alibi.</div></div><div class="meaning"><b>la boulangerie</b>bakery <span>FR → EN</span></div>`,
    'spring-prompt': !example
      ? `<div class="sp-board"><div>${picture('spring.svg')} Spring Prompt</div><strong>Test your AI on<br>the work it does.</strong><div class="sp-tasks">${['Fix a bug', 'Write a listing', 'Analyse a survey', 'Build a deck'].map((t, i) => `<div><b>${t}</b><span>${[...'123456789012345'].map((_, j) => `<i class="v${(j * j + i * 3 + j * i) % 7}"></i>`).join('')}</span></div>`).join('')}</div></div>`
      : `<div class="panel score">${picture('spring.svg')} Spring Prompt <small>● &nbsp; Evaluation</small><strong>Which model should ship?</strong><div class="suites">Writing &nbsp; / &nbsp; Code &nbsp; / &nbsp; Data &nbsp; / &nbsp; Vision</div><div class="examples">Formula tests · Foglio Furbo</div>${rows}</div>`,
    'little-von': picture('von.jpg', 'scene'),
    paris: picture('paris.jpg', 'scene'),
    'tidy-yard': picture('yard.jpg', 'scene'),
    pastry: `<div class="bubble">On ne scrolle pas,<br>on conjugue !</div>${picture('guard.svg', 'guard')}${Array.from({ length: 10 }, () => picture('pastry.svg', 'roll')).join('')}`,
    'scarlett-panda': picture('panda.webp', 'scene'),
    powerscope: `<div class="panel battery">PowerScope <small>Last 3 hours</small><strong>68% <em>↓ 32%</em></strong>${plot([1, 2, 6, 7, 9, 15, 16, 20, 22, 30, 32, 64, 68, 72, 72, 75, 76, 78])}<div class="bars">${chart([3, 4, 6, 4, 11, 8, 24, 13, 3, 8, 12, 9, 6, 8, 15, 56, 88, 100, 84, 51, 7, 4, 16, 8, 12, 4, 4, 2])}</div></div>`,
    'sofa-search': `${[0, 1, 2].map((i) => picture('sofa' + i + '.jpg', 'sofa')).join('')}<b class="query">⌕ &nbsp; Like this, but with square arms</b>`,
    bobbin:
      '<div class="panel tasks">Ready to start &nbsp; <small>1 of 3</small><div><i></i> Build the API <em>READY</em></div><div><i></i> Connect the client</div><div><i></i> Test the integration</div></div>',
    roasbench: `<div class="panel roas">ROASBench <small>Month 12 / 12</small><strong>Where did the money go?</strong>${plot([83, 60, 64, 46, 48, 20, 14, 35, 27, 46, 66, 73])}</div>`,
    motlingo:
      '<div class="flash"><small>REVIEW &nbsp; / &nbsp; 03</small><strong>ressortir</strong><span>to come back out</span><div>Forgot &nbsp; · &nbsp; Hard &nbsp; · &nbsp; Good &nbsp; · &nbsp; Easy</div></div>',
    posturebot:
      '<div class="warn"><div>🦐</div><b>Shoulders back, Ellis.</b><small>PostureBot</small></div>',
    'dancing-cat': `<svg class="kitty" viewBox="0 0 240 150" fill="none" stroke="#241d2b" stroke-width="5" stroke-linecap="round"><g stroke="#fff" stroke-width="2" opacity=".6"><path d="M25 44l24 45 38-13 21 32 64-58 24 47 24-63"/>${[
      [25, 44],
      [49, 89],
      [87, 76],
      [108, 108],
      [172, 50],
      [196, 97],
      [220, 34],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`)
      .join(
        '',
      )}</g><g transform="rotate(-12 120 75)" fill="#fff9ee" stroke-linejoin="round"><path d="M85 80Q52 80 50 48Q58 30 65 50Q70 65 92 61L138 70Q160 80 170 57Q188 50 183 73Q178 100 144 98L141 115L154 142L133 142L117 121L88 147L68 142L91 111Z"/><path d="M80 36L86 6L108 22Q121 18 134 25L157 12L155 43C174 99 56 85 80 36Z"/><path d="M97 40v5m37-5v5m-23 4q5 8 10 0m-41 0-14-4m14 12-15 2m86-8 16-4m-16 12 14 2"/></g></svg>`,
    'jira-to-markdown':
      '<div class="code"><span>#</span> APP-142 &nbsp; Copy issue<br><br><span>##</span> Acceptance criteria<br><i>- [x]</i> Include linked issues<br><i>- [x]</i> Keep the comments<br><i>- [x]</i> One click to copy</div>',
    readmoji: '<div class="abc"><b>Aa</b>🍎</div><div class="wave"></div>',
    catalogbench: `${picture('sofa0.jpg', 'cushion')}<div class="flag">Removable cover? &nbsp;<b>Unverified</b></div>`,
    'timezone-planner':
      '<div class="panel clocks"><div>Bangkok<b>21:00</b></div><div>London<b>14:00</b></div><div>San Francisco<b>06:00</b></div></div>',
    'keyword-safari':
      '<div class="keywords"><span>desk lamps</span><span>small desks</span><span>clip-on lamps</span><span>reading in bed</span></div>',
    'subtitle-gap-filler':
      '<div class="subs">Thank you.<br>Gracias.<br>شكراً.<br><span>Missing &nbsp; · &nbsp; NE</span></div>',
  }
  return `<div class="cover ${p.id}" aria-hidden="true"><div class="art">${art[p.id] ?? archiveArt(p.id)}</div>${p.category === 'Games' ? '<span class="gamehint">▶ &nbsp; Play</span>' : ''}</div>`
}

function archiveArt(id) {
  const sheet = (kicker, headline, body) =>
    `<div class="paperface"><small>${kicker}</small><strong>${headline}</strong>${body}</div>`
  const ticket = (a, b) =>
    `<div class="stub"><span>${a}</span><b>${b}</b></div>`
  const wave = (a, b) =>
    `<div class="trace">${plot(a)}${b ? plot(b) : ''}</div>`
  const talk = (a, b, c) =>
    `<div class="talk"><span>${a}</span><span>${b}</span><span>${c}</span></div>`
  const art = {
    'predict-week': () =>
      `<div class="news"><small>FORECAST &nbsp; / &nbsp; +7 DAYS</small><strong>Next Monday</strong><div><i></i><i></i></div><small>WHAT HAPPENS NEXT?</small></div>`,
    'brand-ads': () =>
      `<div class="power"><div><b>Brand ads</b><i></i></div><div><b>Organic</b><em>↗</em></div></div>`,
    modelometer: () =>
      `<div class="timer"><span>MODEL<span>OMETER</span></span><b>00:00.00</b><div>What is 1 + 1? <i>▶</i></div></div>`,
    incremento: () =>
      sheet(
        'INCREMENTO &nbsp; / &nbsp; AD REPORT',
        'Find the phrase',
        `<div class="adlines">Order today · <mark>Free delivery</mark><br><mark>Free delivery</mark> on all orders<br>Shop now · <mark>Free delivery</mark></div>`,
      ),
    adtiplier: () =>
      `<div class="headline">A short headline<br>that fits <del>perfectly</del><small>36 / 30 characters</small></div>`,
    'ppc-jobs': () =>
      `<div class="ticket">${ticket('SEARCH', 'Paid Search Manager')}${ticket('SOCIAL', 'Paid Media Lead')}${ticket('PPC', 'PPC Specialist')}</div>`,
    'ad-history': () =>
      sheet(
        'ACCOUNT ACTIVITY',
        'Change history',
        `<div class="blocks">${Array.from({ length: 102 }, (_, i) => `<i style="opacity:${Math.pow(Math.sin(i * 41 + 3), 4) * 0.83 + 0.13}"></i>`).join('')}</div>`,
      ),
    finvestigate: () =>
      `<div class="folder"><small>01 &nbsp; / &nbsp; INVESTMENT REVIEW</small><b>Finvestigate</b>${wave([68, 60, 55, 74, 44, 48, 19, 31, 21, 8])}</div>`,
    pressonalize: () =>
      sheet(
        'PRESS KIT &nbsp; / &nbsp; CHECKLIST',
        'Ready for print?',
        '<div class="checks">✓ &nbsp; Company overview<br>✓ &nbsp; Founder bio<br><em>× &nbsp; High-res logo</em></div>',
      ),
    'chat-with-my-bot': () =>
      talk(
        'User &nbsp; Are you there?',
        'Assistant &nbsp; Yes, I am.',
        '<del>User &nbsp; Oh, good.</del>',
      ),
    surveysays: () =>
      sheet(
        'SURVEYSAYS',
        'Why did you leave?',
        '<div class="checks">◯ &nbsp; I got stuck<br>◉ &nbsp; I was only looking<br>◯ &nbsp; Something else</div>',
      ),
    currency: () =>
      `<div class="receipt"><small>HISTORIC RATE</small><b>USD → GBP</b><hr>09 JUL &nbsp; $100.00<br>18 JUL &nbsp; $100.00<br>22 JUL &nbsp; $100.00</div>`,
    statements: () =>
      `<div class="records">${ticket('PDF', 'Coffee shop')}${ticket('CSV', 'Food & drink')}</div>`,
    'world-cup': () =>
      `<div class="pitch"><div></div></div><div class="scorecard">MODEL &nbsp; v &nbsp; ELO<b>– &nbsp; : &nbsp; –</b>BEFORE KICK-OFF</div>`,
    'tiny-target': () =>
      `<div class="targets">${Array.from({ length: 187 }, (_, i) => `<i style="rotate:${i * 137}deg">${i === 115 ? '★' : ['✤', '●', '▧', '▲', '◆'][(i * 7) % 5]}</i>`).join('')}</div><div class="glass">★</div>`,
    deckbench: () =>
      `<div class="slides"><div>${wave([78, 70, 32, 45, 21, 7])}</div><div><small>01 / 08</small><b>The case<br>for a pilot.</b></div></div>`,
    surveybench: () =>
      `<div class="proof">How much did you <del>enjoy</del> our new app?<b>Leading question ↑</b></div>`,
    writingbench: () =>
      `<div class="proof"><del>We sincerely apologise for any inconvenience caused.</del><b>Sorry we’re late.</b></div>`,
    bulletbench: () =>
      `<div class="chess">♞</div><div class="clock">0:01</div>`,
    openpromptcraft: () =>
      `<div class="manual"><small>SPRING PROMPT</small><b>Open<br>Prompt<br>Craft</b><span>✳</span></div>`,
    'prompt-check': () =>
      `<div class="diff"><b>Prompt check &nbsp;#42</b><span>− &nbsp;Be concise.</span><span>+ &nbsp;Use one sentence.</span><i>◉ &nbsp; Review changes</i></div>`,
    lecture: () =>
      `<div class="readerbook"><i>IX</i><div>Le lapin <mark>ressortit</mark> de la boulangerie avec trois croissants.</div><span>＋ &nbsp; Save sentence</span></div>`,
    'client-content-suite': () =>
      `<div class="client-sheet"><small>Article ideas</small><strong>Overthinking</strong>
       <div><i>01</i>Why we replay conversations</div>
       <div><i>02</i>When planning turns into worry</div>
       <div><i>03</i>Switching off at bedtime</div>
       </div>`,
    'content-suite': () =>
      `<div class="news"><strong>The Shortlist</strong><div><i></i>${wave([82, 50, 13, 41, 17, 8])}</div><small>IDEAS &nbsp; / &nbsp; DRAFTS &nbsp; / &nbsp; REVIEW</small></div>`,
  }
  return art[id]()
}
