import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-identity">
        <Link className="brand footer-brand" to="/">
          <span translate="no">Nexora</span>
        </Link>
        <p>Software Engineering — Engineering College</p>
      </div>
      <p>Финальный проект по программной инженерии</p>
      <Link className="footer-link" to="/contacts">
        Контакты
      </Link>
    </footer>
  )
}
