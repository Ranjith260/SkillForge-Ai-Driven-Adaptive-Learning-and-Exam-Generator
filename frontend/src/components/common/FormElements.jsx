// ── Input ────────────────────────────────────────────────────────────────────
export const Input = ({ label, type = 'text', placeholder, value, onChange, icon }) => (
  <div style={{ marginBottom: 16 }}>
    {label && (
      <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text1)', marginBottom:6 }}>
        {label}
      </label>
    )}
    <div style={{ position: 'relative' }}>
      {icon && (
        <span style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', fontSize:16 }}>
          {icon}
        </span>
      )}
      <input
        className="input-field"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{ padding: icon ? '11px 12px 11px 38px' : '11px 14px' }}
      />
    </div>
  </div>
);

// ── Textarea ─────────────────────────────────────────────────────────────────
export const Textarea = ({ label, placeholder, value, onChange, rows = 4 }) => (
  <div style={{ marginBottom: 16 }}>
    {label && (
      <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text1)', marginBottom:6 }}>
        {label}
      </label>
    )}
    <textarea
      className="input-field"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      rows={rows}
      style={{ padding:'11px 14px', resize:'vertical' }}
    />
  </div>
);

// ── Select ───────────────────────────────────────────────────────────────────
export const Select = ({ label, value, onChange, options }) => (
  <div style={{ marginBottom: 16 }}>
    {label && (
      <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text1)', marginBottom:6 }}>
        {label}
      </label>
    )}
    <select
      className="input-field"
      value={value}
      onChange={onChange}
      style={{ padding:'11px 14px', appearance:'none', cursor:'pointer' }}
    >
      {options.map(o => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  </div>
);
