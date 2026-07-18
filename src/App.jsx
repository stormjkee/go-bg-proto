import { useEffect, useState } from 'react'
import {
  IconHome, IconUsers, IconPassport, IconCheck, IconShield, IconStar,
  IconPhone, IconSun, IconEuro, IconDoc, IconClock, IconChat, IconArrow, IconMap,
  IconGlobe, IconBuilding, IconArea, IconCalendar, IconLayers,
} from './components/Icons'

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { threshold: 0.14 }
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/* ---------- Форма заявки (в проде → отправка лида в amoCRM API) ---------- */
function LeadForm({ compact }) {
  const [form, setForm] = useState({ name: '', phone: '', basis: '' })
  const [err, setErr] = useState({})
  const [sent, setSent] = useState(false)

  const upd = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); setErr((x) => ({ ...x, [k]: 0 })) }

  const submit = (e) => {
    e.preventDefault()
    const x = {}
    if (form.name.trim().length < 2) x.name = 'Укажите имя'
    if (!/^[+\d][\d\s()-]{9,}$/.test(form.phone.trim())) x.phone = 'Проверьте телефон'
    setErr(x)
    if (!Object.keys(x).length) setSent(true)
    // TODO(prod): POST → amoCRM (lead + UTM-метки), событие в GA4
  }

  if (sent) return (
    <div className={`lead ${compact ? 'lead--compact' : ''} lead--done`}>
      <div className="lead__ok"><IconCheck width={30} height={30} /></div>
      <h3>Заявка отправлена</h3>
      <p>{form.name}, спасибо! Эксперт свяжется с вами в течение 15 минут.</p>
    </div>
  )

  return (
    <form className={`lead ${compact ? 'lead--compact' : ''}`} onSubmit={submit} noValidate>
      {!compact && <span className="lead__badge">Бесплатно · Ни к чему не обязывает</span>}
      <h3 className="lead__title">Узнайте, подходит ли вам ВНЖ</h3>
      <p className="lead__sub">Оставьте контакты — подберём основание и рассчитаем сроки за 15 минут.</p>

      <label className={`field ${err.name ? 'field--err' : ''}`}>
        <span>Ваше имя</span>
        <input value={form.name} onChange={upd('name')} placeholder="Как к вам обращаться" />
        {err.name && <em>{err.name}</em>}
      </label>

      <label className={`field ${err.phone ? 'field--err' : ''}`}>
        <span>Телефон</span>
        <input value={form.phone} onChange={upd('phone')} placeholder="+7 (___) ___-__-__" inputMode="tel" />
        {err.phone && <em>{err.phone}</em>}
      </label>

      <label className="field">
        <span>Основание <i>(необязательно)</i></span>
        <select value={form.basis} onChange={upd('basis')}>
          <option value="">Ещё не знаю — помогите подобрать</option>
          <option>Есть недвижимость в Болгарии</option>
          <option>Родитель гражданина ЕС</option>
          <option>Рассматриваю варианты переезда</option>
        </select>
      </label>

      <button className="btn btn--accent btn--block" type="submit">
        Получить консультацию <IconArrow width={18} height={18} />
      </button>
      <p className="lead__note"><IconShield width={14} height={14} /> Данные защищены и не передаются третьим лицам</p>
    </form>
  )
}

/* ---------- Секции ---------- */
const directions = [
  { icon: IconHome, title: 'Владельцам недвижимости', text: 'Есть квартира или дом в Болгарии — оформим статус резидента без визовых ограничений.' },
  { icon: IconUsers, title: 'Родителям европейцев', text: 'Ваш ребёнок — гражданин ЕС? Поможем воссоединить семью и легально жить рядом.' },
  { icon: IconPassport, title: 'Будущим резидентам', text: 'Ещё выбираете путь? Подберём законное основание под вашу ситуацию и цели.' },
]

const why = [
  { icon: IconMap, title: 'Страна ЕС', text: 'Резидентство в Евросоюзе и свобода передвижения по Европе.' },
  { icon: IconSun, title: 'Мягкий климат', text: 'Море, горы и 300 солнечных дней — комфорт круглый год.' },
  { icon: IconHome, title: 'Доступное жильё', text: 'Одна из самых недорогих недвижимостей в Евросоюзе.' },
  { icon: IconEuro, title: 'Низкие налоги', text: 'Плоская ставка 10% — одна из самых выгодных в ЕС.' },
]

const steps = [
  { n: '01', icon: IconChat, title: 'Консультация', text: 'Разбираем вашу ситуацию и подбираем основание для ВНЖ.' },
  { n: '02', icon: IconDoc, title: 'Документы', text: 'Готовим и проверяем полный пакет — без ошибок и отказов.' },
  { n: '03', icon: IconPassport, title: 'Подача', text: 'Сопровождаем подачу в органы Болгарии лично или дистанционно.' },
  { n: '04', icon: IconCheck, title: 'Статус', text: 'Вы получаете карту ВНЖ. Дальше — продление и ПМЖ.' },
]

const experts = [
  { initials: 'ЕК', name: 'Елена Крылова', role: 'Ведущий миграционный юрист', exp: '9 лет практики в ЕС' },
  { initials: 'ДМ', name: 'Дмитрий Марков', role: 'Специалист по недвижимости', exp: '200+ сделок в Болгарии' },
  { initials: 'АП', name: 'Анна Петрова', role: 'Сопровождение семей', exp: '150+ воссоединений' },
]

// Объекты подтягиваются из панели управления: добавить / снять с публикации / пометить проданным
const realty = [
  { title: 'Апартаменты у моря', city: 'Бургас', price: '€72 000', area: '68 м²', rooms: '2 комнаты', status: 'active', tone: 'a' },
  { title: 'Дом с участком', city: 'Варна', price: '€139 000', area: '140 м²', rooms: '4 комнаты', status: 'active', tone: 'b' },
  { title: 'Студия в центре', city: 'София', price: '€58 000', area: '42 м²', rooms: '1 комната', status: 'sold', tone: 'c' },
  { title: 'Вилла с бассейном', city: 'Несебр', price: '€245 000', area: '210 м²', rooms: '5 комнат', status: 'active', tone: 'd' },
]

// Новости и статьи — добавляются и редактируются самостоятельно через панель управления
const news = [
  { date: '12 июля 2025', tag: 'Законы', title: 'Изменения в правилах продления ВНЖ с сентября', excerpt: 'Разбираем, что меняется в пакете документов и как подготовиться заранее.' },
  { date: '28 июня 2025', tag: 'Practice', title: 'Как оформить ВНЖ, если недвижимость оформлена на двоих', excerpt: 'Частый случай в нашей практике — объясняем порядок действий для супругов.' },
  { date: '15 июня 2025', tag: 'Жизнь в ЕС', title: 'Медицинская страховка в Болгарии: что нужно резиденту', excerpt: 'Какие полисы принимают миграционные службы и сколько это стоит в год.' },
]

const reviews = [
  { text: 'Оформили ВНЖ на всю семью за 2 месяца. Вели за руку на каждом шаге — ни одного лишнего визита.', name: 'Ольга и Сергей', place: 'Бургас' },
  { text: 'Была куча сомнений по основанию. Подобрали оптимальный путь, сэкономили и время, и деньги.', name: 'Игорь Т.', place: 'София' },
  { text: 'Всё дистанционно, я даже не прилетала до подачи. Профессионалы, рекомендую.', name: 'Марина Л.', place: 'Варна' },
]

export default function App() {
  useReveal()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 20)
    s(); window.addEventListener('scroll', s, { passive: true })
    return () => window.removeEventListener('scroll', s)
  }, [])

  return (
    <>
      {/* NAV */}
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="container nav__inner">
          <a className="brand" href="#top"><span className="brand__logo">G</span> GO!<span className="brand__accent">BG</span></a>
          <nav className="nav__links">
            <a href="#directions">Направления</a>
            <a href="#realty">Недвижимость</a>
            <a href="#steps">Как мы работаем</a>
            <a href="#news">Новости</a>
            <a href="#experts">Команда</a>
          </nav>
          <div className="nav__right">
            <div className="lang" title="Мультиязычность заложена в архитектуру: второй язык подключается без переделки сайта">
              <IconGlobe width={16} height={16} />
              <b>RU</b>
              <span className="lang__soon">EN</span>
              <span className="lang__soon">UK</span>
            </div>
            <a className="nav__phone" href="tel:+359000000000"><IconPhone width={18} height={18} /> +359 00 000 000</a>
            <a className="btn btn--accent btn--sm" href="#lead">Консультация</a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="hero" id="top">
        <div className="hero__bg" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__col">
            <span className="pill" data-reveal><IconShield width={16} height={16} /> С 2018 года · более 200 семей</span>
            <h1 className="hero__title" data-reveal>
              ВНЖ в Болгарии <span className="accent">под ключ</span> — законно и без отказов
            </h1>
            <p className="hero__lead" data-reveal>
              Полное сопровождение получения вида на жительство в стране ЕС.
              Подберём основание, подготовим документы и проведём через весь процесс —
              лично или дистанционно.
            </p>
            <ul className="hero__ticks" data-reveal>
              <li><IconCheck width={18} height={18} /> Бесплатная оценка вашей ситуации</li>
              <li><IconCheck width={18} height={18} /> Фиксированная стоимость без доплат</li>
              <li><IconCheck width={18} height={18} /> Сопровождение до получения карты ВНЖ</li>
            </ul>
            <div className="hero__stats" data-reveal>
              <div><b>200+</b><span>семей со статусом</span></div>
              <div><b>7 лет</b><span>на рынке ВНЖ</span></div>
              <div><b>98%</b><span>одобренных дел</span></div>
            </div>
          </div>
          <div className="hero__form" id="lead" data-reveal>
            <LeadForm />
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="trust">
        <div className="container trust__row">
          <span><IconShield width={20} height={20} /> Лицензированные юристы ЕС</span>
          <span><IconStar width={20} height={20} /> Рейтинг 4.9 по отзывам клиентов</span>
          <span><IconChat width={20} height={20} /> Поддержка на русском, английском и украинском</span>
        </div>
      </div>

      {/* DIRECTIONS */}
      <section className="section" id="directions">
        <div className="container">
          <div className="head" data-reveal>
            <span className="eyebrow">Направления</span>
            <h2>Найдём ваш путь к резидентству</h2>
            <p>Работаем с тремя основными основаниями для ВНЖ. Выберите близкое — или мы поможем определиться.</p>
          </div>
          <div className="cards-3">
            {directions.map((d, i) => (
              <article className="dcard" key={d.title} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="dcard__ic"><d.icon width={26} height={26} /></span>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
                <a className="dcard__link" href="#lead">Узнать подробнее <IconArrow width={16} height={16} /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="section section--muted" id="why">
        <div className="container">
          <div className="head" data-reveal>
            <span className="eyebrow">Почему Болгария</span>
            <h2>Комфортная жизнь в Евросоюзе</h2>
          </div>
          <div className="cards-4">
            {why.map((w, i) => (
              <article className="wcard" key={w.title} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="wcard__ic"><w.icon width={24} height={24} /></span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* REALTY */}
      <section className="section" id="realty">
        <div className="container">
          <div className="head" data-reveal>
            <span className="eyebrow">Недвижимость</span>
            <h2>Объекты, которые дают основание для ВНЖ</h2>
            <p>Подбираем недвижимость в Болгарии — и сразу оформляем на её основе статус резидента.</p>
          </div>

          <div className="filters" data-reveal>
            <button className="filter filter--on">Все объекты</button>
            <button className="filter">Квартиры</button>
            <button className="filter">Дома</button>
            <button className="filter">У моря</button>
            <span className="filters__hint"><IconLayers width={15} height={15} /> Фильтры настраиваются под ваш каталог</span>
          </div>

          <div className="cards-4">
            {realty.map((r, i) => (
              <article
                className={`rt ${r.status === 'sold' ? 'rt--sold' : ''}`}
                key={r.title}
                data-reveal
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <div className={`rt__img rt__img--${r.tone}`}>
                  <IconBuilding width={40} height={40} />
                  {r.status === 'sold'
                    ? <span className="rt__badge rt__badge--sold">Продано</span>
                    : <span className="rt__badge">В продаже</span>}
                </div>
                <div className="rt__body">
                  <span className="rt__city"><IconMap width={14} height={14} /> {r.city}</span>
                  <h3>{r.title}</h3>
                  <div className="rt__meta">
                    <span><IconArea width={15} height={15} /> {r.area}</span>
                    <span><IconHome width={15} height={15} /> {r.rooms}</span>
                  </div>
                  <div className="rt__foot">
                    <b>{r.price}</b>
                    {r.status === 'sold'
                      ? <span className="rt__done">Снят с публикации</span>
                      : <a className="rt__link" href="#lead">Подробнее <IconArrow width={15} height={15} /></a>}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="admin-note" data-reveal>
            <IconShield width={16} height={16} />
            Объекты добавляются, редактируются и снимаются с публикации из панели управления — без участия разработчика.
          </p>
        </div>
      </section>

      {/* STEPS */}
      <section className="section section--muted" id="steps">
        <div className="container">
          <div className="head" data-reveal>
            <span className="eyebrow">Как мы работаем</span>
            <h2>Прозрачный процесс из 4 шагов</h2>
          </div>
          <div className="steps">
            {steps.map((s, i) => (
              <article className="step" key={s.n} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="step__n">{s.n}</span>
                <span className="step__ic"><s.icon width={24} height={24} /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERTS */}
      <section className="section" id="experts">
        <div className="container">
          <div className="head" data-reveal>
            <span className="eyebrow">Команда</span>
            <h2>Ваше дело ведут эксперты</h2>
          </div>
          <div className="cards-3">
            {experts.map((e, i) => (
              <article className="ecard" key={e.name} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="ecard__ava">{e.initials}</span>
                <div>
                  <h3>{e.name}</h3>
                  <p className="ecard__role">{e.role}</p>
                  <p className="ecard__exp"><IconClock width={15} height={15} /> {e.exp}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section className="section section--muted" id="news">
        <div className="container">
          <div className="head" data-reveal>
            <span className="eyebrow">Новости и статьи</span>
            <h2>Актуальное о ВНЖ и жизни в Болгарии</h2>
            <p>Следим за изменениями в законах и делимся практикой — чтобы вы были в курсе.</p>
          </div>

          <div className="cards-3">
            {news.map((n, i) => (
              <article className="ncard" key={n.title} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="ncard__top">
                  <span className="ncard__tag">{n.tag}</span>
                  <span className="ncard__date"><IconCalendar width={14} height={14} /> {n.date}</span>
                </div>
                <h3>{n.title}</h3>
                <p>{n.excerpt}</p>
                <a className="ncard__link" href="#news">Читать <IconArrow width={15} height={15} /></a>
              </article>
            ))}
          </div>

          <p className="admin-note" data-reveal>
            <IconDoc width={16} height={16} />
            Новости и статьи вы публикуете самостоятельно через панель управления: текст, изображения, дата публикации.
          </p>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section" id="reviews">
        <div className="container">
          <div className="head" data-reveal>
            <span className="eyebrow">Отзывы</span>
            <h2>Семьи, которые уже переехали</h2>
          </div>
          <div className="cards-3">
            {reviews.map((r, i) => (
              <figure className="rcard" key={r.name} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="rcard__stars">{[0,1,2,3,4].map((k) => <IconStar key={k} width={18} height={18} />)}</div>
                <blockquote>«{r.text}»</blockquote>
                <figcaption><b>{r.name}</b><span>{r.place}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="cta">
        <div className="container cta__grid">
          <div className="cta__text" data-reveal>
            <h2>Сделайте первый шаг к ВНЖ сегодня</h2>
            <p>Бесплатная консультация ни к чему не обязывает. Расскажем о сроках, стоимости и вашем основании честно и по делу.</p>
            <ul className="cta__ticks">
              <li><IconCheck width={18} height={18} /> Ответим за 15 минут</li>
              <li><IconCheck width={18} height={18} /> Разбор вашей ситуации бесплатно</li>
            </ul>
          </div>
          <div className="cta__form" data-reveal><LeadForm compact /></div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer__grid">
          <div className="footer__brand">
            <a className="brand" href="#top"><span className="brand__logo">G</span> GO!<span className="brand__accent">BG</span></a>
            <p>Помогаем русскоязычным семьям получить ВНЖ в Болгарии с 2018 года. Более 200 успешных дел.</p>
          </div>
          <nav className="footer__col">
            <h4>Направления</h4>
            <a href="#directions">Владельцам недвижимости</a>
            <a href="#directions">Родителям европейцев</a>
            <a href="#directions">Будущим резидентам</a>
          </nav>
          <nav className="footer__col">
            <h4>Компания</h4>
            <a href="#experts">Команда</a>
            <a href="#realty">Недвижимость</a>
            <a href="#news">Новости и статьи</a>
            <a href="#steps">Как мы работаем</a>
          </nav>
          <div className="footer__col">
            <h4>Контакты</h4>
            <a href="tel:+359000000000"><IconPhone width={16} height={16} /> +359 00 000 000</a>
            <a href="#lead">Заказать консультацию</a>
            <div className="lang lang--footer"><b>RU</b><span>EN</span><span>UK</span></div>
          </div>
        </div>
        <div className="container footer__legal">
          <a href="#legal">Политика cookie</a>
          <a href="#legal">Условия использования</a>
          <a href="#legal">Политика конфиденциальности</a>
          <a href="#lead">Контакты</a>
        </div>
        <div className="container footer__bottom">
          <span>© 2025 GO!BG · ВНЖ в Болгарии под ключ</span>
          <span className="footer__proto">Прототип · дизайн-концепт главной страницы</span>
        </div>
      </footer>
    </>
  )
}
