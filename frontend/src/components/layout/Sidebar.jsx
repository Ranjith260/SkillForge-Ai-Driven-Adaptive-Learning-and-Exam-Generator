import { Avatar, Badge } from '../common/UIElements';
import { SIDEBAR_ITEMS } from '../../data/mockData';

const ROLE_COLOR = { student:'#818cf8', instructor:'#34d399', admin:'#f87171' };
const ROLE_LABEL = { student:'Student',  instructor:'Instructor', admin:'Admin'  };
const ROLE_BADGE = { student:'indigo',   instructor:'green',      admin:'red'    };

const Sidebar = ({ role, currentPage, setPage, user, onLogout, collapsed }) => {
  const items = SIDEBAR_ITEMS[role] || [];
  const W = collapsed ? 64 : 240;

  return (
    <aside style={{
      width: W, minWidth: W,
      background: 'var(--bg1)',
      borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      height: '100vh', position: 'sticky', top: 0,
      overflow: 'hidden',
      transition: 'width 0.22s cubic-bezier(.4,0,.2,1), min-width 0.22s cubic-bezier(.4,0,.2,1)',
      zIndex: 30,
    }}>

      {/* ── Logo + User ── */}
      <div style={{ padding: collapsed ? '16px 0' : '20px 16px 16px', borderBottom:'1px solid var(--border)', display:'flex', flexDirection:'column', alignItems: collapsed ? 'center' : 'flex-start', gap:12 }}>
        {/* Logo */}
        <div style={{ display:'flex', alignItems:'center', gap:10, paddingLeft: collapsed ? 0 : 0, width:'100%', justifyContent: collapsed ? 'center' : 'flex-start' }}>
          <div style={{ width:32, height:32, background:'var(--amber)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
            <span style={{ fontSize:16 }}>⚒️</span>
          </div>
          {!collapsed && (
            <span style={{ fontSize:18, fontWeight:800, color:'var(--amber)', whiteSpace:'nowrap', fontFamily:'Syne,sans-serif' }}>SkillForge</span>
          )}
        </div>

        {/* User chip */}
        {!collapsed ? (
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <Avatar initials={user.avatar} size={36} color={ROLE_COLOR[role]} />
            <div style={{ overflow:'hidden' }}>
              <p style={{ fontSize:13, fontWeight:600, color:'var(--text0)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis', maxWidth:150 }}>{user.name}</p>
              <Badge variant={ROLE_BADGE[role]}>{ROLE_LABEL[role]}</Badge>
            </div>
          </div>
        ) : (
          <Avatar initials={user.avatar} size={32} color={ROLE_COLOR[role]} />
        )}
      </div>

      {/* ── Nav items ── */}
      <nav style={{ flex:1, padding: collapsed ? '10px 8px' : '12px 10px', overflowY:'auto' }}>
        {items.map(item => (
          <div
            key={item.page}
            title={item.label}
            className={`nav-item ${currentPage === item.page ? 'active' : ''}`}
            onClick={() => setPage(item.page)}
            style={{
              justifyContent: collapsed ? 'center' : 'flex-start',
              padding: collapsed ? '11px 0' : undefined,
            }}
          >
            <span style={{ fontSize:18, flexShrink:0 }}>{item.icon}</span>
            {!collapsed && <span style={{ whiteSpace:'nowrap', fontSize:14 }}>{item.label}</span>}
          </div>
        ))}
      </nav>

      {/* ── Logout ── */}
      <div style={{ padding: collapsed ? '10px 8px' : '12px 10px', borderTop:'1px solid var(--border)' }}>
        <div
          className="nav-item"
          title="Logout"
          onClick={onLogout}
          style={{ justifyContent: collapsed ? 'center' : 'flex-start', padding: collapsed ? '11px 0' : undefined }}
        >
          <span style={{ fontSize:18 }}>🚪</span>
          {!collapsed && <span style={{ whiteSpace:'nowrap', fontSize:14 }}>Logout</span>}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
