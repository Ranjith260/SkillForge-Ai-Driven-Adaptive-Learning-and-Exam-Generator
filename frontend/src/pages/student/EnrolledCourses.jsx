import { Badge, ProgressBar, SectionHeader, EmptyState } from '../../components/common/UIElements';

const EnrolledCourses = ({ courses, setPage }) => {
  const enrolled = courses.filter(c => c.enrolled);

  return (
    <div style={{ padding:'28px 28px 48px' }}>
      <SectionHeader title="My Courses" sub={`${enrolled.length} courses enrolled`} />

      {enrolled.length === 0
        ? <EmptyState icon="📚" title="No enrolled courses yet" sub="Browse and enroll in courses to see them here." />
        : (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:16 }}>
            {enrolled.map((c, i) => (
              <div key={c.id} className={`card card-lift fade-up delay-${i % 4 + 1}`} style={{ overflow:'hidden' }}>
                <div style={{ background:`linear-gradient(135deg,${c.thumb}cc,${c.thumb})`, height:130, display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <span style={{ fontSize:40 }}>{c.emoji}</span>
                </div>
                <div style={{ padding:18 }}>
                  <Badge variant="indigo">{c.category}</Badge>
                  <h3 style={{ fontSize:15, fontWeight:700, margin:'10px 0 4px', fontFamily:'Syne,sans-serif' }}>{c.title}</h3>
                  <p style={{ fontSize:12, color:'var(--text1)', marginBottom:12 }}>by {c.instructor}</p>

                  <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, color:'var(--text1)', marginBottom:6 }}>
                    <span>{c.modules} modules · {c.duration}</span>
                    <span style={{ color:'var(--amber)' }}>{c.progress}%</span>
                  </div>
                  <ProgressBar value={c.progress} />

                  <div style={{ display:'flex', gap:8, marginTop:14 }}>
                    <button className="btn-primary" style={{ flex:1, padding:'9px', fontSize:13 }} onClick={() => setPage('s-video')}>
                      ▶ Continue
                    </button>
                    <button className="btn-ghost" style={{ padding:'9px 14px', fontSize:13 }} onClick={() => setPage('s-quiz')}>
                      📝 Quiz
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      }
    </div>
  );
};

export default EnrolledCourses;
