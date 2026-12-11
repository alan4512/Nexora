import type { Subject } from '../data/curriculum'
import DemoLabel from './DemoLabel'
import Placeholder from './Placeholder'

type SubjectCardProps = {
  subject: Subject
}

export default function SubjectCard({ subject }: SubjectCardProps) {
  return (
    <li className="subject-card">
      <p className="subject-meta">
        <span className="subject-icon" aria-hidden="true" />
        {subject.demo ? <DemoLabel /> : null}
      </p>
      <p className="subject-name">{subject.name}</p>
      {subject.description ? (
        <p className="subject-description">{subject.description}</p>
      ) : (
        <Placeholder />
      )}
    </li>
  )
}
