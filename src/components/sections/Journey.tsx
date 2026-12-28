import { ArrowUpRight } from 'lucide-react'
import { portfolio } from '../../data/portfolio'
import { SectionHeading } from '../ui/SectionHeading'

export function Journey() {
  return <section className="content-section journey-section" aria-labelledby="journey"><div className="journey-layout"><div><SectionHeading eyebrow="THE JOURNEY / 04" title="A work in progress." id="journey" note="Learning, semester by semester."/><p className="journey-intro">My path so far, from starting a degree to putting classroom learning into practice.</p></div><ol className="timeline">{portfolio.journey.map((item, index) => <li key={item.date}><span className="timeline-marker">0{index + 1}</span><div><span className="timeline-date">{item.date}</span><p>{item.detail}</p></div></li>)}</ol></div>
    <div className="approach"><span className="eyebrow">HOW I WORK</span><div className="approach-grid">{portfolio.approach.map((item, index) => <div className="approach-item" key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.detail}</p>{index < 2 && <ArrowUpRight className="approach-arrow" size={17}/>}</div>)}</div></div>
  </section>
}
