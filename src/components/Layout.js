import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NAV_ITEMS = [
  { to: '/', icon: '🏠', label: 'Home', exact: true },
  { to: '/explore', icon: '🔍', label: 'Explore' },
  { to: '/notifications', icon: '🔔', label: 'Notifications' },
  { to: '/profile', icon: '👤', label: 'Profile' },
  { to: '/settings', icon: '⚙️', label: 'Settings' },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="layout-root">
      {/* Mobile header */}
      <header className="mobile-header">
        <span className="logo-text">Chirp</span>
        <button className="menu-btn" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? '✕' : '☰'}
        </button>
      </header>

      {/* Overlay */}
      {mobileOpen && <div className="overlay" onClick={() => setMobileOpen(false)} />}

      {/* Sidebar */}
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <span className="logo-icon">🐦</span>
          <span className="logo-text">Chirp</span>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-user">
          <div className="user-avatar">{user?.avatar}</div>
          <div className="user-info">
            <span className="user-name">{user?.name}</span>
            <span className="user-handle">@{user?.username}</span>
          </div>
          <button className="logout-btn" onClick={handleLogout} title="Logout">↩</button>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <Outlet />
      </main>

      {/* Right panel */}
      <aside className="right-panel">
        <div className="trending-card">
          <h3 className="panel-title">Trending now</h3>
          {['#ReactJS', '#Nigeria2026', '#WebDev', '#AI', '#OpenSource'].map((tag, i) => (
            <div className="trend-item" key={tag}>
              <span className="trend-rank">{i + 1}</span>
              <div>
                <div className="trend-tag">{tag}</div>
                <div className="trend-count">{Math.floor(Math.random() * 50 + 5)}K posts</div>
              </div>
            </div>
          ))}
        </div>

        <div className="suggestions-card">
          <h3 className="panel-title">Who to follow</h3>
          {[
            { name: 'Tolu Fashola', handle: 'tolu_designer', avatar: '🎨' },
            { name: 'Emeka Nwosu', handle: 'emeka_ai', avatar: '🤖' },
            { name: 'Ngozi Eze', handle: 'ngozi_writes', avatar: '✍🏾' },
          ].map(u => (
            <div className="suggestion-item" key={u.handle}>
              <div className="sug-avatar">{u.avatar}</div>
              <div className="sug-info">
                <div className="sug-name">{u.name}</div>
                <div className="sug-handle">@{u.handle}</div>
              </div>
              <button className="follow-btn">Follow</button>
            </div>
          ))}
        </div>
      </aside>

      <style>{`
        .layout-root {
          display: grid;
          grid-template-columns: 260px 1fr 300px;
          grid-template-rows: auto 1fr;
          min-height: 100vh;
          max-width: 1300px;
          margin: 0 auto;
        }
        .mobile-header {
          display: none;
          grid-column: 1/-1;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.5rem;
          background: var(--surface);
          border-bottom: 1px solid var(--border);
          position: sticky; top: 0; z-index: 100;
        }
        .menu-btn {
          background: none; border: none; color: var(--text);
          font-size: 1.4rem; cursor: pointer;
        }
        .overlay {
          display: none;
          position: fixed; inset: 0;
          background: rgba(0,0,0,0.6); z-index: 98;
        }
        .sidebar {
          grid-row: 1/-1;
          display: flex; flex-direction: column;
          padding: 2rem 1rem;
          border-right: 1px solid var(--border);
          position: sticky; top: 0;
          height: 100vh; overflow-y: auto;
        }
        .sidebar-logo {
          display: flex; align-items: center; gap: 0.75rem;
          margin-bottom: 2.5rem; padding: 0 0.5rem;
        }
        .logo-icon { font-size: 1.8rem; }
        .logo-text {
          font-family: 'Syne', sans-serif;
          font-size: 1.6rem; font-weight: 800;
          background: linear-gradient(135deg, #6c63ff, #ff6584);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }
        .sidebar-nav { display: flex; flex-direction: column; gap: 0.3rem; flex: 1; }
        .nav-item {
          display: flex; align-items: center; gap: 1rem;
          padding: 0.85rem 1rem; border-radius: var(--radius-sm);
          font-size: 1rem; font-weight: 500; color: var(--text2);
          transition: all 0.2s;
        }
        .nav-item:hover { background: var(--surface2); color: var(--text); }
        .nav-item.active { background: var(--surface2); color: var(--accent); }
        .nav-icon { font-size: 1.2rem; }
        .sidebar-user {
          display: flex; align-items: center; gap: 0.75rem;
          padding: 1rem; background: var(--surface2);
          border-radius: var(--radius-sm); margin-top: 1rem;
        }
        .user-avatar { font-size: 1.8rem; }
        .user-info { flex: 1; overflow: hidden; }
        .user-name { display: block; font-weight: 600; font-size: 0.9rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .user-handle { font-size: 0.78rem; color: var(--text2); }
        .logout-btn { color: var(--text2); font-size: 1.1rem; padding: 0.3rem; border-radius: 6px; transition: color 0.2s; }
        .logout-btn:hover { color: var(--accent2); }
        .main-content { padding: 0; border-right: 1px solid var(--border); min-height: 100vh; }
        .right-panel { padding: 1.5rem 1rem; display: flex; flex-direction: column; gap: 1rem; }
        .trending-card, .suggestions-card {
          background: var(--surface2); border-radius: var(--radius);
          padding: 1.25rem; border: 1px solid var(--border);
        }
        .panel-title {
          font-size: 1rem; font-weight: 700; margin-bottom: 1rem;
          font-family: 'Syne', sans-serif;
        }
        .trend-item {
          display: flex; align-items: center; gap: 0.75rem;
          padding: 0.5rem 0; border-bottom: 1px solid var(--border);
        }
        .trend-item:last-child { border-bottom: none; }
        .trend-rank { color: var(--text3); font-size: 0.85rem; min-width: 16px; }
        .trend-tag { font-weight: 600; font-size: 0.9rem; }
        .trend-count { font-size: 0.75rem; color: var(--text2); margin-top: 2px; }
        .suggestion-item { display: flex; align-items: center; gap: 0.75rem; padding: 0.6rem 0; }
        .sug-avatar { font-size: 1.6rem; }
        .sug-info { flex: 1; }
        .sug-name { font-weight: 600; font-size: 0.88rem; }
        .sug-handle { font-size: 0.75rem; color: var(--text2); }
        .follow-btn {
          padding: 0.35rem 1rem; border-radius: 20px;
          border: 1px solid var(--accent); color: var(--accent);
          font-size: 0.8rem; font-weight: 600; transition: all 0.2s;
        }
        .follow-btn:hover { background: var(--accent); color: white; }
        @media (max-width: 1024px) {
          .layout-root { grid-template-columns: 220px 1fr; }
          .right-panel { display: none; }
        }
        @media (max-width: 720px) {
          .layout-root { grid-template-columns: 1fr; grid-template-rows: auto 1fr; }
          .mobile-header { display: flex; }
          .sidebar {
            position: fixed; left: -280px; top: 0; width: 260px;
            height: 100vh; z-index: 99;
            background: var(--surface); transition: left 0.3s ease;
          }
          .sidebar.open { left: 0; }
          .overlay { display: block; }
          .main-content { grid-column: 1; }
        }
      `}</style>
    </div>
  );
}
