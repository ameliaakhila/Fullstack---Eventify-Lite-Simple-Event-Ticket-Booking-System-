import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="page">
      <article className="card empty">
        <h1>Page Not Found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link className="button button--primary" to="/">
          Back to Event List
        </Link>
      </article>
    </section>
  )
}

export default NotFoundPage
