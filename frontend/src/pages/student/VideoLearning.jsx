import { useState } from 'react';
import { ProgressBar } from '../../components/common/UIElements';

const LESSONS = [
  { id:0, title:'Introduction & Setup',        duration:'12:00', done:true,  yt:'dQw4w9WgXcQ', desc:'Get your dev environment ready and understand the full course roadmap.' },
  { id:1, title:'Core Concepts Explained',      duration:'15:30', done:true,  yt:'PkZNo7MFNFg', desc:'Master the fundamental concepts that everything else builds upon.' },
  { id:2, title:'Building Your First Project',  duration:'21:00', done:false, yt:'ysEN5RaKOlA', desc:'Hands-on: build a complete mini-project from scratch, step by step.' },
  { id:3, title:'Advanced Techniques',          duration:'18:45', done:false, yt:'rfscVS0vtbw', desc:'Level up with advanced patterns, performance tips, and best practices.' },
  { id:4, title:'Testing & Debugging',          duration:'24:10', done:false, yt:'Oe421EPjeBE', desc:'Write robust tests and debug issues like a senior developer.' },
  { id:5, title:'Deployment & Production',      duration:'16:20', done:false, yt:'l134FDWe9zE', desc:'Ship your project to production safely and monitor it in the real world.' },
];

const VideoLearning = ({ courses }) => {
  const course = courses?.find(c => c.enrolled) || courses?.[0] || { title:'Web Development', emoji:'⚡' };
  const [idx,    setIdx]    = useState(0);
  const [lessons,setLessons]= useState(LESSONS);
  const [notes,  setNotes]  = useState('');

  const lesson  = lessons[idx];
  const donePct = Math.round(lessons.filter(l => l.done).length / lessons.length * 100);

  const markDone = () => {
    setLessons(p => p.map((l,i) => i===idx ? { ...l, done:true } : l));
    if (idx < lessons.length - 1) setTimeout(() => setIdx(p => p + 1), 300);
  };

  return (
    <div style={{ padding:24, display:'grid', gridTemplateColumns:'1fr 290px', gap:20, alignItems:'start' }}>

      {/* ── Left ── */}
      <div>
        {/* YouTube embed */}
        <div className="card fade-up" style={{ overflow:'hidden', marginBottom:14, borderRadius:14 }}>
          <iframe
            key={lesson.yt}
            width="100%" style={{ aspectRatio:'16/9', display:'block', border:'none' }}
            src={`https://www.youtube.com/embed/${lesson.yt}?rel=0&modestbranding=1&autoplay=0`}
            title={lesson.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Lesson info */}
        <div className="card fade-up delay-1" style={{ padding:'14px 18px', marginBottom:12 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
            <div>
              <h2 style={{ fontSize:16, fontWeight:700, fontFamily:'Syne,sans-serif', marginBottom:4 }}>{lesson.title}</h2>
              <p style={{ fontSize:13, color:'var(--text1)' }}>{lesson.desc}</p>
            </div>
            {lesson.done
              ? <span style={{ background:'rgba(52,211,153,0.12)', color:'var(--emerald)', padding:'5px 12px', borderRadius:20, fontSize:12, fontWeight:700, flexShrink:0 }}>✅ Done</span>
              : <button className="btn-primary" style={{ padding:'7px 16px', fontSize:13, flexShrink:0 }} onClick={markDone}>Mark Done ✓</button>
            }
          </div>
        </div>

        {/* Prev / Next controls */}
        <div className="card fade-up delay-2" style={{ padding:'10px 16px', display:'flex', gap:10, alignItems:'center', marginBottom:14 }}>
          <button className="btn-ghost" style={{ padding:'7px 14px', fontSize:13 }}
            disabled={idx===0} onClick={() => setIdx(p => p-1)}>⏮ Prev</button>
          <span style={{ flex:1, textAlign:'center', fontSize:13, color:'var(--text1)' }}>
            Lesson {idx+1} of {lessons.length} · {lesson.duration}
          </span>
          <button className="btn-ghost" style={{ padding:'7px 14px', fontSize:13 }}
            disabled={idx===lessons.length-1} onClick={() => setIdx(p => p+1)}>Next ⏭</button>
        </div>

        {/* Notes */}
        <div className="card fade-up delay-3" style={{ padding:18 }}>
          <h3 style={{ fontSize:15, fontWeight:700, marginBottom:10, fontFamily:'Syne,sans-serif' }}>📝 My Notes</h3>
          <textarea className="input-field" rows={5} placeholder="Jot down key points for this lesson…"
            value={notes} onChange={e => setNotes(e.target.value)} style={{ padding:12, resize:'vertical', width:'100%', boxSizing:'border-box' }} />
          {notes.trim() && (
            <button className="btn-primary" style={{ marginTop:10, padding:'8px 20px', fontSize:13 }}>💾 Save Notes</button>
          )}
        </div>
      </div>

      {/* ── Right: progress + lesson list ── */}
      <div style={{ position:'sticky', top:70 }}>
        {/* Progress card */}
        <div className="card fade-up" style={{ padding:16, marginBottom:14 }}>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:13, marginBottom:8 }}>
            <span style={{ fontWeight:600 }}>Course Progress</span>
            <span style={{ color:'var(--amber)', fontWeight:700 }}>{donePct}%</span>
          </div>
          <ProgressBar value={donePct} height={7} />
          <p style={{ fontSize:12, color:'var(--text1)', marginTop:8 }}>
            {lessons.filter(l=>l.done).length} / {lessons.length} lessons completed
          </p>
        </div>

        {/* Lesson list */}
        <div className="card fade-up delay-1" style={{ overflow:'hidden' }}>
          <div style={{ padding:'13px 16px', borderBottom:'1px solid var(--border)' }}>
            <h3 style={{ fontSize:14, fontWeight:700, fontFamily:'Syne,sans-serif', margin:0 }}>📚 Lessons</h3>
          </div>
          {lessons.map((l,i) => (
            <div key={l.id} onClick={() => setIdx(i)} style={{
              padding:'11px 14px', cursor:'pointer', borderBottom:'1px solid var(--border)',
              background: i===idx ? 'rgba(245,158,11,0.06)' : 'transparent',
              borderLeft:`3px solid ${i===idx ? 'var(--amber)' : 'transparent'}`,
              transition:'all 0.15s',
            }}>
              <div style={{ display:'flex', gap:9, alignItems:'flex-start' }}>
                <span style={{ fontSize:15, flexShrink:0, marginTop:1 }}>{l.done ? '✅' : (i===idx ? '▶' : '○')}</span>
                <div>
                  <p style={{ fontSize:13, fontWeight: i===idx ? 600 : 400, color: i===idx ? 'var(--amber)' : 'var(--text0)', lineHeight:1.3, margin:0 }}>{l.title}</p>
                  <p style={{ fontSize:11, color:'var(--text2)', marginTop:2 }}>{l.duration}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VideoLearning;
