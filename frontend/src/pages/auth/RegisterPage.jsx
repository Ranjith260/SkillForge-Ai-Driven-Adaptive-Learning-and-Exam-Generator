import { useState } from 'react';
import { Input } from '../../components/common/FormElements';
import { useAuth } from '../../context/AuthContext';

const AuthLayout = ({ children, title, sub }) => (
  <div style={{
    minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center',
    padding:24, background:'var(--bg0)', position:'relative', overflow:'hidden',
  }}>
    <div style={{ position:'absolute', top:'-20%', right:'-10%', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle,rgba(245,158,11,0.04) 0%,transparent 70%)', pointerEvents:'none' }} />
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

const RegisterPage = ({ onRegister, onNavigate }) => {
  const { register } = useAuth();
  const [role,    setRole]    = useState('student');
  const [form,    setForm]    = useState({ name:'', email:'', password:'', confirm:'' });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const [success, setSuccess] = useState('');

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleRegister = async () => {
    if (!form.name || !form.email || !form.password) { setError('All fields are required.'); return; }
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
    if (form.password.length < 8) { setError('Password must be at least 8 characters.'); return; }
    setError('');
    setLoading(true);
    try {
      const result = await register(form.name, form.email, form.password, role);
      if (result?.pending) {
        setSuccess('Account created! Your instructor account is pending admin approval. You will be notified once approved.');
        return;
      }
      onRegister(result);
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  if (success) return (
    <AuthLayout title="Account Created!" sub="">
      <div style={{ background:'rgba(52,211,153,0.1)', border:'1px solid var(--emerald)', borderRadius:10, padding:20, textAlign:'center', marginBottom:20 }}>
        <div style={{ fontSize:32, marginBottom:10 }}>✅</div>
        <p style={{ color:'var(--emerald)', fontSize:14, lineHeight:1.6 }}>{success}</p>
      </div>
      <button className="btn-ghost" style={{ width:'100%', padding:'13px' }} onClick={() => onNavigate('login')}>
        Back to Sign In
      </button>
    </AuthLayout>
  );

  return (
    <AuthLayout title="Create Account" sub="Start your learning journey today">
      <div style={{ display:'flex', gap:6, marginBottom:22, background:'var(--bg0)', borderRadius:10, padding:4 }}>
        {['student','instructor'].map(r => (
          <button key={r} onClick={() => setRole(r)}
            style={{ flex:1, padding:'8px', borderRadius:7, border:'none', cursor:'pointer', fontSize:12, fontWeight:600, textTransform:'capitalize', background: role===r ? 'var(--amber)' : 'transparent', color: role===r ? '#0a0a0a' : 'var(--text1)', transition:'all 0.15s', fontFamily:'Figtree,sans-serif' }}>
            {r}
          </button>
        ))}
      </div>

      <Input label="Full Name"     placeholder="John Doe"           value={form.name}     onChange={set('name')}     icon="👤" />
      <Input label="Email Address" type="email" placeholder="john@example.com"  value={form.email}    onChange={set('email')}    icon="✉️" />
      <Input label="Password"      type="password" placeholder="Min. 8 characters" value={form.password} onChange={set('password')} icon="🔒" />
      <Input label="Confirm Password" type="password" placeholder="Repeat password"  value={form.confirm}  onChange={set('confirm')}  icon="🔒" />

      {role === 'instructor' && (
        <div style={{ background:'var(--indigo-dim)', border:'1px solid rgba(129,140,248,0.2)', borderRadius:9, padding:'10px 14px', marginBottom:16 }}>
          <p style={{ fontSize:12, color:'var(--indigo)' }}>ℹ️ Instructor accounts require admin approval before you can sign in.</p>
        </div>
      )}

      {error   && <p style={{ color:'var(--rose)',    fontSize:13, marginBottom:12 }}>{error}</p>}

      <button className="btn-primary" style={{ width:'100%', padding:'13px', fontSize:15 }} onClick={handleRegister} disabled={loading}>
        {loading ? 'Creating account…' : 'Create Account'}
      </button>

      <p style={{ textAlign:'center', fontSize:13, color:'var(--text1)', marginTop:20 }}>
        Already have an account?{' '}
        <span style={{ color:'var(--amber)', cursor:'pointer', fontWeight:600 }} onClick={() => onNavigate('login')}>
          Sign in →
        </span>
      </p>
    </AuthLayout>
  );
};

export default RegisterPage;
