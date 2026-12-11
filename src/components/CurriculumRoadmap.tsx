import { useState } from 'react'
import type { CurriculumYear } from '../data/curriculum'
import DemoLabel from './DemoLabel'
import Placeholder from './Placeholder'
import SubjectCard from './SubjectCard'

type CurriculumRoadmapProps = {
  years: CurriculumYear[]
}

const PANEL_ID = 'roadmap-year-panel'

export default function CurriculumRoadmap({ years }: CurriculumRoadmapProps) {
  const [selectedYear, setSelectedYear] = useState(years[0]?.year)
  const current = years.find((item) => item.year === selectedYear)

  return (
    <div className="roadmap">
      <div className="year-switcher" role="group" aria-label="Выбор курса">
        {years.map((item) => {
          const isSelected = item.year === selectedYear
          return (
            <button
              key={item.id}
              className="year-option"
              type="button"
              aria-pressed={isSelected}
              aria-controls={PANEL_ID}
              onClick={() => setSelectedYear(item.year)}
            >
              <span className="year-option-number" aria-hidden="true">
                {String(item.year).padStart(2, '0')}
              </span>
              {item.title}
            </button>
          )
        })}
      </div>

      {current ? (
        <section
          key={current.id}
          id={PANEL_ID}
          className="year-panel"
          aria-labelledby={`${current.id}-title`}
        >
          <header className="year-panel-header">
            <h3 className="year-panel-title" id={`${current.id}-title`}>
              {current.title}
            </h3>
            <p className="year-panel-note">
              Ниже — демонстрационная структура. Официальные дисциплины и их распределение по
              семестрам уточняются.
            </p>
          </header>

          <div className="year-panel-layout">
            <div className="year-stages">
              <h4 className="year-block-title">Этапы курса</h4>
              <ol className="stage-list">
                {current.items.map((stage) => (
                  <li className="stage-item" key={stage.id}>
                    <span className="stage-item-dot" aria-hidden="true" />
                    <div>
                      <p className="stage-item-title">
                        {stage.title}
                        {stage.demo ? <DemoLabel /> : null}
                      </p>
                      <p className="stage-item-text">{stage.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="year-semesters">
              {current.semesters.length === 0 ? <Placeholder /> : null}
              {current.semesters.map((semester) => (
                <section
                  className="semester"
                  key={semester.id}
                  aria-labelledby={`${semester.id}-title`}
                >
                  <h4 className="year-block-title" id={`${semester.id}-title`}>
                    Семестр {semester.number}
                  </h4>
                  <ul className="subject-grid">
                    {semester.subjects.map((subject) => (
                      <SubjectCard key={subject.id} subject={subject} />
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <Placeholder />
      )}
    </div>
  )
}
