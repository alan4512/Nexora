import Text, { type Content } from './Text'

type PageIntroProps = {
  eyebrow: Content
  title: Content
  lead?: Content
}

/** Page heading block: small label, the page's only h1, and a short lead. */
export default function PageIntro({ eyebrow, title, lead }: PageIntroProps) {
  return (
    <header className="page-intro">
      <p className="eyebrow">
        <Text value={eyebrow} />
      </p>
      <h1 className="page-title">
        <Text value={title} />
      </h1>
      {lead ? (
        <p className="page-lead">
          <Text value={lead} />
        </p>
      ) : null}
    </header>
  )
}
