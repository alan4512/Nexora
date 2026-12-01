const developmentStages = [
  { number: '01', title: 'Требования', detail: 'Понять задачу' },
  { number: '02', title: 'Архитектура', detail: 'Спроектировать решение' },
  { number: '03', title: 'Разработка', detail: 'Создать продукт' },
  { number: '04', title: 'Тестирование', detail: 'Проверить качество' },
]

const focusAreas = [
  {
    number: '01',
    title: 'Ясные требования',
    description:
      'Определяем проблему, аудиторию и ожидаемый результат до начала разработки.',
  },
  {
    number: '02',
    title: 'Продуманная архитектура',
    description:
      'Разделяем ответственность и выбираем решения, которые легко объяснить и развивать.',
  },
  {
    number: '03',
    title: 'Поддерживаемый код',
    description:
      'Строим понятную основу проекта, в которой проще вносить изменения и находить ошибки.',
  },
  {
    number: '04',
    title: 'Проверяемое качество',
    description:
      'Проверяем поведение системы и оцениваем результат, а не только факт написания кода.',
  },
]

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Перейти к содержимому
      </a>

      <div className="site-shell">
        <header className="site-header">
          <a className="brand" href="#overview" aria-label="Nexora — главная">
            <span className="brand-mark" aria-hidden="true">
              <span />
            </span>
            <span translate="no">Nexora</span>
          </a>

          <nav className="site-nav" aria-label="Основная навигация">
            <a href="#overview">Обзор</a>
            <a href="#capabilities">Направления</a>
            <a href="#approach">Подход</a>
          </nav>

          <span className="course-label">Software Engineering</span>
        </header>

        <main className="page-main" id="main-content">
          <section className="hero-section" id="overview" aria-labelledby="hero-title">
            <div className="hero-copy">
              <p className="eyebrow">Финальный проект · Web &amp; Internet Technologies</p>
              <h1 className="hero-title" id="hero-title">
                От инженерной идеи — к надёжному программному решению.
              </h1>
              <p className="hero-description">
                Nexora — учебный проект по программной инженерии о полном цикле
                создания программного обеспечения: от понимания задачи до
                проверки готового решения.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#capabilities">
                  Изучить направления
                </a>
                <a className="text-link" href="#approach">
                  Инженерный подход
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
              <p className="hero-note">
                Один проект. Внимание к каждому этапу.
              </p>
            </div>

            <figure className="workflow-figure">
              <figcaption className="workflow-heading">
                <span className="workflow-indicator" aria-hidden="true" />
                Жизненный цикл разработки
              </figcaption>
              <ol className="workflow-list">
                {developmentStages.map((stage) => (
                  <li className="workflow-stage" key={stage.number}>
                    <span className="stage-number">{stage.number}</span>
                    <span className="stage-copy">
                      <span className="stage-title">{stage.title}</span>
                      <span className="stage-detail">{stage.detail}</span>
                    </span>
                    <span className="stage-node" aria-hidden="true" />
                  </li>
                ))}
              </ol>
              <div className="workflow-footer">
                <span className="workflow-footer-line" aria-hidden="true" />
                <span>Последовательность важна</span>
              </div>
            </figure>
          </section>

          <section
            className="capabilities-section"
            id="capabilities"
            aria-labelledby="capabilities-title"
          >
            <div className="section-heading">
              <div>
                <p className="eyebrow">В фокусе проекта</p>
                <h2 className="section-title" id="capabilities-title">
                  Качество закладывается на каждом этапе.
                </h2>
              </div>
              <p className="section-intro">
                Программная инженерия помогает превратить хорошую идею в
                понятное, надёжное и развиваемое решение.
              </p>
            </div>

            <div className="focus-grid">
              {focusAreas.map((area) => (
                <article className="focus-item" key={area.number}>
                  <span className="focus-number">{area.number}</span>
                  <div>
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="approach-section" id="approach" aria-labelledby="approach-title">
            <p className="eyebrow">Принцип Nexora</p>
            <div className="approach-content">
              <h2 className="section-title" id="approach-title">
                Сначала понять задачу. Затем спроектировать. И только после —
                писать код.
              </h2>
              <p>
                Этот проект показывает, что сильное программное решение
                начинается не с количества строк, а с ясных целей, обоснованных
                решений и внимательной проверки результата.
              </p>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <a className="brand footer-brand" href="#overview">
            <span translate="no">Nexora</span>
          </a>
          <p>Финальный проект по программной инженерии</p>
        </footer>
      </div>
    </>
  )
}
