import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePosts } from '../context/PostsContext';
import PostCard from '../components/PostCard';

export default function PostDetail() {
  const { id } = useParams();
  const { posts } = usePosts();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === Number(id));

  if (!post) return (
    <div className="not-found-post">
      <span>🐦</span>
      <p>Chirp not found</p>
      <button onClick={() => navigate('/')}>← Go Home</button>
      <style>{`.not-found-post { display:flex;flex-direction:column;align-items:center;padding:4rem;gap:1rem;color:var(--text2); } .not-found-post span{font-size:3rem} .not-found-post button{color:var(--accent);font-size:0.9rem}`}</style>
    </div>
  );

  return (
    <div className="post-detail-page">
      <div className="page-header sticky-header">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
        <h1>Chirp</h1>
      </div>
      <PostCard post={post} detailed={true} />
      <style>{`
        .post-detail-page { display:flex;flex-direction:column; }
        .sticky-header {
          padding:1rem 1.5rem; border-bottom:1px solid var(--border);
          position:sticky;top:0;z-index:10;
          background:rgba(10,10,15,0.85);backdrop-filter:blur(12px);
          display:flex;align-items:center;gap:1rem;
        }
        .sticky-header h1 { font-size:1.15rem;font-weight:800; }
        .back-btn { color:var(--text2);font-size:0.9rem;transition:color 0.2s; }
        .back-btn:hover { color:var(--text); }
      `}</style>
    </div>
  );
}
