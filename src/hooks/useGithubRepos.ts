import { useEffect, useState } from 'react'
import type { GithubRepo } from '../data/portfolio'

export function useGithubRepos() {
  const [repos, setRepos] = useState<GithubRepo[] | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    fetch('https://api.github.com/users/ClaireBenjamin/repos?sort=updated&per_page=6', { signal: controller.signal })
      .then((response) => { if (!response.ok) throw new Error('GitHub API unavailable'); return response.json() as Promise<GithubRepo[]> })
      .then((items) => setRepos(items.filter((repo) => !repo.name.startsWith('ClaireBenjamin'))))
      .catch((error: unknown) => { if (!(error instanceof DOMException && error.name === 'AbortError')) setFailed(true) })
    return () => controller.abort()
  }, [])
  return { repos, failed }
}
