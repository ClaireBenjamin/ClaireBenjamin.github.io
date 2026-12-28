import { motion } from 'framer-motion'
import { Braces, BookOpen, GitBranch, Layers3 } from 'lucide-react'
import { portfolio } from '../../data/portfolio'
import { SectionHeading } from '../ui/SectionHeading'

const icons = [Braces, Layers3, BookOpen, GitBranch]
export function Skills() {
  return <section className="content-section skills-section" aria-labelledby="skills"><SectionHeading eyebrow="TOOLKIT / 03" title="What I’m learning." id="skills" note="Growing through practice."/>
    <div className="skill-grid">{portfolio.skills.map((skill, index) => { const Icon = icons[index]; return <motion.article className="skill-card" key={skill.title} whileHover={{ y: -4 }} transition={{ duration: .2 }}><div className="skill-top"><span className="skill-icon"><Icon size={19}/></span><span className="skill-count">0{index + 1} / 04</span></div><h3>{skill.title}</h3><p>{skill.items}</p><div className="skill-line"><span style={{ width: `${[62, 74, 58, 66][index]}%` }}/></div></motion.article> })}</div>
  </section>
}
