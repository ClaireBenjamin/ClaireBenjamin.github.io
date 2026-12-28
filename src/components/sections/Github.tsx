import { ArrowUpRight, Github } from 'lucide-react'
import { portfolio } from '../../data/portfolio'
import { useGithubRepos } from '../../hooks/useGithubRepos'
import { SectionHeading } from '../ui/SectionHeading'

export function GithubSection() {
  const { repos, failed } = useGithubRepos()
  return <section className="content-section github-section" aria-labelledby="repos"><SectionHeading eyebrow="OPEN NOTEBOOK / 05" title="Latest from GitHub." id="repos" note="Recent public repositories."/>
    {repos === null && !failed ? <div className="repo-grid"><p className="repo-state">Fetching latest repositories…</p></div> : failed ? <div className="repo-fallback"><p>Could not load right now.</p><a href={portfolio.github} target="_blank" rel="noreferrer">See my GitHub <ArrowUpRight size={15}/></a></div> : <div className="repo-grid">{repos?.map((repo, index) => <a className="repo-card" key={repo.name} href={repo.html_url} target="_blank" rel="noreferrer"><div className="repo-top"><Github size={18}/><span>REPOSITORY / 0{index + 1}</span><ArrowUpRight size={16}/></div><h3>{repo.name}</h3><p>{repo.language || 'Notes'} <span>·</span> Updated {new Date(repo.updated_at).toLocaleDateString()}</p></a>)}</div>}
  </section>
}
