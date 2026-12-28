import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Mail, Printer } from 'lucide-react'
import { portfolio } from '../../data/portfolio'

export function Contact() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')
  async function copyEmail() {
    try { await navigator.clipboard.writeText(portfolio.email); setCopyState('copied'); window.setTimeout(() => setCopyState('idle'), 2200) }
    catch { setCopyState('failed'); window.setTimeout(() => setCopyState('idle'), 3500) }
  }
  return <section className="contact-section" id="contact"><div className="contact-grid"><div><span className="eyebrow">LET’S CONNECT / 06</span><h2>Good things<br/>start with a <em>hello.</em></h2><p>Open to student collaborations and learning opportunities.</p></div><div className="contact-actions"><a className="contact-mail" href={`mailto:${portfolio.email}`}><Mail size={18}/><span>{portfolio.email}</span><ArrowUpRight size={17}/></a><div className="contact-buttons"><button className="outline-button" onClick={copyEmail}>{copyState === 'copied' ? <Check size={15}/> : <Copy size={15}/>} {copyState === 'copied' ? 'Email copied' : copyState === 'failed' ? 'Copy failed — select email above' : 'Copy email'}</button><button className="outline-button" onClick={() => window.print()}><Printer size={15}/> Save as PDF resume</button></div><a className="github-profile" href={portfolio.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub profile <ArrowUpRight size={14}/></a></div></div></section>
}
