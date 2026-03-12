import { useState } from 'react';
import { Input } from '../../components/common/FormElements';
import { useAuth } from '../../context/AuthContext';

const AuthLayout = ({ children, title, sub }) => (
  <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:24, background:'var(--bg0)', position:'relative', overflow:'hidden' }}>
    <div style={{ position:'absolute', top:'-20%', right:'-10%', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle,rgba(245,158,11,0.04) 0%,transparent 70%)', pointerEvents:'none' }} />
    <div style={{ position:'absolute', bottom:'-20%', left:'-10%', width:400, height:400, borderRadius:'50%', background:'radial-gradient(circle,rgba(129,140,248,0.04) 0%,transparent 70%)', pointerEvents:'none' }} />
    <div className="card fade-up" style={{ width:'100%', maxWidth:440, padding:'36px 32px' }}>
      <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:28, justifyContent:'center' }}>
        <div style={{ width:38, height:38, background:'var(--amber)', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20 }}>⚒️</div>
        <span style={{ fontSize:22, fontWeight:800, color:'var(--amber)', fontFamily:'Syne,sans-serif' }}>SkillForge</span>
      </div>
      <h2 style={{ fontSize:24, fontWeight:700, marginBottom:6, textAlign:'center', fontFamily:'Syne,sans-serif' }}>{title}</h2>
      <p style={{ fontSize:14, color:'var(--text1)', textAlign:'center', marginBottom:28 }}>{sub}</p>
      {children}
    </div>
  </div>
);

// ── Demo credentials shown in hint ───────────────────────────────────────────
const DEMO = {
  student:    { email:'alice@example.com',   password:'Demo@1234' },
  instructor: { email:'sarah@example.com',   password:'Demo@1234' },
  admin:      { email:'admin@skillforge.io', password:'Admin@123' },
};

// ── Forgot Password screen ────────────────────────────────────────────────────
const ForgotPassword = ({ onBack }) => {
  const [email,   setEmail]   = useState('');
  const [sent,    setSent]    = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!email) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setSent(true);
    setLoading(false);
  };

  if (sent) return (
    <div style={{ textAlign:'center' }}>
      <div style={{ fontSize:52, marginBottom:14 }}>📧</div>
      <h3 style={{ fontSize:18, fontWeight:700, marginBottom:8, fontFamily:'Syne,sans-serif' }}>Check your inbox</h3>
      <p style={{ fontSize:14, color:'var(--text1)', marginBottom:20, lineHeight:1.6 }}>
        We sent a reset link to <strong style={{ color:'var(--amber)' }}>{email}</strong>
      </p>
      <div style={{ background:'rgba(245,158,11,0.07)', border:'1px solid var(--border)', borderRadius:10, padding:'12px 16px', marginBottom:20, fontSize:13, color:'var(--text1)', textAlign:'left' }}>
        💡 Didn't get it? Check spam, or{' '}
        <span style={{ color:'var(--amber)', cursor:'pointer', fontWeight:600 }} onClick={() => setSent(false)}>send again</span>
      </div>
      <button className="btn-ghost" style={{ width:'100%', padding:'11px' }} onClick={onBack}>← Back to Sign In</button>
    </div>
  );

  return (
    <div>
      <div style={{ textAlign:'center', marginBottom:24 }}>
        <div style={{ fontSize:44, marginBottom:10 }}>🔑</div>
        <p style={{ fontSize:14, color:'var(--text1)', lineHeight:1.5 }}>Enter your account email and we'll send you a password reset link.</p>
      </div>
      <Input label="Email Address" type="email" placeholder="you@example.com" value={email}
        onChange={e => setEmail(e.target.value)} icon="✉️"
        onKeyDown={e => e.key === 'Enter' && handleSend()} />
      <button className="btn-primary" style={{ width:'100%', padding:'13px', fontSize:15, marginTop:8 }}
        onClick={handleSend} disabled={loading || !email}>
        {loading ? 'Sending…' : 'Send Reset Link 📩'}
      </button>
      <button className="btn-ghost" style={{ width:'100%', padding:'11px', marginTop:10 }} onClick={onBack}>← Back</button>
    </div>
  );
};

// ── Main Login Page ───────────────────────────────────────────────────────────
const LoginPage = ({ onLogin, onNavigate }) => {
  const { login } = useAuth();
  const [view,     setView]     = useState('login');
  const [role,     setRole]     = useState('student');
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');

  const selectRole = (r) => { setRole(r); setEmail(DEMO[r].email); setPassword(''); setError(''); };

  const handleLogin = async () => {
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    setError('');
    setLoading(true);
    try {
      const userData = await login(email, password);
      onLogin(userData);
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  if (view === 'forgot') return (
    <AuthLayout title="Reset Password" sub="We'll get you back in">
      <ForgotPassword onBack={() => setView('login')} />
    </AuthLayout>
  );

  return (
    <AuthLayout title="Welcome Back" sub="Sign in to continue your learning journey">
      {/* Role tabs */}
      <div style={{ display:'flex', gap:6, marginBottom:22, background:'var(--bg0)', borderRadius:10, padding:4 }}>
        {['student','instructor','admin'].map(r => (
          <button key={r} onClick={() => selectRole(r)} style={{
            flex:1, padding:'8px 4px', borderRadius:7, border:'none', cursor:'pointer',
            fontSize:12, fontWeight:600, textTransform:'capitalize', fontFamily:'Figtree,sans-serif',
            background: role===r ? 'var(--amber)' : 'transparent',
            color:      role===r ? '#0a0a0a'      : 'var(--text1)',
            transition:'all 0.15s',
          }}>{r}</button>
        ))}
      </div>

      <Input label="Email Address" type="email" placeholder={DEMO[role].email}
        value={email} onChange={e => setEmail(e.target.value)} icon="✉️"
        onKeyDown={e => e.key==='Enter' && handleLogin()} />
      <Input label="Password" type="password" placeholder="••••••••"
        value={password} onChange={e => setPassword(e.target.value)} icon="🔒"
        onKeyDown={e => e.key==='Enter' && handleLogin()} />

      <div style={{ textAlign:'right', marginBottom:20, marginTop:-8 }}>
        <span style={{ fontSize:13, color:'var(--amber)', cursor:'pointer', fontWeight:500 }}
          onClick={() => setView('forgot')}>Forgot password?</span>
      </div>

      {error && (
        <div style={{ background:'rgba(248,113,113,0.1)', border:'1px solid rgba(248,113,113,0.25)', borderRadius:9, padding:'10px 14px', marginBottom:14 }}>
          <p style={{ color:'var(--rose)', fontSize:13 }}>⚠️ {error}</p>
        </div>
      )}

      <button className="btn-primary" style={{ width:'100%', padding:'13px', fontSize:15 }}
        onClick={handleLogin} disabled={loading}>
        {loading ? 'Signing in…' : 'Sign In →'}
      </button>

      {/* Demo hint box */}
      <div style={{ marginTop:14, background:'var(--bg0)', borderRadius:10, padding:'12px 16px', border:'1px solid var(--border)' }}>
        <p style={{ fontSize:11, color:'var(--text2)', marginBottom:6, fontWeight:600 }}>🎯 DEMO CREDENTIALS</p>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div>
            <p style={{ fontSize:12, color:'var(--text1)' }}>{DEMO[role].email}</p>
            <p style={{ fontSize:12, color:'var(--amber)', fontWeight:700 }}>{DEMO[role].password}</p>
          </div>
          <button onClick={() => { setEmail(DEMO[role].email); setPassword(DEMO[role].password); }}
            style={{ background:'var(--amber)', border:'none', borderRadius:7, padding:'6px 12px', fontSize:11, fontWeight:700, cursor:'pointer', color:'#0a0a0a' }}>
            Auto-fill
          </button>
        </div>
      </div>

      <p style={{ textAlign:'center', fontSize:13, color:'var(--text1)', marginTop:18 }}>
        No account?{' '}
        <span style={{ color:'var(--amber)', cursor:'pointer', fontWeight:600 }} onClick={() => onNavigate('register')}>Create one →</span>
      </p>
    </AuthLayout>
  );
};

export default LoginPage;
