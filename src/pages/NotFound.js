import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="notfound-page">
      <div className="notfound-content">
        <span className="notfound-emoji">🐦</span>
        <h1>404</h1>
        <h2>Page not found</h2>
        <p>Looks like this chirp flew away. The page you're looking for doesn't exist.</p>
        <Link to="/" className="home-link">← Back to Home</Link>
      </div>
      <style>{`
        .notfound-page {
          min-height:100vh;display:flex;align-items:center;justify-content:center;
          background:var(--bg);
        }
        .notfound-content {
          text-align:center;display:flex;flex-direction:column;align-items:center;gap:1rem;
          padding:2rem;
        }
        .notfound-emoji { font-size:5rem; }
        .notfound-content h1 {
          font-size:5rem;font-weight:800;font-family:'Syne',sans-serif;
          background:linear-gradient(135deg,#6c63ff,#ff6584);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;
          line-height:1;
        }
        .notfound-content h2 { font-size:1.5rem;font-weight:700; }
        .notfound-content p { color:var(--text2);max-width:340px;line-height:1.6; }
        .home-link {
          margin-top:0.5rem;
          color:var(--accent);font-weight:600;font-size:0.95rem;
          border:1px solid var(--accent);padding:0.6rem 1.5rem;border-radius:20px;
          transition:all 0.2s;
        }
        .home-link:hover { background:var(--accent);color:white; }
      `}</style>
    </div>
  );
}
