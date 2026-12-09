type PlaceholderProps = {
  text?: string
}

/** Neutral text shown instead of a fact the college has not confirmed yet. */
export default function Placeholder({ text = 'Информация уточняется' }: PlaceholderProps) {
  return <p className="placeholder">{text}</p>
}
