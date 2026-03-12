// ── Avatar ──────────────────────────────────────────────────────────────────
export const Avatar = ({ initials, size = 36, color = '#f59e0b' }) => (
  <div style={{
    width: size, height: size, borderRadius: '50%',
    background: `${color}18`, border: `1.5px solid ${color}40`,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: size / 3, fontWeight: 700, color,
    fontFamily: 'Syne, sans-serif', flexShrink: 0,
  }}>
    {initials}
  </div>
);

// ── Badge ───────────────────────────────────────────────────────────────────
const BADGE_STYLES = {
  default: { background: 'rgba(255,255,255,0.06)',    color: '#94a3b8' },
  amber:   { background: 'rgba(245,158,11,0.12)',     color: '#f59e0b' },
  green:   { background: 'rgba(52,211,153,0.12)',     color: '#34d399' },
  red:     { background: 'rgba(248,113,113,0.12)',    color: '#f87171' },
  indigo:  { background: 'rgba(129,140,248,0.12)',    color: '#818cf8' },
  blue:    { background: 'rgba(96,165,250,0.12)',     color: '#60a5fa' },
};

export const Badge = ({ children, variant = 'default' }) => (
  <span className="badge" style={BADGE_STYLES[variant] || BADGE_STYLES.default}>
    {children}
  </span>
);

// ── ProgressBar ─────────────────────────────────────────────────────────────
export const ProgressBar = ({ value, height = 6, color = 'var(--amber)' }) => (
  <div className="progress-track" style={{ height }}>
    <div
      className="progress-fill"
      style={{ width: `${value}%`, background: `linear-gradient(90deg,${color},${color}cc)` }}
    />
  </div>
);

// ── StatCard ─────────────────────────────────────────────────────────────────
export const StatCard = ({ icon, label, value, sub, color = '#f59e0b', delay = '' }) => (
  <div className={`stat-card fade-up ${delay}`} style={{ borderLeft: `3px solid ${color}` }}>
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
      <div>
        <p style={{ fontSize:12, color:'var(--text2)', fontWeight:600, letterSpacing:'0.05em', textTransform:'uppercase', marginBottom:8 }}>
          {label}
        </p>
        <p style={{ fontSize:28, fontWeight:800, color:'var(--text0)', lineHeight:1, fontFamily:'Syne,sans-serif' }}>
          {value}
        </p>
        {sub && <p style={{ fontSize:12, color:'var(--text1)', marginTop:6 }}>{sub}</p>}
      </div>
      <div style={{ width:42, height:42, borderRadius:10, background:`${color}14`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20 }}>
        {icon}
      </div>
    </div>
  </div>
);

// ── SectionHeader ────────────────────────────────────────────────────────────
export const SectionHeader = ({ title, sub, action }) => (
  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:20 }}>
    <div>
      <h2 style={{ fontSize:20, fontWeight:700, color:'var(--text0)', fontFamily:'Syne,sans-serif' }}>{title}</h2>
      {sub && <p style={{ fontSize:13, color:'var(--text1)', marginTop:3 }}>{sub}</p>}
    </div>
    {action}
  </div>
);

// ── EmptyState ───────────────────────────────────────────────────────────────
export const EmptyState = ({ icon, title, sub }) => (
  <div style={{ textAlign:'center', padding:'60px 20px' }}>
    <div style={{ fontSize:48, marginBottom:16 }}>{icon}</div>
    <h3 style={{ color:'var(--text0)', marginBottom:8, fontFamily:'Syne,sans-serif' }}>{title}</h3>
    <p style={{ color:'var(--text1)', fontSize:14 }}>{sub}</p>
  </div>
);
