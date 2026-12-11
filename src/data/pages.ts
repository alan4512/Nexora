import { createContent } from '../i18n/localize'
import en from './en/pages.json'
import ky from './ky/pages.json'
import ru from './ru/pages.json'

export type PageContent = typeof ru

const source: PageContent = ru

export const getPageContent = createContent(source, { ky, en })
