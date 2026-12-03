import { useEffect, useState } from 'react';

/** Fetches public repos only (no auth). Falls back to an error state if unavailable. */
export default function useGithubRepos(username) {
  const [state, setState] = useState({ status: 'loading', repos: [] });

  useEffect(() => {
    const key = `gh-repos:${username}`;
    try {
      const hit = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (hit && Date.now() - hit.t < 10 * 60 * 1000) {
        setState({ status: 'ready', repos: hit.repos });
        return;
      }
    } catch { /* ignore */ }
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6&type=owner`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((r) => {
        if (!r.ok) throw new Error('GitHub API unavailable');
        return r.json();
      })
      .then((data) => {
        const repos = data
          .filter((r) => !r.fork && !r.private)
          .map((r) => ({ id: r.id, name: r.name, description: r.description, language: r.language, url: r.html_url }));
        try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), repos })); } catch { /* ignore */ }
        setState({ status: 'ready', repos });
      })
      .catch((e) => {
        if (e.name !== 'AbortError') setState({ status: 'error', repos: [] });
      });
    return () => controller.abort();
  }, [username]);

  return state;
}
