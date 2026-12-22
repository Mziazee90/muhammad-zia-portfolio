import { ArrowIcon } from '../components/ArrowIcon'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const services = [
  {
    number: '01',
    title: 'Video editing',
    description:
      'Thoughtful cuts for films, creator content and social stories — shaped around the message and the moment.',
    list: ['Story & pacing', 'Picture edit', 'Colour and finishing'],
    icon: 'edit',
  },
  {
    number: '02',
    title: 'Graphic design',
    description:
      'Visual systems and campaign pieces that give an idea a distinct, consistent point of view.',
    list: ['Visual identity', 'Thumbnails & covers', 'Campaign graphics'],
    icon: 'design',
  },
  {
    number: '03',
    title: 'Content creation',
    description:
      'Platform-aware content with a clear visual thread, from the first concept through to the final cut.',
    list: ['Creative direction', 'Short-form content', 'Format development'],
    icon: 'content',
  },
]

function ServiceMark({ kind }: { kind: string }) {
  if (kind === 'edit') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M8 12h32M8 24h32M8 36h32" />
        <path d="M16 8v8M32 20v8M22 32v8" />
      </svg>
    )
  }
  if (kind === 'design') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 7 41 24 24 41 7 24 24 7Z" />
        <path d="M24 15v18M15 24h18" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M9 34V14l15 12 15-12v20" />
      <path d="M16 34V23M24 34V19M32 34V23" />
    </svg>
  )
}

export function ServicesSection() {
  return (
    <section className="services section-space page-wrap" id="services">
      <Reveal>
        <SectionHeading
          number="02"
          eyebrow="What I do"
          title={
            <>
              One idea.
              <br />
              <em>More than one medium.</em>
            </>
          }
          description="A flexible creative practice for shaping a story, building its visual language and bringing it into the world."
        />
      </Reveal>

      <div className="services-grid">
        {services.map((service, index) => (
          <Reveal key={service.number} delay={index * 0.08}>
            <article className="service-card">
              <div className="service-card__top">
                <span className="service-card__number">{service.number}</span>
                <span className="service-card__icon">
                  <ServiceMark kind={service.icon} />
                </span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>
                {service.list.map((item) => (
                  <li key={item}>
                    <span className="service-card__bullet" />
                    {item}
                  </li>
                ))}
              </ul>
              <a className="service-card__link" href="#contact">
                Explore the possibilities <ArrowIcon />
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
