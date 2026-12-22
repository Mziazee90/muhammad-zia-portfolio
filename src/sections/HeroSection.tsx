import { motion, useReducedMotion } from 'motion/react'
import { ArrowIcon } from '../components/ArrowIcon'

export function HeroSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="hero page-wrap" id="top" aria-labelledby="hero-title">
      <div className="hero__copy">
        <motion.div
          className="hero__eyebrow"
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="status-dot" />
          Independent creative practice
        </motion.div>

        <motion.h1
          id="hero-title"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: 'easeOut' }}
        >
          Make every
          <br />
          frame <em>matter.</em>
        </motion.h1>

        <motion.p
          className="hero__description"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18, ease: 'easeOut' }}
        >
          I’m Muhammad Zia — a video editor, graphic designer and content
          creator. I shape ideas into visuals with rhythm, clarity and feeling.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease: 'easeOut' }}
        >
          <a className="button button--primary" href="#work">
            Explore the work <ArrowIcon />
          </a>
          <a className="text-link" href="#contact">
            Start a conversation <ArrowIcon />
          </a>
        </motion.div>

        <motion.div
          className="hero__roles"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <span>Video editor</span>
          <span>Graphic designer</span>
          <span>Content creator</span>
        </motion.div>
      </div>

      <motion.div
        className="hero__visual"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.12, ease: 'easeOut' }}
      >
        <div className="hero-reel">
          <img
            className="hero-reel__image"
            src="/projects/still-moving.png"
            alt="Rain-dark street in a cinematic concept image"
          />
          <div className="hero-reel__grain" />
          <div className="hero-reel__topline">
            <span>Visual journal</span>
            <span>01 — 06</span>
          </div>
          <div className="hero-reel__caption">
            <span className="hero-reel__caption-mark">MZ /</span>
            <span>Stories, in motion.</span>
          </div>
          <div className="hero-reel__timeline" aria-hidden="true">
            <span className="hero-reel__timeline-track">
              <span className="hero-reel__timeline-progress" />
            </span>
            <span>00:08</span>
            <span>00:24</span>
          </div>
          <span className="hero-reel__corner hero-reel__corner--one" />
          <span className="hero-reel__corner hero-reel__corner--two" />
        </div>
        <div className="hero__visual-note">
          <span>EDIT / DESIGN / CONTENT</span>
          <span>Scroll to explore <ArrowIcon direction="down" /></span>
        </div>
      </motion.div>
    </section>
  )
}
