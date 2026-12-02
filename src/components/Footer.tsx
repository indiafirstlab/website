import { GITHUB_ORG } from '../data/tools.ts'
import Logo from './Logo.tsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <div>
          <Logo inverse />
          <p className="site-footer__made">
            <span lang="hi">भारतीयों के लिए, भारतीयों द्वारा।</span>
            <br />
            Making for Indians, made by Indians.
          </p>
        </div>
        <nav aria-label="Elsewhere">
          <h2>Elsewhere</h2>
          <ul>
            <li><a href={GITHUB_ORG}>GitHub</a></li>
            <li><a href={`${GITHUB_ORG}?tab=repositories`}>All repositories</a></li>
          </ul>
        </nav>
      </div>
      <div className="wrap site-footer__base">
        <small>© {new Date().getFullYear()} India First Labs</small>
      </div>
    </footer>
  )
}
