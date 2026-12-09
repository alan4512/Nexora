import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFoundPage() {
  usePageTitle('Страница не найдена')

  return (
    <>
      <PageIntro
        eyebrow="Ошибка 404"
        title="Страница не найдена"
        lead="Возможно, адрес введён с ошибкой или страница была перемещена."
      />
      <section className="page-section">
        <Link className="button button-primary" to="/">
          На главную
        </Link>
      </section>
    </>
  )
}
