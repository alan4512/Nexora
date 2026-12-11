import { createContent } from '../i18n/localize'
import en from './en/home.json'
import ky from './ky/home.json'
import ru from './ru/home.json'

export type LifecycleStage = {
  id: string
  title: string
  detail: string
}

export type HomeContent = {
  hero: {
    eyebrow: string
    tagline: string
    description: string
  }
  lifecycle: {
    title: string
    stages: LifecycleStage[]
    footer: string
  }
  approach: {
    eyebrow: string
    title: string
    text: string
  }
  cta: {
    title: string
    text: string
  }
}

const source: HomeContent = ru

export const getHomeContent = createContent(source, { ky, en })
