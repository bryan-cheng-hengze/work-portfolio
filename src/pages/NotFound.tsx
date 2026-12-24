import { ArrowLeft, ArrowRight } from 'lucide-react'
import { PageIntro } from '@/components/PageIntro'
import { PageLink } from '@/components/PageLink'

export function NotFoundPage() {
  return (
    <div className="wrap page missing">
      <PageIntro title="Page not found">
        <p>This link may have changed. You can still browse my work or return to the homepage.</p>
        <div className="actions">
          <PageLink to="/projects" className="button button-accent">All projects <ArrowRight aria-hidden="true" /></PageLink>
          <PageLink to="/" className="text-link"><ArrowLeft aria-hidden="true" /> Home</PageLink>
        </div>
      </PageIntro>
    </div>
  )
}
