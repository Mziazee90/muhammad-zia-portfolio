import { AnimatePresence, motion } from 'motion/react'
import type { Project, ProjectFilter } from '../data/projects'
import { projectFilters } from '../data/projects'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

interface WorkSectionProps {
  projects: Project[]
  activeFilter: ProjectFilter
  onFilterChange: (filter: ProjectFilter) => void
  onProjectOpen: (project: Project) => void
}

export function WorkSection({
  projects,
  activeFilter,
  onFilterChange,
  onProjectOpen,
}: WorkSectionProps) {
  return (
    <section className="work section-space page-wrap" id="work">
      <Reveal>
        <SectionHeading
          number="01"
          eyebrow="Selected work"
          title={
            <>
              A few frames
              <br />
              <em>from the process.</em>
            </>
          }
          description="A set of visual studies across editing, design and content. These original placeholder concepts are ready to be replaced with your work."
        />
      </Reveal>

      <Reveal className="work__toolbar" delay={0.06}>
        <div className="filter-list" role="group" aria-label="Filter projects">
          {projectFilters.map((filter) => (
            <button
              className={
                activeFilter === filter
                  ? 'filter-chip filter-chip--active'
                  : 'filter-chip'
              }
              type="button"
              key={filter}
              aria-pressed={activeFilter === filter}
              onClick={() => onFilterChange(filter)}
            >
              {filter}
              {filter === 'All' ? (
                <span className="filter-chip__count">06</span>
              ) : null}
            </button>
          ))}
        </div>
        <span className="work__note">Concepts / Placeholder gallery</span>
      </Reveal>

      <motion.div className="work-grid" layout>
        <AnimatePresence mode="popLayout">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpen={onProjectOpen}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
