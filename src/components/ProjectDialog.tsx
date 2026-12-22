import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { Project } from '../data/projects'
import { ArrowIcon } from './ArrowIcon'

interface ProjectDialogProps {
  project: Project | null
  onClose: () => void
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  useEffect(() => {
    if (!project) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="project-modal__backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.section
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <button
              className="project-modal__close"
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              autoFocus
            >
              <span />
              <span />
            </button>
            <div className="project-modal__image">
              <img src={project.image} alt="" />
              <span className="project-card__tag">Concept study</span>
            </div>
            <div className="project-modal__content">
              <span className="eyebrow">{project.discipline}</span>
              <h2 id="project-modal-title">{project.title}</h2>
              <p>{project.detail}</p>
              <div className="project-modal__footer">
                <span>{project.category} / Placeholder project</span>
                <a href="#contact" onClick={onClose}>
                  Start a conversation <ArrowIcon />
                </a>
              </div>
            </div>
          </motion.section>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
