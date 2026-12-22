import { useCallback, useMemo, useState } from 'react'
import { ProjectDialog } from './components/ProjectDialog'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import type { Project, ProjectFilter } from './data/projects'
import { projects } from './data/projects'
import { AboutSection } from './sections/AboutSection'
import { ContactSection } from './sections/ContactSection'
import { FaqSection } from './sections/FaqSection'
import { HeroSection } from './sections/HeroSection'
import { ProcessSection } from './sections/ProcessSection'
import { ServicesSection } from './sections/ServicesSection'
import { WorkSection } from './sections/WorkSection'
import './App.css'

function App() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All')
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  const visibleProjects = useMemo(
    () =>
      activeFilter === 'All'
        ? projects
        : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  )

  const closeProject = useCallback(() => {
    setActiveProject(null)
  }, [])

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[0, 1].map((copy) => (
              <span className="ticker__group" key={copy}>
                <span>Video edit</span>
                <i />
                <span>Visual identity</span>
                <i />
                <span>Content</span>
                <i />
                <span>Stories in motion</span>
                <i />
              </span>
            ))}
          </div>
        </div>
        <WorkSection
          projects={visibleProjects}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onProjectOpen={setActiveProject}
        />
        <ServicesSection />
        <ProcessSection />
        <AboutSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <ProjectDialog project={activeProject} onClose={closeProject} />
    </div>
  )
}

export default App
