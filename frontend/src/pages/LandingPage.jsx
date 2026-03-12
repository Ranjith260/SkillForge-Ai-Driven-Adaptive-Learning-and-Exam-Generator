import { MOCK_COURSES } from '../data/mockData';
import { Badge } from '../components/common/UIElements';

const LandingPage = ({ onNavigate }) => (
  <div style={{ minHeight:'100vh', background:'var(--bg0)' }}>
    {/* ── Navbar ── */}
    <nav style={{
      padding:'0 32px', height:66, display:'flex', alignItems:'center', justifyContent:'space-between',
      borderBottom:'1px solid var(--border)', position:'sticky', top:0,
      background:'rgba(8,10,15,0.92)', backdropFilter:'blur(12px)', zIndex:50,
    }}>
      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
        <div style={{ width:34, height:34, background:'var(--amber)', borderRadius:9, display:'flex', alignItems:'center', justifyContent:'center' }}>⚒️</div>
        <span style={{ fontSize:20, fontWeight:800, color:'var(--amber)', fontFamily:'Syne,sans-serif' }}>SkillForge</span>
      </div>
      <div style={{ display:'flex', gap:12 }}>
        <button className="btn-ghost" style={{ padding:'8px 18px', fontSize:14 }} onClick={() => onNavigate('login')}>Sign In</button>
        <button className="btn-primary" style={{ padding:'8px 20px', fontSize:14 }} onClick={() => onNavigate('register')}>Get Started</button>
      </div>
    </nav>

    {/* ── Hero ── */}
    <section style={{ padding:'90px 32px 80px', maxWidth:1100, margin:'0 auto', textAlign:'center' }}>
      <div className="fade-up" style={{ display:'inline-flex', alignItems:'center', gap:8, background:'var(--amber-dim)', border:'1px solid rgba(245,158,11,0.25)', borderRadius:20, padding:'5px 14px', fontSize:12, fontWeight:600, color:'var(--amber)', marginBottom:28, letterSpacing:'0.05em' }}>
        ⚡ NEXT-GEN E-LEARNING PLATFORM
      </div>
      <h1 className="fade-up delay-1" style={{ fontSize:'clamp(36px,6vw,72px)', fontWeight:800, lineHeight:1.08, marginBottom:24, letterSpacing:'-0.02em', fontFamily:'Syne,sans-serif' }}>
        Forge Your Skills,<br /><span className="text-gradient">Shape Your Future</span>
      </h1>
      <p className="fade-up delay-2" style={{ fontSize:18, color:'var(--text1)', maxWidth:540, margin:'0 auto 40px', lineHeight:1.65 }}>
        Join 50,000+ learners mastering real-world skills through expert-led courses, interactive quizzes, and live mentor support.
      </p>
      <div className="fade-up delay-3" style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
        <button className="btn-primary" style={{ padding:'14px 32px', fontSize:16 }} onClick={() => onNavigate('register')}>Start Learning Free</button>
        <button className="btn-ghost"   style={{ padding:'14px 28px', fontSize:16 }} onClick={() => onNavigate('login')}>Explore Courses →</button>
      </div>

      {/* Stats row */}
      <div className="fade-up delay-4" style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:1, maxWidth:700, margin:'60px auto 0', background:'var(--border)', borderRadius:14, overflow:'hidden' }}>
        {[['50K+','Active Learners'],['200+','Expert Courses'],['98%','Completion Rate'],['4.9★','Avg Rating']].map(([v,l]) => (
          <div key={l} style={{ background:'var(--bg1)', padding:'20px 16px', textAlign:'center' }}>
            <p style={{ fontSize:24, fontWeight:800, color:'var(--amber)', fontFamily:'Syne,sans-serif' }}>{v}</p>
            <p style={{ fontSize:12, color:'var(--text1)', marginTop:4 }}>{l}</p>
          </div>
        ))}
      </div>
    </section>

    {/* ── Featured Courses ── */}
    <section style={{ padding:'0 32px 80px', maxWidth:1100, margin:'0 auto' }}>
      <h2 className="fade-up" style={{ fontSize:28, fontWeight:700, marginBottom:28, textAlign:'center', fontFamily:'Syne,sans-serif' }}>
        Featured <span className="text-gradient">Courses</span>
      </h2>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:18 }}>
        {MOCK_COURSES.slice(0,4).map((c, i) => (
          <div key={c.id} className={`card card-lift fade-up delay-${i+1}`} style={{ overflow:'hidden' }}>
            <div style={{ background:`linear-gradient(135deg,${c.thumb}cc,${c.thumb})`, height:150, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <span style={{ fontSize:40 }}>{c.emoji}</span>
            </div>
            <div style={{ padding:'14px' }}>
              <Badge variant="indigo">{c.category}</Badge>
              <h3 style={{ fontSize:14, fontWeight:700, margin:'8px 0 4px', lineHeight:1.3, fontFamily:'Syne,sans-serif' }}>{c.title}</h3>
              <p style={{ fontSize:12, color:'var(--text1)', marginBottom:8 }}>by {c.instructor}</p>
              <div style={{ display:'flex', justifyContent:'space-between' }}>
                <span style={{ fontSize:12, color:'var(--amber)' }}>⭐ {c.rating}</span>
                <span style={{ fontSize:14, fontWeight:700, fontFamily:'Syne,sans-serif' }}>${c.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* ── CTA ── */}
    <section style={{ padding:'0 32px 80px', maxWidth:800, margin:'0 auto', textAlign:'center' }}>
      <div style={{ background:'linear-gradient(135deg,var(--bg2),var(--bg3))', border:'1px solid var(--border)', borderRadius:20, padding:'48px 32px' }}>
        <h2 style={{ fontSize:32, fontWeight:800, marginBottom:12, fontFamily:'Syne,sans-serif' }}>
          Ready to <span className="text-gradient">forge your path?</span>
        </h2>
        <p style={{ color:'var(--text1)', marginBottom:28 }}>Join thousands of professionals upgrading their skills today.</p>
        <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
          <button className="btn-primary" style={{ padding:'12px 28px' }} onClick={() => onNavigate('register')}>Register as Student</button>
          <button className="btn-ghost"   style={{ padding:'12px 28px' }} onClick={() => onNavigate('register')}>Become an Instructor</button>
        </div>
      </div>
    </section>

    <footer style={{ borderTop:'1px solid var(--border)', padding:'24px 32px', textAlign:'center', color:'var(--text2)', fontSize:13 }}>
      © 2025 SkillForge. Built for learners, by learners. 🔥
    </footer>
  </div>
);

export default LandingPage;
