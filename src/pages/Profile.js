import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePosts } from '../context/PostsContext';
import PostCard from '../components/PostCard';

export default function Profile() {
  const { username } = useParams();
  const { user, updateProfile } = useAuth();
  const { posts } = usePosts();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', bio: user?.bio || '' });

  const isOwnProfile = !username || username === user?.username;
  const profileUser = isOwnProfile ? user : { username, name: username, avatar: '👤', bio: '', followers: 0, following: 0 };

  const userPosts = posts.filter(p =>
    p.username === (profileUser?.username)
  );

  const handleSave = () => {
    updateProfile({ name: form.name, bio: form.bio });
    setEditing(false);
  };

  if (!profileUser) return null;

  return (
    <div className="profile-page">
      <div className="page-header sticky-header">
        <h1>{profileUser.name}</h1>
        <span className="post-count">{userPosts.length} Chirps</span>
      </div>

      <div className="profile-banner">
        <div className="banner-bg" />
        <div className="profile-info">
          <div className="profile-avatar-large">{profileUser.avatar}</div>
          {isOwnProfile && !editing && (
            <button className="edit-profile-btn" onClick={() => setEditing(true)}>Edit Profile</button>
          )}
        </div>

        <div className="profile-details">
          <div className="profile-name-row">
            <h2>{profileUser.name}</h2>
            {profileUser.verified && <span className="verified-badge">✓</span>}
          </div>
          <p className="profile-handle">@{profileUser.username}</p>
          {profileUser.bio && <p className="profile-bio">{profileUser.bio}</p>}
          <div className="profile-stats">
            <div className="stat">
              <span className="stat-num">{profileUser.following || 0}</span>
              <span className="stat-label">Following</span>
            </div>
            <div className="stat">
              <span className="stat-num">{profileUser.followers || 0}</span>
              <span className="stat-label">Followers</span>
            </div>
          </div>
        </div>
      </div>

      {editing && (
        <div className="edit-form">
          <h3>Edit Profile</h3>
          <label className="form-label">Display Name</label>
          <input
            className="form-input"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
          />
          <label className="form-label">Bio</label>
          <textarea
            className="form-input"
            value={form.bio}
            onChange={e => setForm({ ...form, bio: e.target.value })}
            placeholder="Tell people about yourself..."
            rows={3}
          />
          <div className="edit-actions">
            <button className="cancel-btn" onClick={() => setEditing(false)}>Cancel</button>
            <button className="save-btn" onClick={handleSave}>Save</button>
          </div>
        </div>
      )}

      <div className="profile-tabs">
        <span className="tab active">Chirps</span>
      </div>

      {userPosts.length === 0 ? (
        <div className="empty-profile">
          <span>🐦</span>
          <p>{isOwnProfile ? "You haven't chirped yet!" : "No chirps yet."}</p>
        </div>
      ) : (
        userPosts.map(p => <PostCard key={p.id} post={p} />)
      )}

      <style>{`
        .profile-page { display: flex; flex-direction: column; }
        .sticky-header {
          padding: 1rem 1.5rem;
          border-bottom: 1px solid var(--border);
          position: sticky; top: 0; z-index: 10;
          background: rgba(10,10,15,0.85); backdrop-filter: blur(12px);
          display: flex; align-items: center; gap: 0.75rem;
        }
        .sticky-header h1 { font-size: 1.15rem; font-weight: 800; }
        .post-count { font-size: 0.8rem; color: var(--text2); }
        .profile-banner { padding-bottom: 0; }
        .banner-bg {
          height: 120px;
          background: linear-gradient(135deg, #6c63ff22, #ff658422, #43e97b22);
          border-bottom: 1px solid var(--border);
        }
        .profile-info {
          display: flex; justify-content: space-between; align-items: flex-end;
          padding: 0 1.5rem; margin-top: -40px;
        }
        .profile-avatar-large {
          font-size: 4rem; width: 80px; height: 80px;
          background: var(--surface2); border-radius: 50%;
          border: 4px solid var(--bg);
          display: flex; align-items: center; justify-content: center;
        }
        .edit-profile-btn {
          margin-bottom: 0.5rem;
          padding: 0.5rem 1.25rem; border-radius: 20px;
          border: 1px solid var(--border); color: var(--text);
          font-weight: 600; font-size: 0.85rem; transition: all 0.2s;
        }
        .edit-profile-btn:hover { border-color: var(--accent); color: var(--accent); }
        .profile-details { padding: 1rem 1.5rem 0; }
        .profile-name-row { display: flex; align-items: center; gap: 0.5rem; }
        .profile-name-row h2 { font-size: 1.2rem; font-weight: 800; }
        .verified-badge {
          background: var(--accent); color: white;
          border-radius: 50%; width: 18px; height: 18px;
          display: inline-flex; align-items: center; justify-content: center;
          font-size: 0.65rem; font-weight: 700;
        }
        .profile-handle { color: var(--text2); font-size: 0.9rem; margin: 0.2rem 0; }
        .profile-bio { margin: 0.6rem 0; font-size: 0.92rem; line-height: 1.5; }
        .profile-stats { display: flex; gap: 1.5rem; margin-top: 0.75rem; }
        .stat { display: flex; gap: 0.3rem; font-size: 0.88rem; }
        .stat-num { font-weight: 700; }
        .stat-label { color: var(--text2); }
        .edit-form {
          margin: 1rem 1.5rem; background: var(--surface2);
          border: 1px solid var(--border); border-radius: var(--radius);
          padding: 1.5rem; display: flex; flex-direction: column; gap: 0.75rem;
        }
        .edit-form h3 { font-size: 1rem; font-weight: 700; }
        .form-label { font-size: 0.82rem; color: var(--text2); font-weight: 600; }
        .form-input {
          background: var(--surface); border: 1px solid var(--border);
          border-radius: var(--radius-sm); color: var(--text);
          padding: 0.65rem 0.9rem; font-size: 0.9rem;
          width: 100%; resize: none; transition: border-color 0.2s;
        }
        .form-input:focus { border-color: var(--accent); }
        .edit-actions { display: flex; justify-content: flex-end; gap: 0.75rem; }
        .cancel-btn {
          padding: 0.45rem 1.2rem; border-radius: 20px;
          border: 1px solid var(--border); color: var(--text2);
          font-size: 0.85rem; transition: all 0.2s;
        }
        .cancel-btn:hover { border-color: var(--text); color: var(--text); }
        .save-btn {
          padding: 0.45rem 1.2rem; border-radius: 20px;
          background: var(--accent); color: white;
          font-size: 0.85rem; font-weight: 600; transition: opacity 0.2s;
        }
        .save-btn:hover { opacity: 0.85; }
        .profile-tabs {
          display: flex; border-bottom: 1px solid var(--border);
          margin-top: 1rem; padding: 0 1.5rem;
        }
        .tab {
          padding: 0.75rem 0; font-weight: 600; font-size: 0.9rem;
          color: var(--text2); border-bottom: 2px solid transparent;
          margin-bottom: -1px; cursor: pointer;
        }
        .tab.active { color: var(--text); border-bottom-color: var(--accent); }
        .empty-profile {
          display: flex; flex-direction: column; align-items: center;
          padding: 4rem; gap: 1rem; color: var(--text2);
        }
        .empty-profile span { font-size: 3rem; }
      `}</style>
    </div>
  );
}
