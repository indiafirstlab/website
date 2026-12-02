import { useEffect } from 'react'
import { Link } from 'react-router'
import Wave from '../components/Wave.tsx'
import { GITHUB_ORG, tools } from '../data/tools.ts'

const principles = [
  {
    hindi: 'भारत पहले',
    title: 'India first',
    text: 'Indian languages, Indian services, and the phones, laptops and connections Indians really use. What other tools treat as an edge case is our starting point.',
  },
  {
    hindi: 'हर भारतीय के लिए',
    title: 'For every Indian',
    text: 'For a student on a budget laptop, a shop going digital, or a team building the next big app. Tools that are open source have their code on GitHub for anyone to read and improve.',
  },
  {
    hindi: 'सीधा और हल्का',
    title: 'Simple and light',
    text: 'Few dependencies, clear errors and plain documentation, so a tool works on a modest laptop and a slow connection.',
  },
]

export default function Home() {
  useEffect(() => {
    document.title = 'India First Labs | Making for Indians, made by Indians'
  }, [])

  return (
    <>
      <section className="hero">
        <div className="wrap hero__inner">
          <p className="hero__namaste" lang="hi">नमस्ते!</p>
          <h1 className="hero__title">
            <span className="hero__line">Making for Indians,</span>{' '}
            <span className="hero__line">made by Indians.</span>
          </h1>
          <p className="hero__lede">
            Tools and software for the way India works. India First Labs builds software for Indian developers, businesses and everyday users,
            in the languages we speak and on the devices we use.
          </p>
          <div className="hero__actions">
            <Link className="btn btn--saffron" to="/#tools">See the tools</Link>
            <a className="btn btn--ghost" href={GITHUB_ORG}>Follow on GitHub</a>
          </div>
        </div>
        <Wave />
      </section>

      <section id="tools" className="section" aria-labelledby="tools-title">
        <div className="wrap">
          <header className="section__head">
            <h2 id="tools-title">
              <span lang="hi" className="hindi-mark">औज़ार</span>
              Tools
            </h2>
            <p>Each one is ready to install today.</p>
          </header>

          <ul className="ledger">
            {tools.map((tool) => (
              <li key={tool.slug} className="ledger__row">
                <div className="ledger__meta">
                  <span className="tag tag--green">{tool.category}</span>
                  <span className="tag">{tool.stack}</span>
                  {tool.openSource && <span className="tag">Open source</span>}
                </div>
                <div className="ledger__main">
                  <h3>
                    <Link to={`/tools/${tool.slug}`} className="ledger__link">{tool.name}</Link>
                  </h3>
                  <p>{tool.tagline}</p>
                </div>
                <code className="ledger__install">{tool.install.command}</code>
              </li>
            ))}
            <li className="ledger__row ledger__row--soon">
              <div className="ledger__main">
                <h3>More tools are on the way</h3>
                <p>
                  New tools appear here as they are released. Watch the{' '}
                  <a href={GITHUB_ORG}>GitHub organisation</a> to hear first.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section id="approach" className="section section--mist" aria-labelledby="approach-title">
        <div className="wrap">
          <header className="section__head">
            <h2 id="approach-title">
              <span lang="hi" className="hindi-mark">हमारे उसूल</span>
              Our approach
            </h2>
          </header>
          <div className="principles">
            {principles.map((p) => (
              <div key={p.title} className="principle">
                <p className="principle__hindi" lang="hi">{p.hindi}</p>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="join-title">
        <div className="wrap join">
          <div>
            <h2 id="join-title">
              <span lang="hi" className="hindi-mark">साथ मिलकर बनाएँ</span>
              Build with us
            </h2>
            <p>
              Found a bug, need a feature, or have an idea for a tool India needs?
              Tell us on GitHub. On our open-source tools, pull requests are welcome too.
            </p>
          </div>
          <a className="btn btn--primary" href={GITHUB_ORG}>Share it on GitHub</a>
        </div>
      </section>
    </>
  )
}
