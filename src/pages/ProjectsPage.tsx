import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { projectsMeta } from '@/lib/seo'
import { Container } from '@/components/ui/Section'
import { Seo } from '@/components/ui/Seo'
import { ProjectGrid } from '@/components/projects/ProjectGrid'

/** /projects — every project, filterable by category. */
export default function ProjectsPage() {
  return (
    <>
      <Seo {...projectsMeta()} />
      <header className="relative border-b border-line bg-surface pt-28 pb-14 sm:pt-36 sm:pb-16">
        {/* Above the fold: CSS-only entrance so the title paints before JS (fast LCP). */}
        <Container className="animate-nudge-up">
          <Link to="/" className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
            <ArrowLeft aria-hidden="true" className="size-4 transition-transform group-hover:-translate-x-0.5" />
            Back to home
          </Link>
          <p className="mt-10 font-mono text-xs tracking-[0.2em] text-accent uppercase">Portfolio</p>
          <h1 className="mt-4 max-w-4xl text-4xl leading-[1.05] font-semibold sm:text-6xl">All projects</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            Power BI dashboards and Excel reports built on real-world datasets. Filter by tool, or open any project for the
            data, the approach and what it shows.
          </p>
        </Container>
      </header>

      <section aria-label="Projects" className="py-16 sm:py-24">
        <Container>
          <ProjectGrid filterable />
        </Container>
      </section>
    </>
  )
}
