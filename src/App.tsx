import { useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TopBar } from './components/layout/TopBar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { Work } from './components/sections/Work'
import { Skills } from './components/sections/Skills'
import { Journey } from './components/sections/Journey'
import { GithubSection } from './components/sections/Github'
import { Contact } from './components/sections/Contact'
import './styles/global.css'

gsap.registerPlugin(ScrollTrigger)
const sectionIds = ['work', 'skills', 'journey', 'repos', 'contact']

export default function App() {
  const [dark, setDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches)
  const [active, setActive] = useState('')
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const triggers: ScrollTrigger[] = []
    if (!reduce) {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        const tween = gsap.fromTo(element, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 88%', once: true } })
        if (tween.scrollTrigger) triggers.push(tween.scrollTrigger)
      })
    } else document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => { element.style.opacity = '1' })
    const progress = gsap.to('.scroll-progress > span', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: .15 } })
    if (progress.scrollTrigger) triggers.push(progress.scrollTrigger)
    const observers = sectionIds.map((id) => {
      const element = document.getElementById(id)
      if (!element) return undefined
      const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setActive(id) }, { rootMargin: '-25% 0px -65% 0px' })
      observer.observe(element)
      return observer
    }).filter((observer): observer is IntersectionObserver => Boolean(observer))
    const move = (event: MouseEvent) => {
      if (window.matchMedia('(pointer: fine)').matches && !reduce) {
        document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`)
        document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`)
      }
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => { triggers.forEach((trigger) => trigger.kill()); observers.forEach((observer) => observer.disconnect()); window.removeEventListener('pointermove', move); progress.kill() }
  }, [])
  return <><div className="scroll-progress" aria-hidden="true"><span/></div><TopBar dark={dark} onTheme={() => setDark((value) => !value)} active={active}/><main><Hero/><div className="main-shell"><div data-reveal><Work/></div><div data-reveal><Skills/></div><div data-reveal><Journey/></div><div data-reveal><GithubSection/></div></div><Contact/></main><div className="footer-shell"><Footer/></div></>
}
