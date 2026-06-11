import React, { useState } from 'react';

const NOTIFS = [
  { id: 1, type: 'like', avatar: '👩🏾‍💻', user: 'ada_codes', text: 'liked your chirp', detail: '"Just deployed my React app 🚀"', time: '2m', read: false },
  { id: 2, type: 'reply', avatar: '🎨', user: 'tolu_designer', text: 'replied to your chirp', detail: '"This is amazing design!"', time: '15m', read: false },
  { id: 3, type: 'repost', avatar: '🤖', user: 'emeka_ai', text: 'reposted your chirp', detail: '"Building AI-powered apps with React"', time: '1h', read: false },
  { id: 4, type: 'follow', avatar: '✍🏾', user: 'ngozi_writes', text: 'started following you', detail: '', time: '3h', read: true },
  { id: 5, type: 'like', avatar: '💎', user: 'chidi_crypto', text: 'liked your chirp', detail: '"Web3 + React is the future"', time: '6h', read: true },
  { id: 6, type: 'reply', avatar: '🦊', user: 'xander_dev', text: 'mentioned you in a chirp', detail: '"Big shoutout to @ada_codes 🔥"', time: '1d', read: true },
];

const TYPE_ICONS = { like: '❤️', reply: '💬', repost: '🔁', follow: '👤' };

export default function Notifications() {
  const [notifs, setNotifs] = useState(NOTIFS);
  const unread = notifs.filter(n => !n.read).length;

  const markAllRead = () => setNotifs(prev => prev.map(n => ({ ...n, read: true })));

  return (
    <div className="notifs-page">
      <div className="page-header sticky-header">
        <div>
          <h1>Notifications</h1>
          {unread > 0 && <span className="unread-badge">{unread} new</span>}
        </div>
        {unread > 0 && <button className="mark-read-btn" onClick={markAllRead}>Mark all read</button>}
      </div>

      <div className="notifs-list">
        {notifs.map(n => (
          <div
            key={n.id}
            className={`notif-item ${!n.read ? 'unread' : ''} fade-in`}
            onClick={() => setNotifs(prev => prev.map(x => x.id === n.id ? { ...x, read: true } : x))}
          >
            <span className="notif-type-icon">{TYPE_ICONS[n.type]}</span>
            <div className="notif-avatar">{n.avatar}</div>
            <div className="notif-content">
              <p className="notif-text">
                <strong>@{n.user}</strong> {n.text}
                {n.detail && <span className="notif-detail"> · {n.detail}</span>}
              </p>
              <span className="notif-time">{n.time} ago</span>
            </div>
            {!n.read && <div className="unread-dot" />}
          </div>
        ))}
      </div>

      <style>{`
        .notifs-page { display:flex;flex-direction:column; }
        .sticky-header {
          padding:1.25rem 1.5rem;border-bottom:1px solid var(--border);
          position:sticky;top:0;z-index:10;
          background:rgba(10,10,15,0.85);backdrop-filter:blur(12px);
          display:flex;align-items:center;justify-content:space-between;
        }
        .sticky-header h1 { font-size:1.25rem;font-weight:800; }
        .unread-badge {
          font-size:0.75rem;color:var(--accent);
          background:rgba(108,99,255,0.15);padding:0.15rem 0.5rem;
          border-radius:10px;margin-left:0.5rem;
        }
        .mark-read-btn { color:var(--accent);font-size:0.85rem;font-weight:600; }
        .mark-read-btn:hover { text-decoration:underline; }
        .notifs-list { display:flex;flex-direction:column; }
        .notif-item {
          display:flex;align-items:center;gap:0.75rem;
          padding:1rem 1.5rem;border-bottom:1px solid var(--border);
          cursor:pointer;transition:background 0.15s;
        }
        .notif-item:hover { background:var(--surface2); }
        .notif-item.unread { background:rgba(108,99,255,0.04); }
        .notif-type-icon { font-size:1rem;flex-shrink:0; }
        .notif-avatar { font-size:1.8rem;flex-shrink:0; }
        .notif-content { flex:1;min-width:0; }
        .notif-text { font-size:0.88rem;line-height:1.4; }
        .notif-detail { color:var(--text2); }
        .notif-time { font-size:0.78rem;color:var(--text3);margin-top:0.2rem;display:block; }
        .unread-dot { width:8px;height:8px;border-radius:50%;background:var(--accent);flex-shrink:0; }
      `}</style>
    </div>
  );
}
