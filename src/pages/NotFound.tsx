import { useEffect } from 'react'
import { Link } from 'react-router'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | India First Labs'
  }, [])
  return (
    <section className="wrap not-found">
      <p className="hindi-mark" lang="hi">यह पन्ना नहीं मिला</p>
      <h1>This page doesn’t exist</h1>
      <p>The link may be old, or the tool may have moved.</p>
      <Link className="btn btn--primary" to="/">Go to the home page</Link>
    </section>
  )
}
