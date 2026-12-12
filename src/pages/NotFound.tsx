import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="wrap page missing">
      <h1>Page not found</h1>
      <p>This link may have changed. You can still browse my work or return to the homepage.</p>
      <div className="actions">
        <Link to="/" className="text-link"><ArrowLeft aria-hidden="true" /> Home</Link>
        <Link to="/projects" className="button">All projects <ArrowRight aria-hidden="true" /></Link>
      </div>
    </div>
  )
}
