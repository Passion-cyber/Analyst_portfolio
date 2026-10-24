import type { KeyMetric, Project } from '@/types/content'

/**
 * Number shown on a project's card and thumbnail: its key metric, or — when no
 * verified figure exists yet — how many visuals its dashboard has.
 */
export function cardHeadline(project: Project): KeyMetric | null {
  if (project.keyMetric) return project.keyMetric
  const visuals = project.caseStudy.visuals?.length ?? 0
  return visuals > 0 ? { value: String(visuals), label: 'dashboard visuals' } : null
}
