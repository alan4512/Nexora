import type { ReactNode } from 'react'

export type HeadingLevel = 2 | 3

type HeadingProps = {
  level: HeadingLevel
  className?: string
  children: ReactNode
}

/** Card heading whose level follows the surrounding page outline. */
export default function Heading({ level, className, children }: HeadingProps) {
  const Tag = level === 3 ? 'h3' : 'h2'
  return <Tag className={className}>{children}</Tag>
}
