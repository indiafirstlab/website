import { Link } from 'react-router'
import { GITHUB_ORG } from '../data/tools.ts'
import Logo from './Logo.tsx'

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <Link to="/" className="brand" aria-label="India First Labs, home">
          <Logo />
        </Link>
        <nav aria-label="Main">
          <ul className="nav">
            <li><Link to="/#tools">Tools</Link></li>
            <li><Link to="/#approach">Our approach</Link></li>
            <li><a href={GITHUB_ORG} target="_blank">GitHub</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
