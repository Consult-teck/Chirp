import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePosts } from '../context/PostsContext';
import { useAuth } from '../context/AuthContext';

function timeAgo(iso) {
  const diff = (Date.now() - new Date(iso)) / 1000;
  if (diff < 60) return `${Math.floor(diff)}s`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  return `${Math.floor(diff / 86400)}d`;
}

export default function PostCard({ post, detailed = false }) {
  const { toggleLike, toggleRepost, addComment, deletePost } = usePosts();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [animateLike, setAnimateLike] = useState(false);

  const handleLike = (e) => {
    e.stopPropagation();
    toggleLike(post.id);
    if (!post.liked) {
      setAnimateLike(true);
      setTimeout(() => setAnimateLike(false), 300);
    }
  };

  const handleRepost = (e) => {
    e.stopPropagation();
    toggleRepost(post.id);
  };

  const handleComment = (e) => {
    e.stopPropagation();
    setShowCommentBox(!showCommentBox);
  };

  const submitComment = (e) => {
    e.stopPropagation();
    if (!commentText.trim()) return;
    addComment(post.id, commentText, user);
    setCommentText('');
    setShowCommentBox(false);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Delete this chirp?')) deletePost(post.id);
  };

  const isOwner = user?.id === post.userId || user?.username === post.username;

  return (
    <div className="post-card fade-in" onClick={() => !detailed && navigate(`/post/${post.id}`)}>
      <div className="post-avatar">{post.avatar}</div>
      <div className="post-body">
        <div className="post-header">
          <div className="post-meta">
            <span className="post-name">{post.name}</span>
            {post.verified && <span className="verified-badge">✓</span>}
            <span className="post-handle">@{post.username}</span>
            <span className="post-dot">·</span>
            <span className="post-time">{timeAgo(post.timestamp)}</span>
          </div>
          {isOwner && (
            <button className="delete-btn" onClick={handleDelete} title="Delete">✕</button>
          )}
        </div>

        <p className="post-content">{post.content}</p>

        <div className="post-actions">
          <button className={`action-btn reply-btn ${showCommentBox ? 'active' : ''}`} onClick={handleComment}>
            <span>💬</span> <span>{post.replies}</span>
          </button>
          <button className={`action-btn repost-btn ${post.reposted ? 'active' : ''}`} onClick={handleRepost}>
            <span>🔁</span> <span>{post.reposts}</span>
          </button>
          <button
            className={`action-btn like-btn ${post.liked ? 'liked' : ''} ${animateLike ? 'pulse' : ''}`}
            onClick={handleLike}
          >
            <span>{post.liked ? '❤️' : '🤍'}</span> <span>{post.likes}</span>
          </button>
        </div>

        {showCommentBox && (
          <div className="comment-box" onClick={e => e.stopPropagation()}>
            <textarea
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              placeholder={`Reply to @${post.username}...`}
              className="comment-input"
              rows={2}
            />
            <button className="submit-comment-btn" onClick={submitComment}>Reply</button>
          </div>
        )}

        {detailed && post.comments.length > 0 && (
          <div className="comments-list">
            {post.comments.map(c => (
              <div className="comment-item" key={c.id}>
                <span className="comment-avatar">{c.avatar}</span>
                <div className="comment-body">
                  <span className="comment-name">{c.name}</span>
                  <span className="comment-handle">@{c.username}</span>
                  <p className="comment-text">{c.content}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .post-card {
          display: flex; gap: 1rem;
          padding: 1.25rem 1.5rem;
          border-bottom: 1px solid var(--border);
          cursor: pointer; transition: background 0.15s;
        }
        .post-card:hover { background: var(--surface2); }
        .post-avatar { font-size: 2.2rem; flex-shrink: 0; }
        .post-body { flex: 1; min-width: 0; }
        .post-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 0.5rem; }
        .post-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 0.3rem; font-size: 0.88rem; }
        .post-name { font-weight: 700; }
        .verified-badge {
          background: var(--accent); color: white;
          border-radius: 50%; width: 16px; height: 16px;
          display: inline-flex; align-items: center; justify-content: center;
          font-size: 0.6rem; font-weight: 700;
        }
        .post-handle, .post-dot, .post-time { color: var(--text2); }
        .delete-btn { color: var(--text3); font-size: 0.8rem; padding: 0.2rem 0.4rem; border-radius: 4px; }
        .delete-btn:hover { color: var(--accent2); background: rgba(255,101,132,0.1); }
        .post-content { margin: 0.6rem 0 0.8rem; font-size: 0.96rem; line-height: 1.6; white-space: pre-wrap; }
        .post-actions { display: flex; gap: 1.5rem; }
        .action-btn {
          display: flex; align-items: center; gap: 0.35rem;
          color: var(--text2); font-size: 0.85rem;
          padding: 0.3rem 0.5rem; border-radius: 6px;
          transition: all 0.2s;
        }
        .action-btn:hover { background: var(--surface2); }
        .reply-btn.active, .reply-btn:hover { color: var(--reply); }
        .repost-btn.active, .repost-btn:hover { color: var(--repost); }
        .like-btn.liked { color: var(--like); }
        .like-btn:hover { color: var(--like); }
        .like-btn.pulse span:first-child { animation: pulse 0.3s ease; }
        .comment-box { margin-top: 0.75rem; display: flex; flex-direction: column; gap: 0.5rem; }
        .comment-input {
          background: var(--surface); border: 1px solid var(--border);
          border-radius: var(--radius-sm); color: var(--text);
          padding: 0.6rem 0.75rem; font-size: 0.88rem;
          resize: none; width: 100%; transition: border-color 0.2s;
        }
        .comment-input:focus { border-color: var(--accent); }
        .submit-comment-btn {
          align-self: flex-end;
          background: var(--accent); color: white;
          padding: 0.4rem 1.2rem; border-radius: 20px;
          font-size: 0.85rem; font-weight: 600; transition: opacity 0.2s;
        }
        .submit-comment-btn:hover { opacity: 0.85; }
        .comments-list { margin-top: 1rem; display: flex; flex-direction: column; gap: 0.75rem; }
        .comment-item { display: flex; gap: 0.6rem; }
        .comment-avatar { font-size: 1.4rem; }
        .comment-body { background: var(--surface2); border-radius: var(--radius-sm); padding: 0.6rem 0.8rem; flex: 1; }
        .comment-name { font-weight: 700; font-size: 0.85rem; margin-right: 0.3rem; }
        .comment-handle { color: var(--text2); font-size: 0.8rem; }
        .comment-text { margin-top: 0.3rem; font-size: 0.88rem; color: var(--text2); }
      `}</style>
    </div>
  );
}
