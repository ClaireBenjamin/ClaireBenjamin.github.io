import { ArrowUp } from 'lucide-react'
import { portfolio } from '../../data/portfolio'
export function Footer() { return <footer className="footer"><a className="footer-brand" href="#top"><img src="/images/clairebenjamin-logo.png" alt=""/>ClaireBenjamin<span>.</span></a><span>Computer Science · GIFT University</span><span>© {new Date().getFullYear()} / MADE WHILE LEARNING</span><a className="back-top" href="#top">BACK TO TOP <ArrowUp size={13}/></a><a className="sr-only" href={portfolio.github}>GitHub</a></footer> }
