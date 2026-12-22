import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const questions = [
  {
    question: 'What kind of projects can we explore?',
    answer:
      'Video editing, graphic design and content creation are all part of the mix. Share the idea and we can talk through the right shape for it.',
  },
  {
    question: 'Can we start with an existing brief?',
    answer:
      'Yes. Bring the brief, references and any existing assets you have. If the idea is still taking shape, we can begin by clarifying the direction.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Send a short note about what you are making, the format you need and any useful timing details. We can align on scope before work begins.',
  },
  {
    question: 'Are the projects shown here client projects?',
    answer:
      'No. The gallery currently contains placeholder concept studies with original artwork. Replace them with real project details before publishing.',
  },
]

export function FaqSection() {
  return (
    <section className="faq section-space page-wrap" id="faq">
      <Reveal>
        <SectionHeading
          number="05"
          eyebrow="A few answers"
          title={
            <>
              Before we
              <br />
              <em>make something.</em>
            </>
          }
          description="A few useful details to make the first conversation easier."
        />
      </Reveal>

      <div className="faq-list">
        {questions.map((item, index) => (
          <Reveal key={item.question} delay={index * 0.05}>
            <details className="faq-item">
              <summary>
                <span className="faq-item__number">0{index + 1}</span>
                <span className="faq-item__question">{item.question}</span>
                <span className="faq-item__toggle" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
