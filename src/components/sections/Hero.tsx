import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Code2 } from 'lucide-react'
import { portfolio } from '../../data/portfolio'

export function Hero() {
  const reduceMotion = useReducedMotion()
  return <section className="hero" id="top">
    <div className="hero-noise" aria-hidden="true"/><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
    <div className="hero-content">
      <motion.div className="hero-copy" initial={reduceMotion ? false : 'hidden'} animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: reduceMotion ? 0 : 0.12, delayChildren: reduceMotion ? 0 : 0.25 } } }}>
        <motion.div className="hero-kicker" variants={rise}><span className="live-dot"/> PERSONAL PORTFOLIO <span className="kicker-line"/> 2026</motion.div>
        <motion.h1 variants={rise}>Building with<br/><em>curiosity.</em></motion.h1>
        <motion.p className="hero-intro" variants={rise}>{portfolio.intro}</motion.p>
        <motion.div className="hero-actions" variants={rise}><a className="button button-gold" href="#work">Explore my work <ArrowUpRight size={16}/></a><a className="text-link hero-email" href={`mailto:${portfolio.email}`}>Get in touch <span>↗</span></a></motion.div>
        <motion.div className="hero-footnote" variants={rise}><Code2 size={15}/> Learning by making, one project at a time.</motion.div>
      </motion.div>
      <motion.div className="portrait-wrap" initial={reduceMotion ? false : { opacity: 0, scale: .96, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : .9, delay: reduceMotion ? 0 : .35, ease: [.2, .7, .2, 1] }}>
        <div className="portrait-frame"><img src="/images/claire-portrait.jpg" alt="Portrait of ClaireBenjamin" fetchPriority="high"/><span className="portrait-index">01 / HELLO</span></div>
        <div className="portrait-caption"><span className="caption-rule"/> GIFT UNIVERSITY <span>·</span> COMPUTER SCIENCE</div>
        <div className="portrait-stamp" aria-hidden="true">C<span>.</span></div>
      </motion.div>
    </div>
    <a className="scroll-cue" href="#work"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a><span className="hero-coordinate" aria-hidden="true">31° 49' N &nbsp; / &nbsp; 73° 55' E</span>
  </section>
}
const rise: Variants = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: [.2, .7, .2, 1] } } }
