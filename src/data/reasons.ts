import reasonsJson from './reasons.json'

export type Reason = {
  id: string
  title: string
  description: string
}

export const reasons: Reason[] = reasonsJson
