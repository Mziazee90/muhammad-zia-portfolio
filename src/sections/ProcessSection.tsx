import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const steps = [
  {
    number: '01',
    title: 'Start with the idea',
    copy: 'We define what the work needs to say, who it is for and what feeling it should leave behind.',
  },
  {
    number: '02',
    title: 'Find the direction',
    copy: 'References, rhythm and visual language come together in a clear creative direction.',
  },
  {
    number: '03',
    title: 'Make with intention',
    copy: 'Edit, design and detail are refined in focused passes, keeping the original idea in view.',
  },
  {
    number: '04',
    title: 'Ready for its frame',
    copy: 'The finished work is prepared for the formats and channels the project calls for.',
  },
]

export function ProcessSection() {
  return (
    <section className="process section-space page-wrap" id="approach">
      <Reveal>
        <SectionHeading
          number="03"
          eyebrow="The approach"
          title={
            <>
              Clear thinking.
              <br />
              <em>Considered making.</em>
            </>
          }
          description="A simple, collaborative flow that gives the creative work room to become itself."
        />
      </Reveal>

      <div className="process-list">
        {steps.map((step, index) => (
          <Reveal key={step.number} delay={index * 0.06}>
            <article className="process-step">
              <span className="process-step__number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
              <span className="process-step__line" />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
