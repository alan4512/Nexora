import type { Teacher } from '../data/teachers'
import Heading, { type HeadingLevel } from './Heading'

type TeacherCardProps = {
  teacher: Teacher
  headingLevel?: HeadingLevel
}

export default function TeacherCard({ teacher, headingLevel = 2 }: TeacherCardProps) {
  const valueClass = teacher.placeholder ? 'teacher-value placeholder' : 'teacher-value'

  return (
    <li className="teacher-card">
      <img
        className="teacher-photo"
        src={teacher.photo}
        alt={teacher.photoAlt}
        width={480}
        height={480}
        loading="lazy"
        decoding="async"
      />
      <div className="teacher-body">
        <Heading level={headingLevel} className="teacher-name">
          {teacher.name}
        </Heading>
        <dl className="teacher-details">
          <div>
            <dt>Должность</dt>
            <dd className={valueClass}>{teacher.position}</dd>
          </div>
          <div>
            <dt>Специализация</dt>
            <dd className={valueClass}>{teacher.subject}</dd>
          </div>
          <div>
            <dt>Биография</dt>
            <dd className={valueClass}>{teacher.bio}</dd>
          </div>
        </dl>
      </div>
    </li>
  )
}
