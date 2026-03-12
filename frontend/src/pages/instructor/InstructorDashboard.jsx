import { useState } from 'react';
import { StatCard, SectionHeader, Badge } from '../../components/common/UIElements';
import { Input, Textarea, Select } from '../../components/common/FormElements';
import { MOCK_COURSES } from '../../data/mockData';

// ── InstructorDashboard ──────────────────────────────────────────────────────
export const InstructorDashboard = ({ user, setPage }) => (
  <div style={{ padding:'28px 28px 48px' }}>
    <div className="fade-up" style={{ background:'linear-gradient(135deg,rgba(52,211,153,0.08),rgba(129,140,248,0.06))', border:'1px solid rgba(52,211,153,0.12)', borderRadius:16, padding:'24px 28px', marginBottom:28 }}>
      <p style={{ fontSize:13, color:'var(--emerald)', fontWeight:600, marginBottom:4 }}>👋 Instructor Portal</p>
      <h2 style={{ fontSize:26, fontWeight:800, fontFamily:'Syne,sans-serif' }}>Welcome, {user.name}!</h2>
      <p style={{ fontSize:14, color:'var(--text1)', marginTop:6 }}>3 students are waiting for mentor responses. You have 2 pending quiz submissions to review.</p>
    </div>

    <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:14, marginBottom:28 }}>
      <StatCard icon="📚" label="Total Courses" value="3"       sub="1 draft"            color="#34d399" delay="delay-1" />
      <StatCard icon="👥" label="Total Students" value="8,021"  sub="+234 this month"    color="#f59e0b" delay="delay-2" />
      <StatCard icon="⭐" label="Avg Rating"     value="4.9"    sub="From 1.2k reviews"  color="#818cf8" delay="delay-3" />
      <StatCard icon="💰" label="Revenue"        value="$12,400" sub="+18% this month"   color="#f87171" delay="delay-4" />
    </div>

    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
      <div className="card fade-up" style={{ padding:20 }}>
        <h3 style={{ fontSize:16, fontWeight:700, marginBottom:14, fontFamily:'Syne,sans-serif' }}>Quick Actions</h3>
        {[['➕','Create New Course','i-create'],['📁','Upload Materials','i-upload'],['❓','Create Quiz','i-quiz'],['📝','Create Exam','i-exam']].map(([icon,label,p]) => (
          <button key={p} className="btn-ghost" style={{ width:'100%', padding:'10px 14px', textAlign:'left', display:'flex', gap:10, alignItems:'center', marginBottom:8 }} onClick={() => setPage(p)}>
            <span>{icon}</span><span style={{ fontSize:14 }}>{label}</span>
          </button>
        ))}
      </div>
      <div className="card fade-up delay-1" style={{ padding:20 }}>
        <h3 style={{ fontSize:16, fontWeight:700, marginBottom:14, fontFamily:'Syne,sans-serif' }}>Recent Activity</h3>
        {[['🎓','New student enrolled in Full-Stack course','2m ago'],['⭐','Received 5-star review from Alice J.','1hr ago'],['💬','3 new mentor questions pending','3hr ago'],['📈','Full-Stack course reached 5K students','Yesterday']].map(([icon,text,time]) => (
          <div key={text} style={{ display:'flex', gap:10, marginBottom:14, alignItems:'flex-start' }}>
            <span style={{ fontSize:18 }}>{icon}</span>
            <div><p style={{ fontSize:13, color:'var(--text0)' }}>{text}</p><p style={{ fontSize:11, color:'var(--text2)' }}>{time}</p></div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ── CreateCourse ─────────────────────────────────────────────────────────────
export const CreateCourse = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ title:'', category:'Development', level:'Beginner', price:'', description:'', outcomes:'', requirements:'' });
  const [saved, setSaved] = useState(false);
  const set = k => e => setForm(p => ({...p,[k]:e.target.value}));
  const steps = ['Basic Info','Content','Pricing','Review'];

  return (
    <div style={{ padding:'28px 28px 48px', maxWidth:720 }}>
      <SectionHeader title="Create New Course" sub="Fill in the details to publish your course" />
      <div className="fade-up" style={{ display:'flex', gap:0, marginBottom:28, background:'var(--bg1)', borderRadius:12, padding:4 }}>
        {steps.map((s,i) => (
          <div key={s} onClick={() => setStep(i+1)} style={{ flex:1, padding:'9px 12px', borderRadius:9, cursor:'pointer', textAlign:'center', background:step===i+1?'var(--amber)':'transparent', color:step===i+1?'#0a0a0a':step>i+1?'var(--emerald)':'var(--text2)', fontSize:13, fontWeight:600, transition:'all 0.15s' }}>
            {step > i+1 ? '✓ ' : `${i+1}. `}{s}
          </div>
        ))}
      </div>
      <div className="card fade-up delay-1" style={{ padding:28 }}>
        {step === 1 && <>
          <Input label="Course Title" placeholder="e.g., Complete React.js Developer Course" value={form.title} onChange={set('title')} />
          <Select label="Category" value={form.category} onChange={set('category')} options={['Development','Design','Data Science','Cloud','Security','Mobile','DevOps'].map(v=>({value:v,label:v}))} />
          <Select label="Difficulty Level" value={form.level} onChange={set('level')} options={['Beginner','Intermediate','Advanced'].map(v=>({value:v,label:v}))} />
          <Textarea label="Course Description" placeholder="What will students learn?" value={form.description} onChange={set('description')} rows={4} />
        </>}
        {step === 2 && <>
          <Textarea label="Learning Outcomes" placeholder="• Build full-stack apps&#10;• Deploy to cloud&#10;• Master React hooks" value={form.outcomes} onChange={set('outcomes')} rows={5} />
          <Textarea label="Prerequisites" placeholder="• Basic JavaScript&#10;• HTML & CSS fundamentals" value={form.requirements} onChange={set('requirements')} rows={4} />
          <div style={{ border:'2px dashed var(--border)', borderRadius:12, padding:'28px 20px', textAlign:'center', cursor:'pointer' }}>
            <div style={{ fontSize:36, marginBottom:8 }}>🎬</div>
            <p style={{ fontSize:14, fontWeight:600, color:'var(--text0)', marginBottom:4 }}>Upload Intro Video</p>
            <p style={{ fontSize:12, color:'var(--text1)' }}>MP4, MOV up to 2GB</p>
          </div>
        </>}
        {step === 3 && <>
          <Input label="Course Price (USD)" type="number" placeholder="89" value={form.price} onChange={set('price')} icon="$" />
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginTop:8 }}>
            {[['Free','Build your audience','0'],['Starter','$49 — popular for beginners','49'],['Pro','$89 — best value','89'],['Premium','$149 — advanced courses','149']].map(([t,d,v]) => (
              <div key={t} onClick={() => setForm(p=>({...p,price:v}))} style={{ border:`1.5px solid ${form.price===v?'var(--amber)':'var(--border)'}`, borderRadius:10, padding:14, cursor:'pointer', background:form.price===v?'var(--amber-dim)':'transparent', transition:'all 0.15s' }}>
                <p style={{ fontWeight:700, color:form.price===v?'var(--amber)':'var(--text0)', fontFamily:'Syne,sans-serif' }}>{t}</p>
                <p style={{ fontSize:12, color:'var(--text1)', marginTop:4 }}>{d}</p>
              </div>
            ))}
          </div>
        </>}
        {step === 4 && <>
          <div style={{ background:'var(--bg1)', borderRadius:12, padding:20, marginBottom:16 }}>
            <h3 style={{ fontSize:16, fontWeight:700, marginBottom:14, fontFamily:'Syne,sans-serif' }}>Course Summary</h3>
            {[['Title',form.title||'Not set'],['Category',form.category],['Level',form.level],['Price',form.price?`$${form.price}`:'Not set']].map(([k,v]) => (
              <div key={k} style={{ display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px solid var(--border)' }}>
                <span style={{ fontSize:13, color:'var(--text1)' }}>{k}</span>
                <span style={{ fontSize:13, fontWeight:600, color:'var(--text0)' }}>{v}</span>
              </div>
            ))}
          </div>
          {saved
            ? <div style={{ background:'rgba(52,211,153,0.1)', border:'1px solid rgba(52,211,153,0.2)', borderRadius:9, padding:'14px', color:'var(--emerald)', textAlign:'center', fontWeight:600 }}>✅ Course submitted for review!</div>
            : <button className="btn-primary" style={{ width:'100%', padding:'13px' }} onClick={() => setSaved(true)}>Submit for Review 🚀</button>}
        </>}
        <div style={{ display:'flex', gap:10, marginTop:20, justifyContent:'space-between' }}>
          {step > 1 && <button className="btn-ghost" style={{ padding:'10px 20px' }} onClick={() => setStep(p=>p-1)}>← Back</button>}
          {step < 4 && <button className="btn-primary" style={{ padding:'10px 24px', marginLeft:'auto' }} onClick={() => setStep(p=>p+1)}>Next →</button>}
        </div>
      </div>
    </div>
  );
};

// ── ManageCourses ────────────────────────────────────────────────────────────
export const ManageCourses = ({ setPage }) => (
  <div style={{ padding:'28px 28px 48px' }}>
    <SectionHeader title="Manage Courses" sub="View and edit your published courses" action={<button className="btn-primary" style={{ padding:'9px 18px', fontSize:13 }} onClick={() => setPage('i-create')}>+ New Course</button>} />
    <div style={{ display:'grid', gap:14 }}>
      {MOCK_COURSES.slice(0,3).map((c,i) => (
        <div key={c.id} className={`card fade-up delay-${i+1}`} style={{ padding:18, display:'flex', gap:16, alignItems:'center' }}>
          <div style={{ width:52, height:52, borderRadius:10, background:`${c.thumb}cc`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:24, flexShrink:0 }}>{c.emoji}</div>
          <div style={{ flex:1, minWidth:0 }}>
            <h3 style={{ fontSize:15, fontWeight:700, fontFamily:'Syne,sans-serif' }}>{c.title}</h3>
            <div style={{ display:'flex', gap:12, fontSize:12, color:'var(--text1)', marginTop:4 }}>
              <span>👥 {c.students.toLocaleString()} students</span>
              <span>⭐ {c.rating}</span>
              <span>📦 {c.modules} modules</span>
            </div>
          </div>
          <Badge variant={i<2?'green':'amber'}>{i<2?'Published':'Draft'}</Badge>
          <div style={{ display:'flex', gap:8 }}>
            <button className="btn-ghost"  style={{ padding:'7px 14px', fontSize:13 }}>✏️ Edit</button>
            <button className="btn-ghost"  style={{ padding:'7px 14px', fontSize:13 }}>📊 Analytics</button>
            <button className="btn-danger" style={{ padding:'7px 12px', fontSize:13 }}>🗑</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ── UploadMaterials ──────────────────────────────────────────────────────────
export const UploadMaterials = () => {
  const [dragging, setDragging] = useState(false);
  const [files] = useState([
    { name:'lecture-01-intro.mp4',   size:'234 MB', type:'video',  status:'done'      },
    { name:'module-01-slides.pdf',   size:'4.2 MB', type:'pdf',    status:'done'      },
    { name:'exercise-01.zip',        size:'1.8 MB', type:'zip',    status:'uploading' },
  ]);
  const icons = { video:'🎬', pdf:'📄', zip:'📦' };

  return (
    <div style={{ padding:'28px 28px 48px', maxWidth:800 }}>
      <SectionHeader title="Upload Materials" sub="Add videos, PDFs, and resources to your courses" />
      <Select label="Select Course" value="1" onChange={()=>{}} options={MOCK_COURSES.slice(0,3).map(c=>({value:String(c.id),label:c.title}))} />
      <div
        onDragOver={e=>{e.preventDefault();setDragging(true)}}
        onDragLeave={()=>setDragging(false)}
        onDrop={e=>{e.preventDefault();setDragging(false)}}
        style={{ border:`2px dashed ${dragging?'var(--amber)':'var(--border)'}`, borderRadius:14, padding:'40px 24px', textAlign:'center', cursor:'pointer', background:dragging?'var(--amber-dim)':'transparent', transition:'all 0.2s', marginBottom:24 }}
      >
        <div style={{ fontSize:48, marginBottom:12 }}>☁️</div>
        <p style={{ fontSize:16, fontWeight:600, color:'var(--text0)', marginBottom:6 }}>Drag & drop files here</p>
        <p style={{ fontSize:13, color:'var(--text1)', marginBottom:16 }}>MP4, PDF, ZIP, images up to 2GB</p>
        <button className="btn-primary" style={{ padding:'10px 24px' }}>Browse Files</button>
      </div>
      <div>
        {files.map((f,i) => (
          <div key={f.name} className={`card fade-up delay-${i+1}`} style={{ padding:'14px 18px', marginBottom:10, display:'flex', gap:14, alignItems:'center' }}>
            <span style={{ fontSize:28 }}>{icons[f.type]||'📎'}</span>
            <div style={{ flex:1 }}>
              <p style={{ fontSize:14, fontWeight:600, color:'var(--text0)' }}>{f.name}</p>
              <p style={{ fontSize:12, color:'var(--text1)' }}>{f.size}</p>
              {f.status === 'uploading' && (
                <div style={{ marginTop:6 }}>
                  <div style={{ background:'var(--bg3)', borderRadius:99, height:4, overflow:'hidden' }}>
                    <div style={{ width:'67%', height:'100%', background:'var(--amber)', borderRadius:99 }} />
                  </div>
                </div>
              )}
            </div>
            <Badge variant={f.status==='done'?'green':'amber'}>{f.status==='done'?'✓ Done':'Uploading...'}</Badge>
            {f.status === 'done' && <button className="btn-danger" style={{ padding:'6px 10px', fontSize:12 }}>✕</button>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default InstructorDashboard;
