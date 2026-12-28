import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { portfolio } from '../../data/portfolio'
import { SectionHeading } from '../ui/SectionHeading'

export function Work() {
  return <section className="content-section work-section" aria-labelledby="work">
    <SectionHeading eyebrow="SELECTED PROJECTS / 02" title="Things I’ve built." id="work" note="A few ideas, made real."/>
    <div className="project-grid">{portfolio.projects.map((project, index) => <motion.article key={project.slug} className={`project-card project-card-${index + 1}`} whileHover={{ y: -6 }} transition={{ duration: .25 }}>
      <div className="project-info"><div><span className="eyebrow">PROJECT 0{index + 1}</span><h3>{project.title}</h3><p>{project.description}</p></div><details className="case-study"><summary>Project notes <span>＋</span></summary><p><b>Problem</b>{project.problem}</p><p><b>Built with</b>{project.builtWith}</p><p><b>Next</b>{project.next}</p></details><div className="project-links"><a href={`https://clairebenjamin.github.io/${project.slug}/`} target="_blank" rel="noreferrer">Live demo <ExternalLink size={14}/></a><a href={`https://github.com/ClaireBenjamin/${project.slug}`} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={15}/></a></div></div>
    </motion.article>)}</div>
  </section>
}
