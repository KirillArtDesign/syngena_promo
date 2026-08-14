import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header';
import Logo from './components/Logo';
import SequenceCanvas from './components/SequenceCanvas';
import SequenceFilm from './components/SequenceFilm';
import RegistrationForm from './components/RegistrationForm';
import GlassSurface from './components/GlassSurface';
import GradualBlur from './components/GradualBlur';

gsap.registerPlugin(ScrollTrigger);

const assetUrl = path => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

const facts = [
  ['Более 200 лидеров отрасли', 'Практики из разных регионов страны, специалисты крупных агрохолдингов, независимые хозяйства, эксперты и представители бизнеса'],
  ['88+ сортов сои на одном поле', 'Возможность увидеть результаты ведущих семенных компаний в одинаковых условиях и провести собственное сравнение'],
  ['Топ-14 семеноводческих организаций', 'Селекционеры и поставщики семян представят свои сорта и ответят на вопросы непосредственно на демонстрационных площадках'],
  ['Реальные результаты сезона', 'Демонстрационные посевы, технологии защиты растений и решения, эффективность которых можно оценить своими глазами']
];

const program = [
  {
    image: 18,
    title: 'Демонстрация сортов сои',
    text: 'Познакомьтесь с 88 сортами сои ведущих селекционных компаний. Сравните сорта в реальных полевых условиях, оцените особенности развития растений, обсудите потенциал урожайности с экспертами компаний-селекционеров и получите рекомендации под задачи вашего хозяйства.',
    tags: ['88 сортов', 'Полевые условия', 'Эксперты селекции']
  },
  {
    image: 40,
    title: 'Технологии защиты растений',
    text: 'Посмотрите, как современные системы защиты работают в реальном посеве. Сопоставьте схемы, задайте вопросы специалистам и оцените результат непосредственно в поле.',
    tags: ['Практика', 'Защита растений', 'Результат сезона']
  },
  {
    image: 62,
    title: 'Экспертные разборы',
    text: 'Обсудите выбор сортов, питание и технологические решения с теми, кто ежедневно принимает решения на тысячах гектаров. Только конкретные кейсы и измеримые результаты.',
    tags: ['Агрономия', 'Кейсы', 'Вопросы экспертам']
  },
  {
    image: 86,
    title: 'Открытый диалог с селекционерами',
    text: 'Встретьтесь с представителями ведущих семенных компаний у их демонстрационных участков. Узнайте о потенциале новинок и условиях, в которых сорт раскрывается лучше всего.',
    tags: ['14 компаний', 'Селекция', 'Новые сорта']
  },
  {
    image: 108,
    title: 'Профессиональные знакомства',
    text: 'Один день, чтобы встретить коллег из разных регионов, обменяться наблюдениями сезона и найти контакты для будущих полевых испытаний и совместных проектов.',
    tags: ['200+ участников', 'Нетворкинг', 'Вся отрасль']
  }
];

const reviews = [
  ['«За один день увидели больше сортов и технологических решений, чем обычно удаётся собрать за весь сезон поездок по демо-площадкам».', 'Имя Фамилия, должность, компания'],
  ['«Здесь можно сравнить результаты в одинаковых условиях и сразу обсудить детали с селекционерами — без рекламных обещаний и лишней теории».', 'Участник мероприятия, агроном'],
  ['«Главная ценность — прямой разговор с коллегами. За несколько часов собрали идеи, которые уже проверяем в собственном хозяйстве».', 'Руководитель сельхозпредприятия'],
  ['«Редкий формат, где технологии показывают не на слайдах, а в поле. Видно состояние растений, можно задать любой практический вопрос».', 'Специалист по защите растений'],
  ['«Масштаб впечатляет: сорта, компании и эксперты собраны на одной площадке. Это экономит месяцы самостоятельных поездок».', 'Представитель семенной компании'],
  ['«Возвращаемся каждый год, потому что программа меняется вместе с сезоном и всегда даёт материал для решений на следующий год».', 'Постоянный участник мероприятия']
];

export default function App() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const context = gsap.context(() => {
      if (!reduceMotion) {
        gsap.from('.hero h1, .hero__lead', {
          y: 34, duration: 1.15, stagger: 0.12, ease: 'power3.out', delay: 0.25
        });

        gsap.from('.fact-card', {
          y: 50, stagger: 0.08, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: '.facts', start: 'top 82%' }
        });

        gsap.fromTo('.about-sticky',
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '#about',
              start: 'top bottom',
              end: 'top 62%',
              scrub: 0.35
            }
          }
        );

        // Each program card uses a scrubbed three-state timeline:
        // The complete glass card scales as one surface. There is no vertical
        // translation, so cards return to the exact 20px gap at scale 1.
        gsap.utils.toArray('.program-card-wrap').forEach((wrap) => {
          const card = wrap.querySelector('.program-card');
          gsap.timeline({
            scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: true }
          })
            .fromTo(card, { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.42, ease: 'none' })
            .to(card, { scale: 0.94, opacity: 0, duration: 0.58, ease: 'none' });
        });

        const reviewSection = document.querySelector('.reviews-section');
        const track = document.querySelector('.reviews-track');
        const setTrackX = gsap.quickSetter(track, 'x', 'px');
        const setReviews = progress => {
          const total = track.scrollWidth;
          const lastCard = track.lastElementChild;
          const start = window.innerWidth * 0.92;
          const end = -total + window.innerWidth * 0.72;
          const lastCardFullyVisible = window.innerWidth - 20 - lastCard.offsetLeft - lastCard.offsetWidth;
          const overlayStart = 2 / 3;
          const base = progress <= overlayStart
            ? gsap.utils.interpolate(start, lastCardFullyVisible, progress / overlayStart)
            : gsap.utils.interpolate(lastCardFullyVisible, end, (progress - overlayStart) / (1 - overlayStart));
          setTrackX(base);
        };
        setReviews(0);

        // The heading completes its fade-up during the final 100px before
        // the horizontal card movement begins at section top = viewport top.
        gsap.fromTo('.reviews-heading',
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: reviewSection,
              start: 'top 100px',
              end: 'top top',
              scrub: true
            }
          }
        );

        ScrollTrigger.create({
          trigger: reviewSection,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.35,
          invalidateOnRefresh: true,
          onRefresh: self => setReviews(self.progress),
          onUpdate: self => setReviews(self.progress)
        });

        gsap.fromTo('.film',
          { clipPath: 'inset(12% 12% 12% 12% round 36px)', scale: 0.8 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.film', start: 'top 90%', end: 'top 55%', scrub: 0.4 }
          }
        );

        gsap.utils.toArray('.registration-copy, .registration-form').forEach((element) => {
          gsap.fromTo(element,
            { scale: 0.8, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: element,
                start: 'top bottom',
                end: 'top 62%',
                scrub: 0.35
              }
            }
          );
        });
      }

      ScrollTrigger.create({
        trigger: '.light-shell',
        start: 'top 80px',
        end: 'bottom top',
        toggleClass: { targets: '#site-header', className: 'is-light' }
      });
    }, rootRef);

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    const deepLink = window.setTimeout(() => {
      if (!window.location.hash) return;
      document.querySelector(window.location.hash)?.scrollIntoView({ block: 'start' });
      ScrollTrigger.update();
    }, 50);
    return () => {
      window.clearTimeout(refresh);
      window.clearTimeout(deepLink);
      context.revert();
    };
  }, []);

  return (
    <main ref={rootRef}>
      <Header />
      <div className="experience">
        <SequenceCanvas />

        <section className="screen hero" id="hero">
          <div className="hero__content">
            <h1>Вся отрасль<br />на одном поле</h1>
            <p className="hero__lead">Более 200 агрономов, руководителей хозяйств, семеноводов, производителей и переработчиков соберутся на крупнейшей ежегодной встрече профессионалов соеводства в России. Здесь сравнивают сорта не по каталогам, а в поле. Обсуждают технологии не в теории, а по результатам сезона. Задают вопросы напрямую селекционерам, экспертам и тем, кто ежедневно работает с соей на тысячах гектаров.</p>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-sticky section-container">
            <div className="section-intro">
              <h2>Место встречи тех,<br />кто формирует будущее соеводства</h2>
              <p>«Главные по сое» — ежегодная отраслевая встреча, которая объединяет ключевых участников рынка: агрономов, руководителей хозяйств, селекционеров и переработчиков. Это крупнейшая профессиональная площадка для открытого обмена опытом в области выращивания сои.<br />За один день участники получают концентрат практики, который обычно собирается месяцами — через полевые испытания, рабочие контакты и обсуждения с коллегами.</p>
            </div>
            <div className="facts">
              {facts.map(([title, text], index) => (
                <GlassSurface key={title} className="fact-card glass-card" width="100%" height="100%" borderRadius={24} backgroundOpacity={0.08} saturation={1.45} distortionScale={-105} redOffset={2} greenOffset={12} blueOffset={22}>
                  <span className="fact-card__index">0{index + 1}</span><h3>{title}</h3><p>{text}</p>
                </GlassSurface>
              ))}
            </div>
          </div>
        </section>

        <section className="program-section" id="program">
          <div className="program-heading-zone">
            <h2 className="program-heading">Программа мероприятия</h2>
          </div>
          <div className="program-list">
            {program.map((item, index) => (
              <div className="program-card-wrap" key={item.title}>
                <GlassSurface className="program-card glass-card" width="min(920px, calc(100% - var(--card-gutter)))" height="auto" borderRadius={24} backgroundOpacity={0.08} saturation={1.5} distortionScale={-115} redOffset={3} greenOffset={14} blueOffset={26}>
                  <div className="program-card__image" style={{ backgroundImage: `url(${assetUrl(`/sequence/frame${String(item.image).padStart(3, '0')}.png`)})` }}><span>0{index + 1}</span></div>
                  <div className="program-card__copy"><h3>{item.title}</h3><p>{item.text}</p><div className="tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
                </GlassSurface>
              </div>
            ))}
          </div>
        </section>

        <section className="reviews-section" id="reviews">
          <div className="reviews-sticky">
            <div className="reviews-heading"><h2>Что говорят те, кто уже был<br />на «Главных по сое»</h2></div>
            <div className="reviews-viewport">
              <div className="reviews-track">
                {reviews.map(([quote, author], index) => (
                  <GlassSurface key={index} className="review-card glass-card" width="var(--review-width)" height="var(--review-height)" borderRadius={28} backgroundOpacity={0.1} saturation={1.55} distortionScale={-125} redOffset={4} greenOffset={14} blueOffset={28}>
                    <p>{quote}</p><footer>{author}</footer>
                  </GlassSurface>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="light-shell">
        <section className="video-section section-container" id="video">
          <h2>Посмотрите, как это было<br />в прошлом году</h2>
          <SequenceFilm />
        </section>

        <section className="registration-section section-container" id="registration">
          <div className="registration-copy">
            <h2>Если работа с соей — часть вашей профессии, эта встреча должна быть в вашем календаре</h2>
            <p>20 августа 2026 года в Институте защиты семян Syngenta в Воронеже соберутся те, кто принимает решения в соеводстве: агрономы, руководители хозяйств, селекционеры, семенные компании и переработчики.<br />За один день вы сможете увидеть более 88 сортов сои, познакомиться с результатами применения современных технологий, получить консультации экспертов и обсудить практические вопросы напрямую с лидерами отрасли.<br />Присоединяйтесь к крупнейшей ежегодной встрече профессионалов соеводства России.</p>
          </div>
          <RegistrationForm />
        </section>

        <footer className="footer"><Logo /><p>20 августа 2026 · Воронеж</p><a href="#hero">Наверх ↑</a></footer>
      </div>

      <GradualBlur
        target="page"
        position="bottom"
        height="6rem"
        strength={1}
        divCount={2}
        curve="bezier"
        exponential
        opacity={0.8}
        zIndex={10000}
      />
    </main>
  );
}
