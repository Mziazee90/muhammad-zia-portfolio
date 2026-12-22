import { ArrowIcon } from '../components/ArrowIcon'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function AboutSection() {
  return (
    <section className="about section-space page-wrap" id="about">
      <Reveal>
        <SectionHeading
          number="04"
          eyebrow="A little about me"
          title={
            <>
              The details are
              <br />
              <em>where it comes alive.</em>
            </>
          }
          description="I’m Muhammad Zia, a video editor, graphic designer and content creator. I like work that feels clear in its idea, confident in its craft and human in its details."
        />
      </Reveal>

      <Reveal className="about-card" delay={0.08}>
        <div className="about-card__visual">
          <div className="about-card__monogram">
            <span>M</span>
            <span>Z</span>
          </div>
          <span className="about-card__orbit about-card__orbit--one" />
          <span className="about-card__orbit about-card__orbit--two" />
          <span className="about-card__visual-note">A practice in progress</span>
        </div>
        <div className="about-card__copy">
          <span className="eyebrow">How I like to work</span>
          <h3>Start with the feeling. Finish with the detail.</h3>
          <p>
            Whether the canvas is a timeline, a layout or a content format, I’m
            drawn to the choices that make the whole thing feel intentional.
            The goal is always simple: help the idea land, and make the
            experience memorable.
          </p>
          <a href="#contact" className="text-link">
            Have a project in mind? <ArrowIcon />
          </a>
        </div>
      </Reveal>
    </section>
  )
}
