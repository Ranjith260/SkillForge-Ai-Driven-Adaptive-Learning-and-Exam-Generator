import { useState, useRef, useEffect } from 'react';
import { Avatar } from '../common/UIElements';

const NOTIFS = [
  { id:1, icon:'🎓', text:'New student enrolled in your course',   time:'2m ago',   unread:true  },
  { id:2, icon:'⭐', text:'You received a 5-star review',          time:'1hr ago',  unread:true  },
  { id:3, icon:'💬', text:'3 new mentor messages waiting',         time:'3hr ago',  unread:true  },
  { id:4, icon:'✅', text:'Your course was approved by admin',     time:'Yesterday',unread:false },
  { id:5, icon:'📢', text:'Platform maintenance this Sunday 2AM',  time:'2d ago',   unread:false },
];

const Topbar = ({ title, onMenuClick, user }) => {
  const [open,   setOpen]   = useState(false);
  const [notifs, setNotifs] = useState(NOTIFS);
  const ref = useRef(null);
  const unread = notifs.filter(n => n.unread).length;

  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const markAll = () => setNotifs(p => p.map(n => ({ ...n, unread:false })));
  const markOne = (id) => setNotifs(p => p.map(n => n.id===id ? { ...n, unread:false } : n));

  return (
    <header style={{
      background:'var(--bg1)', borderBottom:'1px solid var(--border)',
      padding:'0 20px', height:58, display:'flex', alignItems:'center',
      justifyContent:'space-between', position:'sticky', top:0, zIndex:20,
    }}>

      {/* Left */}
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <button onClick={onMenuClick} style={{
          background:'var(--bg2)', border:'1px solid var(--border)', color:'var(--text0)',
          cursor:'pointer', fontSize:16, padding:'7px 11px', borderRadius:8, lineHeight:1,
          transition:'background 0.15s', fontFamily:'monospace',
        }}>☰</button>
        <h1 style={{ fontSize:16, fontWeight:700, color:'var(--text0)', fontFamily:'Syne,sans-serif', margin:0 }}>{title}</h1>
      </div>

      {/* Right */}
      <div style={{ display:'flex', alignItems:'center', gap:10 }}>

        {/* Bell button + dropdown */}
        <div ref={ref} style={{ position:'relative' }}>
          <button onClick={() => setOpen(p => !p)} style={{
            background: open ? 'rgba(245,158,11,0.12)' : 'var(--bg2)',
            border:`1px solid ${open ? 'rgba(245,158,11,0.4)' : 'var(--border)'}`,
            borderRadius:9, padding:'7px 11px', color:'var(--text0)',
            cursor:'pointer', fontSize:16, position:'relative', transition:'all 0.15s',
          }}>
            🔔
            {unread > 0 && (
              <span style={{
                position:'absolute', top:-5, right:-5,
                background:'var(--amber)', color:'#0a0a0a',
                fontSize:10, fontWeight:800, borderRadius:'50%',
                width:18, height:18, display:'flex', alignItems:'center', justifyContent:'center',
                border:'2px solid var(--bg1)', lineHeight:1,
              }}>{unread}</span>
            )}
          </button>

          {open && (
            <div style={{
              position:'absolute', top:'calc(100% + 10px)', right:0, width:340,
              background:'var(--bg2)', border:'1px solid var(--border)',
              borderRadius:14, boxShadow:'0 24px 64px rgba(0,0,0,0.5)', zIndex:200,
              overflow:'hidden',
            }}>
              {/* Header */}
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'14px 16px', borderBottom:'1px solid var(--border)' }}>
                <span style={{ fontSize:14, fontWeight:700, fontFamily:'Syne,sans-serif' }}>
                  Notifications {unread > 0 && <span style={{ color:'var(--amber)' }}>({unread})</span>}
                </span>
                {unread > 0 && (
                  <button onClick={markAll} style={{ background:'none', border:'none', color:'var(--amber)', fontSize:12, cursor:'pointer', fontWeight:600, fontFamily:'Figtree,sans-serif' }}>
                    Mark all read
                  </button>
                )}
              </div>

              {/* List */}
              <div style={{ maxHeight:300, overflowY:'auto' }}>
                {notifs.map(n => (
                  <div key={n.id} onClick={() => markOne(n.id)} style={{
                    display:'flex', gap:12, padding:'12px 16px',
                    borderBottom:'1px solid var(--border)', cursor:'pointer',
                    background: n.unread ? 'rgba(245,158,11,0.05)' : 'transparent',
                    transition:'background 0.15s',
                  }}>
                    <span style={{ fontSize:20, flexShrink:0, marginTop:2 }}>{n.icon}</span>
                    <div style={{ flex:1, minWidth:0 }}>
                      <p style={{ fontSize:13, color: n.unread ? 'var(--text0)' : 'var(--text1)', lineHeight:1.4, margin:0 }}>{n.text}</p>
                      <p style={{ fontSize:11, color:'var(--text2)', marginTop:3 }}>{n.time}</p>
                    </div>
                    {n.unread && <div style={{ width:8, height:8, background:'var(--amber)', borderRadius:'50%', flexShrink:0, marginTop:5 }} />}
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div style={{ padding:'10px 16px', textAlign:'center', borderTop:'1px solid var(--border)' }}>
                <span style={{ fontSize:12, color:'var(--amber)', fontWeight:600, cursor:'pointer' }}>View all notifications →</span>
              </div>
            </div>
          )}
        </div>

        {/* Avatar */}
        <Avatar initials={user?.avatar || '?'} size={32} />
      </div>
    </header>
  );
};

export default Topbar;
