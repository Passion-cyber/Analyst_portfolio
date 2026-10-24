import { Section, SectionHeading } from '@/components/ui/Section'
import { ProjectGrid } from '@/components/projects/ProjectGrid'

/** Home page preview: the first six projects, with a link to the full /projects page. */
export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        id="projects-title"
        index="03"
        eyebrow="Featured Projects"
        title={
          <>
            Real problems. Measurable <span className="text-accent">results</span>.
          </>
        }
        description="Power BI dashboards and Excel reports built on real-world datasets, from retail sales and supply chains to air traffic and public health. Open any project for the data, the approach and what it shows."
      />
      <ProjectGrid limit={6} />
    </Section>
  )
}
