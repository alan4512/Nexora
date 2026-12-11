import type { Subject } from '../data/curriculum'
import type { Localized } from '../i18n/localize'
import DemoLabel from './DemoLabel'
import Placeholder from './Placeholder'
import Text from './Text'

type SubjectCardProps = {
  subject: Localized<Subject>
}

export default function SubjectCard({ subject }: SubjectCardProps) {
  return (
    <li className="subject-card">
      <p className="subject-meta">
        <span className="subject-icon" aria-hidden="true" />
        {subject.demo ? <DemoLabel /> : null}
      </p>
      <p className="subject-name">
        <Text value={subject.name} />
      </p>
      {subject.description ? (
        <p className="subject-description">
          <Text value={subject.description} />
        </p>
      ) : (
        <Placeholder />
      )}
    </li>
  )
}
