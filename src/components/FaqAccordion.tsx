import { useState } from 'react'
import type { FaqItem } from '../data/faq'
import type { Localized } from '../i18n/localize'
import Text from './Text'

type FaqAccordionProps = {
  items: Localized<FaqItem>[]
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>([])

  function toggle(id: string) {
    setOpenIds((current) =>
      current.includes(id) ? current.filter((openId) => openId !== id) : [...current, id],
    )
  }

  return (
    <ul className="faq-list">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id)
        const buttonId = `faq-question-${item.id}`
        const panelId = `faq-answer-${item.id}`

        return (
          <li className={isOpen ? 'faq-item is-open' : 'faq-item'} key={item.id}>
            <h3 className="faq-heading">
              <button
                id={buttonId}
                className="faq-question"
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
              >
                <span>
                  <Text value={item.question} />
                </span>
                <span className="faq-icon" aria-hidden="true" />
              </button>
            </h3>
            <div id={panelId} className="faq-panel" role="region" aria-labelledby={buttonId}>
              <div className="faq-panel-inner">
                <p className="faq-answer">
                  <Text value={item.answer} />
                </p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
