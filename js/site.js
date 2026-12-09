// HomeLearn Bridge website: menu, English/Farsi switch and the "Try a game" box.
// No cookies, no storage, no trackers. The language is kept in the address (?lang=fa).
// Farsi text to be checked by a native speaker before publishing.

const fa = {
  skip: 'رفتن به محتوای اصلی',
  menu: 'فهرست',
  nAbout: 'دربارهٔ ما', nHow: 'چگونه کار می‌کند', nApp: 'برنامه', nFamilies: 'خانواده‌ها', nContact: 'تماس با ما', nScreens: 'صفحه‌های برنامه', nTry: 'یک بازی را امتحان کنید', nStories: 'قصه‌ها', nGet: 'دریافت برنامه',
  nAbout2: 'دربارهٔ ما', nHow2: 'چگونه کار می‌کند', nApp2: 'برنامه', nFamilies2: 'خانواده‌ها', nGet2: 'دریافت برنامه', nContact2: 'تماس با ما',
  heroKicker: 'آموزش در خانه برای هر کودک',
  heroH: 'آموزش در خانه، هر جا که خانه باشد.',
  heroP: 'کمک به کودکانی که در خانه‌های موقت در غرب لندن زندگی می‌کنند تا به آموزش ادامه دهند، به انگلیسی و فارسی.',
  heroB1: 'ببینید چگونه کار می‌کند', heroB2: 'دریافت برنامه',
  chip1: 'انگلیسی و فارسی', chip2: 'بدون انترنت هم کار می‌کند', chip3: 'رایگان برای خانواده‌ها',
  aboutH: 'دربارهٔ HomeLearn Bridge',
  aboutP: 'یک خدمت تازه از <b>ACAA</b>: برنامهٔ آموزشی، کیت آموزشی، مربی خانواده و مرکزهای آموزشی محلی، تا تغییر خانه باعث عقب ماندن نشود.',
  st1: 'قصه با خواندن بلند', st2: 'بازی و فعالیت', st3: 'زبان', st4: 'مضمون',
  statNote: 'از نمونهٔ اولیهٔ ما، دسمبر ۲۰۲۶.',
  banH: 'تغییر خانه نباید آموزش را متوقف کند.',
  banP: 'خانواده‌ها اغلب ناگهان جابه‌جا می‌شوند، مکتب عوض می‌کنند و جا و انترنت کم دارند. HomeLearn Bridge برای همین ساخته شده است.',
  banB: 'برنامه را ببینید',
  howK: 'چگونه کار می‌کند', howH: 'حمایت از تمام خانواده',
  p1H: 'برنامهٔ آموزشی', p1P: 'قصه‌ها و بازی‌ها برای سنین ۴ تا ۱۳ سال، با خواندن بلند به انگلیسی و فارسی. بدون انترنت هم کار می‌کند.',
  p2H: 'کیت HomeLearn', p2P: 'یک کیت قابل حمل، تا آموزش همراه کودک جابه‌جا شود. اکنون با خانواده‌ها طراحی می‌شود.',
  p3H: 'مربی آموزشی خانواده', p3P: 'یک مربی مشخص که کارخانگی می‌دهد، با والدین صحبت می‌کند و با مکتب در تماس است.',
  p4H: 'مرکزها و جلسه‌های والدین', p4P: 'جاهای آرام برای درس بعد از مکتب، و جلسه‌های رایگان برای والدین.',
  s1H: 'با خانوادهٔ شما آشنا می‌شویم', s1P: 'خانواده‌ها از طریق مکتب یا یک همکار می‌پیوندند و با مربی آشنا می‌شوند.',
  s2H: 'آماده کردن آموزش در خانه', s2P: 'مربی برنامه را آماده می‌کند. کودکان با تصویر خود وارد می‌شوند.',
  s3H: 'کم و پیوسته یاد بگیرید', s3P: 'قصه، بازی و کارخانگی کوتاه، چند بار در هفته.',
  s4H: 'در تماس بمانید', s4P: 'والدین پیشرفت را می‌بینند و به مربی پیام می‌فرستند.',
  appK: 'برنامهٔ کودکان', appH: 'خوش‌آیند و آسان برای هر کودک',
  appP: 'صفحه‌های واقعی از نمونهٔ اولیهٔ ما.',
  a1H: 'ورود با تصویر', a1P: 'روی تصویر خود بزن. بدون ایمیل یا کود.',
  a2H: 'قصه‌ها با خواندن بلند', a2P: 'کتاب‌های تصویری با صدا.',
  a3H: 'بازی‌های ریاضی و انگلیسی', a3P: 'بازی‌های کوتاه با ستاره.',
  a4H: 'کاملاً به فارسی', a4P: 'هر صفحه و قصه به فارسی.',
  tryH: 'یک بازی را امتحان کنید', tryP: 'سه مرحلهٔ کوتاه. آیا می‌توانید همه را تمام کنید؟',
  stK: 'کتابخانهٔ قصه‌ها', stH: 'کتاب‌های تصویری که کودکان دوست دارند',
  b1: 'من به خواندن علاقه دارم', b2: 'تمساح گرسنه', b3: 'شمارش حیوانات', b4: 'کالای با گیاهان صحبت می‌کند', b5: 'آتش', b6: 'کیله‌های مادربزرگ',
  bAge46_79: 'سن ۴ تا ۹', bAge46: 'سن ۴ تا ۶', bAge46b: 'سن ۴ تا ۶', bAge46_79b: 'سن ۴ تا ۹', bAge46c: 'سن ۴ تا ۶', bAge713: 'سن ۷ تا ۱۳',
  stNote: 'قصه‌ها از African Storybook (CC BY). فارسی از درخت دانش. نام کامل نویسندگان در برنامه.',
  famK: 'برای والدین و سرپرستان', famH: 'آموزش فرزندتان را دنبال کنید',
  f1: 'ببینید فرزندتان این هفته چه یاد گرفت', f2: 'کارخانگی را ببینید', f3: 'به انگلیسی یا فارسی به مربی پیام بفرستید',
  f4: 'جلسه‌ها و مرکزهای نزدیک را پیدا کنید', f5: 'با کودی که با پیام کوتاه می‌آید وارد شوید. بدون رمز.',
  coK: 'طراحی‌شده با خانواده‌ها', coH: 'خانواده‌ها نیازهای خود را گفتند. ما آن را ساختیم.',
  coP: 'در اکتوبر ۲۰۲۶، ۵۰ خانواده برای کمک به طراحی HomeLearn Bridge ثبت‌نام کردند، و والدین و کودکان در یک نشست خانوادگی ایده‌های خود را شریک ساختند.',
  q1: '«باید روی موبایل‌های ما کار کند.»', r1: 'اول برای موبایل و دستگاه‌های ارزان ساخته شده و بدون انترنت هم کار می‌کند.',
  q2: '«لطفاً انگلیسی و فارسی.»', r2: 'هر صفحه و هر قصه به هر دو زبان.',
  q3: '«ورود را ساده نگه دارید.»', r3: 'کودکان روی یک تصویر می‌زنند. والدین یک کود با پیام کوتاه می‌گیرند.',
  q4: '«به کودکانی که هنوز خواندن نمی‌توانند کمک کنید.»', r4: 'دکمه‌های خواندن بلند، صدای ثبت‌شده و تصویرهای بزرگ.',
  q5: '«آموزش باید همراه کودک جابه‌جا شود.»', r5: 'پیشرفت ذخیره می‌شود و کارخانگی از مربی می‌آید.',
  q6: '«محتوا باید امن باشد.»', r6: 'فقط محتوای با جواز آزاد و بررسی‌شده، که در یک دفتر ثبت می‌شود.',
  sfK: 'امن از آغاز', sfH: 'ساخته‌شده برای محافظت از کودکان و خانواده‌ها',
  sf1H: 'رمزهای تصویری', sf1P: 'کودکان هرگز به ایمیل یا شمارهٔ موبایل نیاز ندارند.',
  sf2H: 'فقط آنچه لازم است', sf2P: 'ما نام کوچک، گروه سنی و سال مکتب کودک را نگه می‌داریم. بدون تخلص و تاریخ تولد.',
  sf3H: 'بدون اعلان', sf3P: 'بدون اعلان تجارتی، بدون خرید در برنامه و بدون ردیابی برای بازاریابی.',
  sf4H: 'حفاظت در اولویت', sf4P: 'پیام‌ها را فقط مربی خانواده و تیم حفاظت ACAA می‌بینند.',
  sf5H: 'آسان برای همه', sf5P: 'خواندن بلند، دکمه‌های بزرگ، متن واضح و فارسی از راست به چپ.',
  sf6H: 'محتوای بررسی‌شده', sf6P: 'هر قصه و بازی بررسی شده و با منبع و جواز آن ثبت می‌شود.',
  tlK: 'مسیر ما', tlH: 'اکنون کجا هستیم',
  t1W: 'سپتمبر – اکتوبر ۲۰۲۶', t1H: 'شنیدن و طراحی مشترک', t1P: 'دیدار با خانواده‌ها، مکتب‌ها و همکاران برای فهمیدن نیازهای کودکان.',
  t2W: 'نومبر ۲۰۲۶ – جنوری ۲۰۲۷', t2H: 'ساختن و آزمایش', t2P: 'ساختن برنامه، بخش والدین و کیت HomeLearn، و آزمایش آن‌ها با خانواده‌ها.',
  t3W: 'فبروری – مارچ ۲۰۲۷', t3H: 'یادگیری و بهتر کردن', t3P: 'استفاده از نظرات خانواده‌ها و همکاران برای بهتر کردن خدمت.',
  t4W: 'اپریل – جون ۲۰۲۷', t4H: 'آزمایش با خانواده‌ها', t4P: 'هدف ما حمایت از ۲۵۰ کودک از ۱۵۰ خانواده در سراسر غرب لندن است.',
  t5W: 'جولای – اگست ۲۰۲۷', t5H: 'شریک ساختن آنچه کار می‌کند', t5P: 'گزارش نتیجه‌ها و برنامه‌ریزی برای رسیدن به خانواده‌های بیشتر.',
  tDone: 'انجام شد', tNow: 'اکنون',
  pfH: 'همکاران و تمویل‌کنندگان',
  pfP: 'HomeLearn Bridge توسط ACAA رهبری می‌شود و توسط Innovate UK، بخشی از UK Research and Innovation (UKRI)، تمویل می‌شود.',
  pfP2: 'ما با مکتب‌ها و همکاران محلی در غرب لندن کار می‌کنیم. اگر سازمان شما از خانواده‌هایی که در خانه‌های موقت زندگی می‌کنند حمایت می‌کند، خوشحال می‌شویم از شما بشنویم.',
  getK: 'دریافت برنامه', getH: 'رایگان روی موبایل خانوادهٔ شما',
  getP: 'یک بار دانلود کنید. حتی بدون انترنت یاد بگیرید.',
  g1s: 'دانلود از', g2s: 'دریافت از', g3s: 'استفاده در', g3b: 'مرورگر انترنت',
  soon1: 'به زودی', soon2: 'به زودی', soon3: 'به زودی',
  getNote: 'مربی شما می‌تواند در نصب آن کمک کند.',
  ctH: 'تماس با ما',
  ctK: 'در تماس باشید',
  ctP: 'برای آموزش در خانه کمک می‌خواهید، یا با خانواده‌هایی که در خانه‌های موقت زندگی می‌کنند کار می‌کنید؟ برای ما پیام بفرستید.',
  ct1: 'به انگلیسی یا فارسی با ما صحبت کنید', ct2: 'کمک به خانواده‌ها برای آموزش در خانه', ct3: 'مکتب‌ها و همکاران می‌توانند یک خانواده را معرفی کنند یا میزبان یک مرکز آموزشی شوند',
  fH: 'برای ما پیام بفرستید', fName: 'نام', fNamePh: 'نام شما', fPhone: 'شمارهٔ تلفن (اختیاری)', fPhonePh: '07…',
  fRole: 'من می‌نویسم به عنوان', fR1: 'پدر، مادر یا سرپرست', fR2: 'یک مکتب', fR3: 'یک سازمان همکار', fR4: 'دیگر',
  fMsg: 'پیام', fMsgPh: 'چگونه می‌توانیم کمک کنیم؟', fAgree: 'موافقم که دربارهٔ این پیام با من تماس گرفته شود.',
  fErr: 'لطفاً نام و پیام خود را بنویسید و خانه را تیک کنید.', fSend: 'فرستادن پیام', fNote: 'این کار برنامهٔ ایمیل شما را با پیام آماده باز می‌کند.',
  cEmail: 'ایمیل:', cAddr: 'ACAA، Unit 9 Griffin Centre، Feltham، London TW14 0HS',
  ftAcaa: 'وب‌سایت ACAA را ببینید', newTab: '(در برگهٔ تازه باز می‌شود)',
  logosH: 'با همکاری', logosP: 'HomeLearn Bridge از سوی Innovate UK تمویل و توسط ACAA اجرا می‌شود.',
  prevLogo: 'قبلی', nextLogo: 'بعدی',
  ftP: 'پروژه‌ای از ACAA. مؤسسهٔ خیریهٔ ثبت‌شده 1096908.',
  ftCredits: 'تصویرهای قصه‌ها: African Storybook (CC BY)، از Wiehan de Jager، Rob Owen، Jesse Pietersen و Catherine Groenewald. فونت‌ها: SIL Open Font Licence.',
}

const ui = {
  en: { title: document.title, right: 'Well done! ⭐', again: 'Try again', next: 'Next question', toggle: 'فارسی', toggleLang: 'fa' },
  fa: { title: 'HomeLearn Bridge – آموزش در خانه برای هر کودک', right: 'آفرین! ⭐', again: 'دوباره امتحان کنید', next: 'سوال بعدی', toggle: 'English', toggleLang: 'en' },
}

const english = {}
document.querySelectorAll('[data-i]').forEach((el) => (english[el.dataset.i] = el.innerHTML))

let lang = new URLSearchParams(location.search).get('lang') === 'fa' ? 'fa' : 'en'

function setLang(next) {
  lang = next
  const html = document.documentElement
  html.lang = lang
  html.dir = lang === 'fa' ? 'rtl' : 'ltr'
  document.title = ui[lang].title
  document.querySelectorAll('[data-i]').forEach((el) => {
    const k = el.dataset.i
    el.innerHTML = lang === 'fa' ? (fa[k] ?? english[k]) : english[k]
  })
  document.querySelectorAll('[data-ph]').forEach((el) => {
    el.dataset.phEn ??= el.placeholder
    el.placeholder = lang === 'fa' ? (fa[el.dataset.ph] ?? el.dataset.phEn) : el.dataset.phEn
  })
  document.querySelectorAll('img[data-src-fa]').forEach((img) => {
    img.dataset.srcEn ??= img.getAttribute('src')
    img.src = lang === 'fa' ? img.dataset.srcFa : img.dataset.srcEn
  })
  document.querySelectorAll('[data-lang-toggle]').forEach((b) => {
    b.textContent = ui[lang].toggle
    b.lang = ui[lang].toggleLang
  })
  const url = new URL(location.href)
  if (lang === 'fa') url.searchParams.set('lang', 'fa')
  else url.searchParams.delete('lang')
  history.replaceState(null, '', url)
  game.render()
}

// ---------- dropdown ("The app") ----------
const subBtn = document.querySelector('.sub-btn')
const sub = document.getElementById('sub-app')
function setSub(open) {
  subBtn.setAttribute('aria-expanded', String(open))
  sub.classList.toggle('open', open)
}
subBtn.addEventListener('click', (e) => {
  e.stopPropagation()
  setSub(subBtn.getAttribute('aria-expanded') !== 'true')
})
sub.addEventListener('click', (e) => { if (e.target.closest('a')) setSub(false) })
document.addEventListener('click', (e) => { if (!e.target.closest('.has-sub')) setSub(false) })
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sub.classList.contains('open')) { setSub(false); subBtn.focus() }
})

// ---------- menu ----------
const menuBtn = document.querySelector('.menu-btn')
const nav = document.getElementById('nav')
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open')
  menuBtn.setAttribute('aria-expanded', String(open))
})
nav.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    nav.classList.remove('open')
    menuBtn.setAttribute('aria-expanded', 'false')
  }
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    nav.classList.remove('open')
    menuBtn.setAttribute('aria-expanded', 'false')
    menuBtn.focus()
  }
})

document.querySelectorAll('[data-lang-toggle]').forEach((b) =>
  b.addEventListener('click', () => setLang(lang === 'fa' ? 'en' : 'fa')),
)

// ---------- try a game: 3 short levels ----------
const digitsFa = '۰۱۲۳۴۵۶۷۸۹'
const num = (n) => (lang === 'fa' ? String(n).replace(/\d/g, (d) => digitsFa[d]) : String(n))
const rand = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1))
const pick = (list) => list[Math.floor(Math.random() * list.length)]
const things = ['🍎', '⭐', '🐟', '🎈', '🚗']

const gameText = {
  en: {
    level: 'Level {n} of 3', kinds: ['Counting', 'Adding', 'Missing number'],
    count: { '🍎': 'How many apples?', '⭐': 'How many stars?', '🐟': 'How many fish?', '🎈': 'How many balloons?', '🚗': 'How many cars?' },
    add: 'What is the answer?', missing: 'Which number is missing?',
    right: 'Well done!', again: 'Try again',
    doneH: 'Level {n} complete!', doneP: 'Ready for something harder?', nextLevel: 'Next level',
    allH: 'You did it!', allP: 'You finished all 3 levels. There are many more games in the app.',
    again3: 'Play again', getApp: 'Get the app',
  },
  fa: {
    level: 'مرحلهٔ {n} از ۳', kinds: ['شمارش', 'جمع', 'عدد گم‌شده'],
    count: { '🍎': 'چند سیب است؟', '⭐': 'چند ستاره است؟', '🐟': 'چند ماهی است؟', '🎈': 'چند پوقانه است؟', '🚗': 'چند موتر است؟' },
    add: 'جواب چند است؟', missing: 'کدام عدد گم شده است؟',
    right: 'آفرین!', again: 'دوباره امتحان کنید',
    doneH: 'مرحلهٔ {n} تمام شد!', doneP: 'برای یک مرحلهٔ سخت‌تر آماده هستید؟', nextLevel: 'مرحلهٔ بعدی',
    allH: 'شما موفق شدید!', allP: 'شما هر ۳ مرحله را تمام کردید. در برنامه بازی‌های زیادی است.',
    again3: 'دوباره بازی کنید', getApp: 'دریافت برنامه',
  },
}

const PER_LEVEL = 3
const colours = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6']

/** Five numbers in a row that include the answer, never below 0. */
function choicesFor(answer, top) {
  let start = Math.max(0, answer - rand(0, 4))
  if (start + 4 > top) start = Math.max(0, top - 4)
  return [0, 1, 2, 3, 4].map((i) => start + i)
}

function makeQuestion(level) {
  if (level === 0) {
    const answer = rand(2, 7)
    return { level, item: pick(things), answer, choices: choicesFor(answer, 9) }
  }
  if (level === 1) {
    const a = rand(1, 5), b = rand(1, 4), item = pick(things)
    return { level, item, a, b, answer: a + b, choices: choicesFor(a + b, 10) }
  }
  const whole = rand(5, 10), missing = rand(1, whole - 1)
  return { level, whole, rest: whole - missing, answer: missing, choices: choicesFor(missing, 9) }
}

const game = {
  box: document.querySelector('[data-game]'),
  level: 0, done: 0, q: null, state: 'play', wrong: [], solved: false, timer: null,

  start(level = 0) {
    this.level = level
    this.done = 0
    this.state = 'play'
    this.ask()
  },
  ask() {
    this.q = makeQuestion(this.level)
    this.wrong = []
    this.solved = false
    this.render()
  },
  choose(n) {
    if (this.solved || this.state !== 'play') return
    if (n !== this.q.answer) {
      this.wrong.push(n)
      this.render()
      return
    }
    this.solved = true
    this.done += 1
    this.render()
    clearTimeout(this.timer)
    this.timer = setTimeout(() => {
      if (this.done < PER_LEVEL) this.ask()
      else {
        this.state = this.level < 2 ? 'levelDone' : 'allDone'
        this.render()
      }
    }, 1100)
  },

  render() {
    if (!this.box) return
    const T = gameText[lang]
    const el = (tag, cls, text) => {
      const e = document.createElement(tag)
      if (cls) e.className = cls
      if (text !== undefined) e.textContent = text
      return e
    }
    const btn = (cls, text, onClick) => {
      const b = el('button', cls, text)
      b.type = 'button'
      b.addEventListener('click', onClick)
      return b
    }

    // Top bar: level, progress, stars
    const top = el('div', 'g-top')
    top.append(el('span', 'g-level', T.level.replace('{n}', num(this.level + 1))))
    const bar = el('div', 'g-bar')
    bar.setAttribute('role', 'progressbar')
    bar.setAttribute('aria-valuemin', '0')
    bar.setAttribute('aria-valuemax', String(PER_LEVEL))
    bar.setAttribute('aria-valuenow', String(this.done))
    const fill = el('i')
    fill.style.width = `${(this.done / PER_LEVEL) * 100}%`
    bar.append(fill)
    top.append(bar)
    const stars = el('span', 'g-stars')
    stars.setAttribute('aria-hidden', 'true')
    for (let i = 0; i < 3; i++) stars.append(el('b', i < this.level + (this.state !== 'play' ? 1 : 0) ? 'on' : '', '★'))
    top.append(stars)

    if (this.state !== 'play') {
      const all = this.state === 'allDone'
      const end = el('div', 'g-end')
      end.append(el('p', 'g-big', all ? '🏆' : '⭐'))
      end.append(el('h4', '', all ? T.allH : T.doneH.replace('{n}', num(this.level + 1))))
      end.append(el('p', '', all ? T.allP : T.doneP))
      const row = el('div', 'g-end-btns')
      if (all) {
        row.append(btn('btn btn-sm', T.again3, () => this.start(0)))
        const a = el('a', 'btn btn-sm btn-ghost', T.getApp)
        a.href = '#download'
        row.append(a)
      } else row.append(btn('btn btn-sm', T.nextLevel, () => this.start(this.level + 1)))
      end.append(row)
      this.box.replaceChildren(top, end)
      return
    }

    const q = this.q
    const kind = el('p', 'g-kind', T.kinds[q.level])
    let question, show
    if (q.level === 0) {
      question = T.count[q.item]
      show = el('p', 'g-items', q.item.repeat(q.answer))
      show.setAttribute('aria-label', '')
    } else if (q.level === 1) {
      question = T.add
      show = el('div', 'g-sum')
      show.dir = 'ltr'
      show.append(el('span', '', num(q.a)), el('span', 'op', '+'), el('span', '', num(q.b)), el('span', 'op', '='), el('span', 'g-blank' + (this.solved ? ' filled' : ''), this.solved ? num(q.answer) : ''))
      const help = el('p', 'g-help', q.item.repeat(q.a) + '  ' + q.item.repeat(q.b))
      help.setAttribute('aria-hidden', 'true')
      help.dir = 'ltr'
      show = [show, help]
    } else {
      question = T.missing
      show = el('div', 'g-sum')
      show.dir = 'ltr'
      show.append(el('span', '', num(q.whole)), el('span', 'op', '−'), el('span', 'g-blank' + (this.solved ? ' filled' : ''), this.solved ? num(q.answer) : ''), el('span', 'op', '='), el('span', '', num(q.rest)))
    }
    const h = el('h4', 'g-q', question)

    const opts = el('div', 'g-opts')
    q.choices.forEach((n, i) => {
      const cls = [colours[i % colours.length]]
      if (this.wrong.includes(n)) cls.push('wrong')
      if (this.solved && n === q.answer) cls.push('right')
      const b = btn(cls.join(' '), num(n), () => this.choose(n))
      if (this.wrong.includes(n)) b.disabled = true
      opts.append(b)
    })

    const msg = el('p', 'g-msg' + (this.solved ? ' ok' : ''), this.solved ? T.right + ' ⭐' : this.wrong.length ? T.again : '')
    this.box.replaceChildren(top, kind, h, ...[].concat(show), opts, msg)
  },
}

game.start(0)
// ---------- contact form: opens the family's own email app (nothing is sent to a server) ----------
const form = document.getElementById('contact-form')
form.addEventListener('submit', (e) => {
  e.preventDefault()
  const f = form.elements
  const err = document.getElementById('f-err')
  const ok = f.name.value.trim() && f.message.value.trim() && f.agree.checked
  err.hidden = !!ok
  if (!ok) return
  const body = [
    'Name: ' + f.name.value.trim(),
    f.phone.value.trim() ? 'Phone: ' + f.phone.value.trim() : '',
    'Writing as: ' + f.role.value,
    '',
    f.message.value.trim(),
  ].filter((l, i) => l || i === 3).join('\n')
  location.href = 'mailto:education@afghanistan-central-asian.org.uk?subject=' +
    encodeURIComponent('HomeLearn Bridge website message') + '&body=' + encodeURIComponent(body)
})

if (lang === 'fa') setLang('fa')

// ---------- partner logo slider ----------
document.querySelectorAll('[data-slider]').forEach((slider) => {
  const track = slider.querySelector('[data-slides]')
  const prev = slider.querySelector('[data-slide="-1"]')
  const next = slider.querySelector('[data-slide="1"]')
  const rtl = () => document.documentElement.dir === 'rtl'
  // Distance scrolled from the start, the same in both directions.
  const pos = () => Math.abs(track.scrollLeft)
  const update = () => {
    const max = track.scrollWidth - track.clientWidth
    prev.disabled = pos() <= 2
    next.disabled = pos() >= max - 2
    const hide = max <= 2
    prev.hidden = hide
    next.hidden = hide
  }
  const step = (dir) => {
    const w = track.querySelector('.slide').getBoundingClientRect().width
    track.scrollBy({ left: dir * w * (rtl() ? -1 : 1) })
  }
  prev.addEventListener('click', () => step(-1))
  next.addEventListener('click', () => step(1))
  track.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  // Moves on by itself every 4 seconds and goes back to the start at the end.
  // Stops while the pointer or keyboard focus is on it, and for people who ask for less motion.
  let paused = false
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  slider.addEventListener('mouseenter', () => { paused = true })
  slider.addEventListener('mouseleave', () => { paused = false })
  slider.addEventListener('focusin', () => { paused = true })
  slider.addEventListener('focusout', () => { paused = false })
  if (!calm) setInterval(() => {
    if (paused || document.hidden) return
    const max = track.scrollWidth - track.clientWidth
    if (max <= 2) return
    if (pos() >= max - 2) track.scrollTo({ left: 0 })
    else step(1)
  }, 4000)
  new MutationObserver(() => { track.scrollLeft = 0; update() }).observe(document.documentElement, { attributes: true, attributeFilter: ['dir'] })
  update()
})
