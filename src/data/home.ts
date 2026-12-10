import homeJson from './home.json'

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

export const homeContent: HomeContent = homeJson
