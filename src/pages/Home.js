import React, { useState } from 'react';
import { usePosts } from '../context/PostsContext';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';

export default function Home() {
  const { posts, addPost } = usePosts();
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [posting, setPosting] = useState(false);

  const MAX_CHARS = 280;

  const handlePost = () => {
    if (!content.trim() || content.length > MAX_CHARS) return;
    setPosting(true);
    setTimeout(() => {
      addPost(content, user);
      setContent('');
      setPosting(false);
    }, 400);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) handlePost();
  };

  const remaining = MAX_CHARS - content.length;

  return (
    <div className="home-page">
      <div className="page-header">
        <h1>Home</h1>
      </div>

      {/* Composer */}
      <div className="composer">
        <div className="composer-avatar">{user?.avatar}</div>
        <div className="composer-right">
          <textarea
            className="composer-input"
            placeholder="What's happening?"
            value={content}
            onChange={e => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={3}
          />
          <div className="composer-footer">
            <span className={`char-count ${remaining < 20 ? 'warn' : ''} ${remaining < 0 ? 'error' : ''}`}>
              {remaining}
            </span>
            <button
              className="chirp-btn"
              onClick={handlePost}
              disabled={!content.trim() || remaining < 0 || posting}
            >
              {posting ? 'Posting…' : 'Chirp'}
            </button>
          </div>
        </div>
      </div>

      {/* Feed */}
      <div className="feed">
        {posts.length === 0 ? (
          <div className="empty-feed">
            <span>🐦</span>
            <p>No chirps yet. Be the first!</p>
          </div>
        ) : (
          posts.map(post => <PostCard key={post.id} post={post} />)
        )}
      </div>

      <style>{`
        .home-page { display: flex; flex-direction: column; }
        .page-header {
          padding: 1.25rem 1.5rem;
          border-bottom: 1px solid var(--border);
          position: sticky; top: 0; z-index: 10;
          background: rgba(10,10,15,0.85);
          backdrop-filter: blur(12px);
        }
        .page-header h1 { font-size: 1.25rem; font-weight: 800; }
        .composer {
          display: flex; gap: 1rem;
          padding: 1.25rem 1.5rem;
          border-bottom: 1px solid var(--border);
        }
        .composer-avatar { font-size: 2.2rem; flex-shrink: 0; }
        .composer-right { flex: 1; display: flex; flex-direction: column; gap: 0.75rem; }
        .composer-input {
          background: transparent;
          border: none; border-bottom: 1px solid var(--border);
          color: var(--text); font-size: 1.05rem;
          resize: none; width: 100%; padding-bottom: 0.5rem;
          transition: border-color 0.2s;
        }
        .composer-input:focus { border-bottom-color: var(--accent); }
        .composer-input::placeholder { color: var(--text3); }
        .composer-footer { display: flex; align-items: center; justify-content: flex-end; gap: 1rem; }
        .char-count { font-size: 0.85rem; color: var(--text2); }
        .char-count.warn { color: #f0a500; }
        .char-count.error { color: var(--accent2); }
        .chirp-btn {
          background: var(--accent); color: white;
          padding: 0.55rem 1.5rem; border-radius: 24px;
          font-weight: 700; font-size: 0.9rem;
          transition: all 0.2s; font-family: 'Syne', sans-serif;
        }
        .chirp-btn:hover:not(:disabled) { background: #5a52e0; transform: translateY(-1px); }
        .chirp-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .empty-feed {
          display: flex; flex-direction: column; align-items: center;
          padding: 4rem; gap: 1rem; color: var(--text2);
        }
        .empty-feed span { font-size: 3rem; }
      `}</style>
    </div>
  );
}
