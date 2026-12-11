import { useState } from 'react'
import type { CurriculumYear } from '../data/curriculum'
import type { LText } from '../i18n/localize'
import { formatMessage, useMessages } from '../i18n/messages'
import DemoLabel from './DemoLabel'
import Placeholder from './Placeholder'
import SubjectCard from './SubjectCard'
import Text from './Text'

type CurriculumRoadmapProps = {
  years: CurriculumYear[]
  note: LText
}

const PANEL_ID = 'roadmap-year-panel'

export default function CurriculumRoadmap({ years, note }: CurriculumRoadmapProps) {
  const messages = useMessages()
  const [selectedYear, setSelectedYear] = useState(years[0]?.year)
  const current = years.find((item) => item.year === selectedYear)

  return (
    <div className="roadmap">
      <div className="year-switcher" role="group" aria-label={messages.curriculum.yearSwitcher}>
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
              <Text value={item.title} />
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
              <Text value={current.title} />
            </h3>
            <p className="year-panel-note">
              <Text value={note} />
            </p>
          </header>

          <div className="year-panel-layout">
            <div className="year-stages">
              <h4 className="year-block-title">{messages.curriculum.stages}</h4>
              <ol className="stage-list">
                {current.items.map((stage) => (
                  <li className="stage-item" key={stage.id}>
                    <span className="stage-item-dot" aria-hidden="true" />
                    <div>
                      <p className="stage-item-title">
                        <Text value={stage.title} />
                        {stage.demo ? <DemoLabel /> : null}
                      </p>
                      <p className="stage-item-text">
                        <Text value={stage.description} />
                      </p>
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
                    {formatMessage(messages.curriculum.semester, { number: semester.number })}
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
