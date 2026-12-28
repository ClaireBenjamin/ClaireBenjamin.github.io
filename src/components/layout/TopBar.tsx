import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'

const links = [{ id: 'work', label: 'Work' }, { id: 'skills', label: 'Skills' }, { id: 'journey', label: 'Journey' }, { id: 'repos', label: 'GitHub' }, { id: 'contact', label: 'Contact' }]
type Props = { dark: boolean; onTheme: () => void; active: string }
export function TopBar({ dark, onTheme, active }: Props) {
  const [open, setOpen] = useState(false)
  return <header className="topbar"><div className="nav-inner">
    <a className="brand" href="#top" aria-label="ClaireBenjamin home"><img className="brand-mark" src="/images/clairebenjamin-logo.png" alt=""/><span className="brand-name">ClaireBenjamin<small>CS STUDENT / BUILDER</small></span></a>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map((link) => <a key={link.id} href={`#${link.id}`} aria-current={active === link.id ? 'location' : undefined}>{link.label}</a>)}</nav>
    <div className="nav-actions"><button className="icon-button theme-button" onClick={onTheme} aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}>{dark ? <Sun size={17}/> : <Moon size={17}/>}</button><button className="icon-button mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((value) => !value)}>{open ? <X size={19}/> : <Menu size={19}/>}</button></div>
  </div><AnimatePresence>{open && <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>{links.map((link, index) => <motion.a key={link.id} href={`#${link.id}`} onClick={() => setOpen(false)} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.04 }}>{link.label}<span>0{index + 1}</span></motion.a>)}</motion.nav>}</AnimatePresence></header>
}
