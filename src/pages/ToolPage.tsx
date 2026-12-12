import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import CopyCommand from '../components/CopyCommand.tsx'
import { findTool } from '../data/tools.ts'
import NotFound from './NotFound.tsx'

export default function ToolPage() {
  const { slug = '' } = useParams()
  const tool = findTool(slug)

  useEffect(() => {
    if (tool) document.title = `${tool.name} | India First Labs`
  }, [tool])

  if (!tool) return <NotFound />

  return (
    <article className="tool">
      <header className="tool__hero">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link to="/#tools">Tools</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{tool.name}</span>
          </nav>
          <h1>{tool.name}</h1>
          <p className="tool__tagline">{tool.tagline}</p>
          <dl className="facts">
            <div><dt>Category</dt><dd>{tool.category}</dd></div>
            <div><dt>Language</dt><dd>{tool.stack}</dd></div>
            <div><dt>License</dt><dd>{tool.license}</dd></div>
            {tool.version && <div><dt>Version</dt><dd>{tool.version}</dd></div>}
            {tool.downloadBadge && (
              <div>
                <dt>Downloads</dt>
                <dd>
                  <img
                    className="facts__badge"
                    src={tool.downloadBadge}
                    alt={`Total downloads of ${tool.name}`}
                    height={20}
                    loading="lazy"
                  />
                </dd>
              </div>
            )}
          </dl>
        </div>
        <div className="tricolour-rule" aria-hidden="true" />
      </header>

      <div className="wrap tool__body">
        <aside className="tool__aside">
          <div className="install">
            <h2>{tool.install.label}</h2>
            <CopyCommand command={tool.install.command} />
          </div>
          <ul className="tool__links">
            {tool.links.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
          <p className="tool__india">
            <span lang="hi" className="hindi-mark">भारत के लिए क्यों</span>
            {tool.forIndia}
          </p>
        </aside>

        <div className="tool__content">
          <section aria-labelledby="features-title">
            <h2 id="features-title">What you get</h2>
            <dl className="features">
              {tool.features.map((f) => (
                <div key={f.title}>
                  <dt>{f.title}</dt>
                  <dd>{f.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          {tool.sections.map((s) => (
            <section key={s.heading} className="doc">
              <h2>{s.heading}</h2>
              {s.body?.map((para) => <p key={para}>{para}</p>)}
              {s.list && (
                <ul>{s.list.map((item) => <li key={item}>{item}</li>)}</ul>
              )}
              {s.code && (
                <figure className="code">
                  <pre tabIndex={0} aria-label={`${s.code.lang} example`}>
                    <code>{s.code.source}</code>
                  </pre>
                  {s.code.caption && <figcaption>{s.code.caption}</figcaption>}
                </figure>
              )}
            </section>
          ))}

          {tool.openSource && (
            <p className="tool__more">
              The full guide, with every option and error, is in the{' '}
              <a href={tool.links[0].href}>README on GitHub</a>.
            </p>
          )}
        </div>
      </div>
    </article>
  )
}
