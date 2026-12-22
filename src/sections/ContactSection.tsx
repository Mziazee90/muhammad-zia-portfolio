import { ArrowIcon } from '../components/ArrowIcon'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function ContactSection() {
  return (
    <section className="contact section-space page-wrap" id="contact">
      <Reveal>
        <SectionHeading
          number="06"
          eyebrow="Your next frame"
          title={
            <>
              Have an idea
              <br />
              <em>taking shape?</em>
            </>
          }
          description="Tell me what you’re making and what you want it to feel like. We can start there."
        />
      </Reveal>

      <Reveal className="contact-card" delay={0.08}>
        <div>
          <span className="contact-card__kicker">MAKE SOMETHING MEANINGFUL</span>
          <p>
            A good project starts with a good conversation. Share a little about
            yours and I’ll take it from there.
          </p>
        </div>
        <a
          className="button button--light"
          href="mailto:Creativeszee96@gmail.com?subject=Project%20enquiry%20for%20Muhammad%20Zia"
        >
          Email your brief <ArrowIcon />
        </a>
      </Reveal>
    </section>
  )
}
