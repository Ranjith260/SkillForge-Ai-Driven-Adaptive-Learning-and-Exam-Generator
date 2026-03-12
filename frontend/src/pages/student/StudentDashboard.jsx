import { StatCard, ProgressBar, SectionHeader } from '../../components/common/UIElements';
import CourseCard from '../../components/common/CourseCard';

const StudentDashboard = ({ user, courses, setPage }) => {
  const enrolled = courses.filter(c => c.enrolled);

  return (
    <div style={{ padding:'28px 28px 48px' }}>
      {/* Welcome banner */}
      <div className="fade-up" style={{
        background:'linear-gradient(135deg,rgba(245,158,11,0.08),rgba(129,140,248,0.06))',
        border:'1px solid rgba(245,158,11,0.12)', borderRadius:16,
        padding:'24px 28px', marginBottom:28,
        display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:16,
      }}>
        <div>
          <p style={{ fontSize:13, color:'var(--amber)', fontWeight:600, marginBottom:4 }}>👋 Good morning</p>
          <h2 style={{ fontSize:26, fontWeight:800, fontFamily:'Syne,sans-serif' }}>
            Welcome back, {user.name.split(' ')[0]}!
          </h2>
          <p style={{ fontSize:14, color:'var(--text1)', marginTop:6 }}>
            You have 2 lessons pending and 1 quiz due today.
          </p>
        </div>
        <button className="btn-primary" style={{ padding:'10px 22px' }} onClick={() => setPage('s-enrolled')}>
          Continue Learning →
        </button>
      </div>

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:14, marginBottom:28 }}>
        <StatCard icon="📚" label="Courses Enrolled" value={enrolled.length} sub="2 in progress"  color="#818cf8" delay="delay-1" />
        <StatCard icon="⏱️" label="Hours Learned"    value="34.5"           sub="+2.3h this week" color="#f59e0b" delay="delay-2" />
        <StatCard icon="📝" label="Quizzes Passed"   value="12"             sub="Avg score: 88%"  color="#34d399" delay="delay-3" />
        <StatCard icon="🏆" label="Certificates"     value="1"              sub="1 pending"       color="#f87171" delay="delay-4" />
      </div>

      {/* Continue learning */}
      <SectionHeader
        title="Continue Learning"
        sub="Pick up where you left off"
        action={<button className="btn-ghost" style={{ padding:'7px 14px', fontSize:13 }} onClick={() => setPage('s-enrolled')}>View all</button>}
      />
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:16, marginBottom:32 }}>
        {enrolled.map((c, i) => (
          <div key={c.id} className={`card fade-up delay-${i+1}`} style={{ padding:18, display:'flex', gap:14, alignItems:'center' }}>
            <div style={{ width:52, height:52, borderRadius:12, background:`${c.thumb}cc`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:24, flexShrink:0 }}>
              {c.emoji}
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <p style={{ fontSize:14, fontWeight:700, marginBottom:4, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', fontFamily:'Syne,sans-serif' }}>
                {c.title}
              </p>
              <ProgressBar value={c.progress} height={5} />
              <p style={{ fontSize:11, color:'var(--amber)', marginTop:4 }}>{c.progress}% complete</p>
            </div>
            <button className="btn-primary" style={{ padding:'7px 14px', fontSize:12, flexShrink:0 }} onClick={() => setPage('s-video')}>
              ▶
            </button>
          </div>
        ))}
      </div>

      {/* Recommended */}
      <SectionHeader
        title="Recommended for You"
        sub="Based on your learning history"
        action={<button className="btn-ghost" style={{ padding:'7px 14px', fontSize:13 }} onClick={() => setPage('s-browse')}>Browse all</button>}
      />
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:16 }}>
        {courses.filter(c => !c.enrolled).slice(0,4).map(c => (
          <CourseCard key={c.id} course={c} onView={() => setPage('s-browse')} onEnroll={() => {}} showProgress={false} />
        ))}
      </div>
    </div>
  );
};

export default StudentDashboard;
