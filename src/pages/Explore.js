import React, { useState, useEffect } from 'react';
import { usePosts } from '../context/PostsContext';
import PostCard from '../components/PostCard';

const TRENDING_TAGS = ['#ReactJS', '#Nigeria2026', '#WebDev', '#AI', '#OpenSource', '#JavaScript', '#CSS', '#NodeJS', '#Python', '#TechTwitter'];

export default function Explore() {
  const { posts } = usePosts();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (!query.trim()) { setResults([]); setSearched(false); return; }
    setLoading(true);
    setSearched(false);
    const timer = setTimeout(() => {
      const q = query.toLowerCase();
      const filtered = posts.filter(p =>
        p.content.toLowerCase().includes(q) ||
        p.username.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q)
      );
      setResults(filtered);
      setLoading(false);
      setSearched(true);
    }, 500);
    return () => clearTimeout(timer);
  }, [query, posts]);

  const handleTagClick = (tag) => {
    setQuery(tag.replace('#', ''));
  };

  return (
    <div className="explore-page">
      <div className="page-header sticky-header">
        <h1>Explore</h1>
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search Chirp..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="search-input"
            autoFocus
          />
          {query && <button className="clear-btn" onClick={() => setQuery('')}>✕</button>}
        </div>
      </div>

      {!query && (
        <div className="trending-section">
          <h2 className="section-title">Trending Topics</h2>
          <div className="tags-grid">
            {TRENDING_TAGS.map((tag, i) => (
              <button key={tag} className="tag-chip" onClick={() => handleTagClick(tag)}
                style={{ animationDelay: `${i * 0.05}s` }}>
                {tag}
              </button>
            ))}
          </div>

          <h2 className="section-title" style={{ marginTop: '2rem' }}>Latest Chirps</h2>
          {posts.slice(0, 5).map(p => <PostCard key={p.id} post={p} />)}
        </div>
      )}

      {loading && (
        <div className="loading-state">
          <div className="spinner" />
          <p>Searching…</p>
        </div>
      )}

      {searched && !loading && (
        <div className="results">
          <p className="results-meta">
            {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
          </p>
          {results.length === 0 ? (
            <div className="no-results">
              <span>🔍</span>
              <p>No results found. Try a different search.</p>
            </div>
          ) : (
            results.map(p => <PostCard key={p.id} post={p} />)
          )}
        </div>
      )}

      <style>{`
        .explore-page { display: flex; flex-direction: column; }
        .sticky-header {
          padding: 1.25rem 1.5rem;
          border-bottom: 1px solid var(--border);
          position: sticky; top: 0; z-index: 10;
          background: rgba(10,10,15,0.85);
          backdrop-filter: blur(12px);
          display: flex; flex-direction: column; gap: 1rem;
        }
        .sticky-header h1 { font-size: 1.25rem; font-weight: 800; }
        .search-bar {
          display: flex; align-items: center; gap: 0.75rem;
          background: var(--surface2); border: 1px solid var(--border);
          border-radius: 30px; padding: 0.6rem 1rem;
          transition: border-color 0.2s;
        }
        .search-bar:focus-within { border-color: var(--accent); }
        .search-icon { font-size: 1rem; }
        .search-input {
          flex: 1; background: none; border: none;
          color: var(--text); font-size: 0.95rem;
        }
        .search-input::placeholder { color: var(--text3); }
        .clear-btn { color: var(--text2); font-size: 0.9rem; }
        .trending-section { padding: 1.5rem; }
        .section-title { font-size: 1.1rem; font-weight: 700; margin-bottom: 1rem; }
        .tags-grid { display: flex; flex-wrap: wrap; gap: 0.6rem; }
        .tag-chip {
          background: var(--surface2); border: 1px solid var(--border);
          color: var(--accent); padding: 0.4rem 1rem;
          border-radius: 20px; font-size: 0.85rem; font-weight: 600;
          transition: all 0.2s; animation: fadeIn 0.4s both;
        }
        .tag-chip:hover { background: var(--accent); color: white; border-color: var(--accent); }
        .loading-state {
          display: flex; flex-direction: column; align-items: center;
          gap: 1rem; padding: 3rem; color: var(--text2);
        }
        .spinner {
          width: 32px; height: 32px; border-radius: 50%;
          border: 3px solid var(--border);
          border-top-color: var(--accent);
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .results-meta { padding: 1rem 1.5rem; color: var(--text2); font-size: 0.85rem; }
        .no-results {
          display: flex; flex-direction: column; align-items: center;
          padding: 3rem; gap: 1rem; color: var(--text2);
        }
        .no-results span { font-size: 3rem; }
      `}</style>
    </div>
  );
}
