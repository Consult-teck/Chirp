import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setTimeout(() => {
      const result = register(form.name, form.username, form.email, form.password);
      if (result.success) navigate('/');
      else { setError(result.error); setLoading(false); }
    }, 600);
  };

  return (
    <div className="auth-page">
      <div className="auth-bg" />
      <div className="auth-card">
        <div className="auth-logo">
          <span>🐦</span>
          <h1>Chirp</h1>
        </div>
        <h2 className="auth-title">Create account</h2>
        <p className="auth-sub">Join the conversation today</p>

        <form onSubmit={handleSubmit} className="auth-form">
          {[
            { key: 'name', label: 'Display Name', type: 'text', placeholder: 'Ada Okonkwo' },
            { key: 'username', label: 'Username', type: 'text', placeholder: 'ada_codes' },
            { key: 'email', label: 'Email', type: 'email', placeholder: 'you@chirp.app' },
            { key: 'password', label: 'Password', type: 'password', placeholder: 'Min. 6 characters' },
          ].map(f => (
            <div className="input-group" key={f.key}>
              <label>{f.label}</label>
              <input
                type={f.type} placeholder={f.placeholder}
                value={form[f.key]}
                onChange={e => setForm({...form, [f.key]: e.target.value})}
                required
              />
            </div>
          ))}

          {error && <div className="auth-error">{error}</div>}

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>

      <style>{`
        .auth-page {
          min-height:100vh;display:flex;align-items:center;justify-content:center;
          position:relative;padding:1.5rem;
        }
        .auth-bg {
          position:fixed;inset:0;
          background: radial-gradient(ellipse at 80% 50%, #6c63ff18 0%, transparent 60%),
                      radial-gradient(ellipse at 20% 80%, #ff658418 0%, transparent 50%);
          pointer-events:none;
        }
        .auth-card {
          background:var(--surface);border:1px solid var(--border);
          border-radius:var(--radius);padding:2.5rem;
          width:100%;max-width:420px;position:relative;z-index:1;
        }
        .auth-logo { display:flex;align-items:center;gap:0.5rem;margin-bottom:1.5rem; }
        .auth-logo span { font-size:1.8rem; }
        .auth-logo h1 {
          font-size:1.8rem;font-weight:800;
          background:linear-gradient(135deg,#6c63ff,#ff6584);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;
        }
        .auth-title { font-size:1.4rem;font-weight:800;margin-bottom:0.3rem; }
        .auth-sub { color:var(--text2);font-size:0.9rem;margin-bottom:2rem; }
        .auth-form { display:flex;flex-direction:column;gap:1rem; }
        .input-group { display:flex;flex-direction:column;gap:0.4rem; }
        .input-group label { font-size:0.82rem;font-weight:600;color:var(--text2); }
        .input-group input {
          background:var(--surface2);border:1px solid var(--border);
          border-radius:var(--radius-sm);color:var(--text);
          padding:0.7rem 0.9rem;font-size:0.95rem;transition:border-color 0.2s;
        }
        .input-group input:focus { border-color:var(--accent); }
        .auth-error {
          background:rgba(255,101,132,0.1);border:1px solid rgba(255,101,132,0.3);
          color:var(--accent2);border-radius:var(--radius-sm);
          padding:0.6rem 0.9rem;font-size:0.85rem;
        }
        .auth-btn {
          background:linear-gradient(135deg,#ff6584,#e0527a);
          color:white;padding:0.75rem;border-radius:var(--radius-sm);
          font-size:1rem;font-weight:700;transition:all 0.2s;
          font-family:'Syne',sans-serif;
        }
        .auth-btn:hover:not(:disabled) { transform:translateY(-2px);box-shadow:0 8px 24px rgba(255,101,132,0.35); }
        .auth-btn:disabled { opacity:0.5;cursor:not-allowed; }
        .auth-switch { text-align:center;color:var(--text2);font-size:0.88rem;margin-top:1.5rem; }
        .auth-switch a { color:var(--accent);font-weight:600; }
        .auth-switch a:hover { text-decoration:underline; }
      `}</style>
    </div>
  );
}
