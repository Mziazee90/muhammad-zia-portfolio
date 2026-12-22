import { motion } from 'motion/react'
import type { Project } from '../data/projects'
import { ArrowIcon } from './ArrowIcon'

interface ProjectCardProps {
  project: Project
  index: number
  onOpen: (project: Project) => void
}

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  return (
    <motion.article
      className={'project-card project-card--' + project.color}
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <button
        className="project-card__button"
        type="button"
        onClick={() => onOpen(project)}
        aria-label={'Open ' + project.title + ' concept study'}
      >
        <span className="project-card__visual">
          <img src={project.image} alt="" loading={index > 1 ? 'lazy' : 'eager'} />
          <span className="project-card__shade" />
          <span className="project-card__index">MZ / 0{index + 1}</span>
          <span className="project-card__open">
            <ArrowIcon />
          </span>
          <span className="project-card__tag">Concept study</span>
        </span>
        <span className="project-card__caption">
          <span>
            <span className="project-card__discipline">{project.discipline}</span>
            <span className="project-card__title">{project.title}</span>
          </span>
          <span className="project-card__category">{project.category}</span>
        </span>
      </button>
    </motion.article>
  )
}
