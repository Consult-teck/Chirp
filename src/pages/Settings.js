import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Settings() {
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    email: user?.email || '',
  });
  const [notifSettings, setNotifSettings] = useState({
    likes: true, replies: true, reposts: true, follows: true,
  });

  const handleSave = () => {
    updateProfile({ name: form.name, bio: form.bio });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="settings-page">
      <div className="page-header sticky-header">
        <h1>Settings</h1>
      </div>

      <div className="settings-body">
        {/* Account */}
        <section className="settings-section">
          <h2 className="section-heading">Account</h2>
          <div className="field-group">
            <label className="field-label">Display Name</label>
            <input className="field-input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          </div>
          <div className="field-group">
            <label className="field-label">Bio</label>
            <textarea className="field-input" rows={3} value={form.bio} onChange={e => setForm({...form, bio: e.target.value})} style={{resize:'none'}} />
          </div>
          <div className="field-group">
            <label className="field-label">Email</label>
            <input className="field-input" value={form.email} disabled style={{opacity:0.5}} />
            <span className="field-hint">Email cannot be changed</span>
          </div>
          <div className="field-group">
            <label className="field-label">Username</label>
            <input className="field-input" value={`@${user?.username}`} disabled style={{opacity:0.5}} />
          </div>
          <button className="save-btn" onClick={handleSave}>
            {saved ? '✅ Saved!' : 'Save Changes'}
          </button>
        </section>

        {/* Notifications */}
        <section className="settings-section">
          <h2 className="section-heading">Notifications</h2>
          {Object.entries(notifSettings).map(([key, val]) => (
            <div className="toggle-row" key={key}>
              <div>
                <div className="toggle-label">
                  {key === 'likes' ? '❤️ Likes' : key === 'replies' ? '💬 Replies' : key === 'reposts' ? '🔁 Reposts' : '👤 New followers'}
                </div>
                <div className="toggle-desc">Get notified when someone {key.slice(0,-1)}s your content</div>
              </div>
              <button
                className={`toggle-btn ${val ? 'on' : 'off'}`}
                onClick={() => setNotifSettings(p => ({...p, [key]: !p[key]}))}
              >
                <span className="toggle-thumb" />
              </button>
            </div>
          ))}
        </section>

        {/* Danger Zone */}
        <section className="settings-section danger-section">
          <h2 className="section-heading" style={{color: 'var(--accent2)'}}>Danger Zone</h2>
          <button className="logout-danger-btn" onClick={handleLogout}>
            Sign out of Chirp
          </button>
        </section>
      </div>

      <style>{`
        .settings-page { display:flex;flex-direction:column; }
        .sticky-header {
          padding:1.25rem 1.5rem;border-bottom:1px solid var(--border);
          position:sticky;top:0;z-index:10;
          background:rgba(10,10,15,0.85);backdrop-filter:blur(12px);
        }
        .sticky-header h1 { font-size:1.25rem;font-weight:800; }
        .settings-body { padding:1.5rem;display:flex;flex-direction:column;gap:2rem;max-width:560px; }
        .settings-section { display:flex;flex-direction:column;gap:1rem; }
        .section-heading { font-size:1rem;font-weight:700;padding-bottom:0.5rem;border-bottom:1px solid var(--border); }
        .field-group { display:flex;flex-direction:column;gap:0.3rem; }
        .field-label { font-size:0.82rem;color:var(--text2);font-weight:600; }
        .field-hint { font-size:0.75rem;color:var(--text3); }
        .field-input {
          background:var(--surface2);border:1px solid var(--border);
          border-radius:var(--radius-sm);color:var(--text);
          padding:0.65rem 0.9rem;font-size:0.9rem;
          transition:border-color 0.2s;
        }
        .field-input:focus { border-color:var(--accent); }
        .save-btn {
          align-self:flex-start;
          background:var(--accent);color:white;
          padding:0.55rem 1.5rem;border-radius:20px;
          font-weight:700;font-size:0.88rem;transition:all 0.2s;
        }
        .save-btn:hover { opacity:0.85; }
        .toggle-row {
          display:flex;align-items:center;justify-content:space-between;
          padding:0.75rem 0;border-bottom:1px solid var(--border);
        }
        .toggle-row:last-child { border-bottom:none; }
        .toggle-label { font-weight:600;font-size:0.9rem; }
        .toggle-desc { font-size:0.78rem;color:var(--text2);margin-top:0.2rem; }
        .toggle-btn {
          width:44px;height:24px;border-radius:12px;
          position:relative;transition:background 0.2s;flex-shrink:0;
        }
        .toggle-btn.on { background:var(--accent); }
        .toggle-btn.off { background:var(--border); }
        .toggle-thumb {
          position:absolute;top:3px;
          width:18px;height:18px;border-radius:50%;background:white;
          transition:left 0.2s;
        }
        .toggle-btn.on .toggle-thumb { left:23px; }
        .toggle-btn.off .toggle-thumb { left:3px; }
        .logout-danger-btn {
          padding:0.6rem 1.5rem;border-radius:20px;
          border:1px solid var(--accent2);color:var(--accent2);
          font-weight:600;font-size:0.88rem;transition:all 0.2s;align-self:flex-start;
        }
        .logout-danger-btn:hover { background:var(--accent2);color:white; }
      `}</style>
    </div>
  );
}
