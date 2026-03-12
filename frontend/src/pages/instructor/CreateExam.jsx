import { useState } from 'react';
import { SectionHeader } from '../../components/common/UIElements';
import { Input, Select } from '../../components/common/FormElements';
import { MOCK_COURSES } from '../../data/mockData';

const mkQ = (type='mcq') => ({ type, question:'', options:['','','',''], answer:0, marks:2 });

const TABS = ['⚙️ Setup', '❓ Questions', '👁 Preview'];

export const CreateExam = () => {
  const [tab,  setTab]  = useState(0);
  const [saved,setSaved] = useState(false);
  const [meta, setMeta] = useState({ title:'', courseId:'1', duration:'90', totalMarks:'100', passingMarks:'70', attempts:'1', instructions:'' });
  const [qs,   setQs]   = useState([mkQ('mcq'), mkQ('truefalse')]);

  const setM = k => e => setMeta(p => ({ ...p, [k]: e.target.value }));
  const addQ      = type => setQs(p => [...p, mkQ(type)]);
  const removeQ   = i    => setQs(p => p.filter((_,j) => j!==i));
  const updateQ   = (i,k,v)   => setQs(p => p.map((q,j) => j===i ? {...q,[k]:v} : q));
  const updateOpt = (qi,oi,v) => setQs(p => p.map((q,j) => j===qi ? {...q,options:q.options.map((o,k)=>k===oi?v:o)} : q));
  const totalPts  = qs.reduce((s,q) => s+Number(q.marks||0), 0);

  // ── Tab pill ──
  const Pill = ({ i, label }) => (
    <button onClick={() => setTab(i)} style={{
      padding:'8px 18px', borderRadius:8, border:'none', cursor:'pointer', fontSize:13, fontWeight:600,
      background: tab===i ? 'var(--amber)' : 'var(--bg2)',
      color:      tab===i ? '#0a0a0a'      : 'var(--text1)',
      transition:'all 0.15s', fontFamily:'Figtree,sans-serif',
    }}>{label}</button>
  );

  return (
    <div style={{ padding:'24px 28px 60px', maxWidth:820 }}>
      <SectionHeader title="Create Final Exam" sub="Design a comprehensive exam for course completion" />

      {/* Stats row */}
      <div style={{ display:'flex', gap:10, marginBottom:20, flexWrap:'wrap' }}>
        {[['📝',qs.length,'Questions'],['💯',totalPts,'Total Pts'],['⏱',meta.duration||'—','Minutes'],['🎯',meta.passingMarks||'—','Pass Marks']].map(([icon,val,lbl]) => (
          <div key={lbl} style={{ background:'var(--bg2)', border:'1px solid var(--border)', borderRadius:10, padding:'10px 16px', display:'flex', alignItems:'center', gap:8 }}>
            <span style={{ fontSize:18 }}>{icon}</span>
            <div>
              <p style={{ fontSize:15, fontWeight:700, fontFamily:'Syne,sans-serif', margin:0 }}>{val}</p>
              <p style={{ fontSize:11, color:'var(--text2)', margin:0 }}>{lbl}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display:'flex', gap:8, marginBottom:20 }}>
        {TABS.map((t,i) => <Pill key={i} i={i} label={t} />)}
      </div>

      {/* ── SETUP ── */}
      {tab === 0 && (
        <div className="card fade-up" style={{ padding:22 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
            <div style={{ gridColumn:'1/-1' }}>
              <Input label="Exam Title" placeholder="Final Exam — Full Stack Mastery" value={meta.title} onChange={setM('title')} />
            </div>
            <Select label="Course" value={meta.courseId} onChange={setM('courseId')}
              options={MOCK_COURSES.slice(0,5).map(c => ({ value:String(c.id), label:c.title }))} />
            <Input label="Duration (min)" type="number" placeholder="90" value={meta.duration} onChange={setM('duration')} />
            <Input label="Total Marks"   type="number" placeholder="100" value={meta.totalMarks} onChange={setM('totalMarks')} />
            <Input label="Passing Marks" type="number" placeholder="70"  value={meta.passingMarks} onChange={setM('passingMarks')} />
            <Select label="Max Attempts" value={meta.attempts} onChange={setM('attempts')}
              options={[{value:'1',label:'1 attempt'},{value:'2',label:'2 attempts'},{value:'3',label:'3 attempts'},{value:'0',label:'Unlimited'}]} />
          </div>
          <label style={{ fontSize:13, fontWeight:600, color:'var(--text1)', display:'block', margin:'14px 0 6px' }}>Instructions for Students</label>
          <textarea className="input-field" rows={3} placeholder="e.g., Read each question carefully. No external resources allowed."
            value={meta.instructions} onChange={setM('instructions')} style={{ padding:12, resize:'vertical' }} />
          <button className="btn-primary" style={{ marginTop:16, padding:'10px 24px' }} onClick={() => setTab(1)}>
            Next: Add Questions →
          </button>
        </div>
      )}

      {/* ── QUESTIONS ── */}
      {tab === 1 && (
        <div className="fade-up">
          {qs.map((q,qi) => (
            <div key={qi} className="card" style={{ padding:20, marginBottom:14 }}>
              {/* Q header */}
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
                <div style={{ display:'flex', gap:8, alignItems:'center', flexWrap:'wrap' }}>
                  <span style={{ fontSize:14, fontWeight:700, color:'var(--amber)', fontFamily:'Syne,sans-serif' }}>Q{qi+1}</span>
                  <select value={q.type} onChange={e => updateQ(qi,'type',e.target.value)} style={{ background:'var(--bg1)', border:'1px solid var(--border)', borderRadius:7, padding:'4px 10px', color:'var(--text1)', fontSize:12, cursor:'pointer' }}>
                    <option value="mcq">Multiple Choice</option>
                    <option value="truefalse">True / False</option>
                    <option value="short">Short Answer</option>
                    <option value="essay">Essay</option>
                  </select>
                  <div style={{ display:'flex', alignItems:'center', gap:4 }}>
                    <input type="number" min="1" max="20" value={q.marks}
                      onChange={e => updateQ(qi,'marks',e.target.value)}
                      style={{ width:52, background:'var(--bg1)', border:'1px solid var(--border)', borderRadius:7, padding:'4px 8px', color:'var(--amber)', fontSize:12, fontWeight:700, textAlign:'center' }} />
                    <span style={{ fontSize:11, color:'var(--text2)' }}>pts</span>
                  </div>
                </div>
                {qs.length > 1 && <button className="btn-danger" style={{ padding:'5px 12px', fontSize:12 }} onClick={() => removeQ(qi)}>✕</button>}
              </div>

              {/* Question text */}
              <textarea className="input-field" rows={2} placeholder={`Write question ${qi+1} here…`}
                value={q.question} onChange={e => updateQ(qi,'question',e.target.value)}
                style={{ padding:10, resize:'vertical', marginBottom:12 }} />

              {/* MCQ */}
              {q.type === 'mcq' && <>
                <p style={{ fontSize:12, fontWeight:600, color:'var(--text2)', marginBottom:8 }}>Options — select correct answer:</p>
                {q.options.map((opt,oi) => (
                  <div key={oi} style={{ display:'flex', gap:10, marginBottom:8, alignItems:'center' }}>
                    <input type="radio" name={`q${qi}`} checked={q.answer===oi} onChange={() => updateQ(qi,'answer',oi)}
                      style={{ accentColor:'var(--amber)', width:16, height:16, flexShrink:0 }} />
                    <input className="input-field" placeholder={`Option ${String.fromCharCode(65+oi)}`}
                      value={opt} onChange={e => updateOpt(qi,oi,e.target.value)} style={{ padding:'7px 12px', fontSize:13 }} />
                  </div>
                ))}
              </>}

              {/* True/False */}
              {q.type === 'truefalse' && (
                <div style={{ display:'flex', gap:12 }}>
                  {['True','False'].map((lbl,oi) => (
                    <label key={lbl} style={{
                      display:'flex', gap:9, alignItems:'center', cursor:'pointer',
                      background: q.answer===oi ? 'rgba(245,158,11,0.1)' : 'var(--bg1)',
                      border:`1px solid ${q.answer===oi ? 'var(--amber)' : 'var(--border)'}`,
                      borderRadius:9, padding:'10px 22px', fontSize:14, fontWeight:600, transition:'all 0.15s',
                    }}>
                      <input type="radio" name={`tf${qi}`} checked={q.answer===oi} onChange={() => updateQ(qi,'answer',oi)} style={{ accentColor:'var(--amber)' }} />
                      {lbl}
                    </label>
                  ))}
                </div>
              )}

              {/* Short / Essay */}
              {(q.type==='short'||q.type==='essay') && (
                <div style={{ background:'var(--bg1)', borderRadius:9, padding:'10px 14px', fontSize:13, color:'var(--text1)', fontStyle:'italic' }}>
                  ✏️ Students will type their answer. You will grade manually after submission.
                </div>
              )}
            </div>
          ))}

          {/* Add question row */}
          <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:16 }}>
            {[['+ MCQ','mcq'],['+ True/False','truefalse'],['+ Short Answer','short'],['+ Essay','essay']].map(([lbl,t]) => (
              <button key={t} className="btn-ghost" style={{ padding:'7px 14px', fontSize:12 }} onClick={() => addQ(t)}>{lbl}</button>
            ))}
          </div>
          <div style={{ display:'flex', gap:10 }}>
            <button className="btn-ghost" style={{ padding:'10px 20px' }} onClick={() => setTab(0)}>← Back</button>
            <button className="btn-ghost" style={{ padding:'10px 20px' }} onClick={() => setTab(2)}>Preview →</button>
            <button className="btn-primary" style={{ padding:'10px 28px' }} onClick={() => { setSaved(true); setTab(2); }}>
              💾 Save Exam
            </button>
          </div>
        </div>
      )}

      {/* ── PREVIEW ── */}
      {tab === 2 && (
        <div className="fade-up">
          <div className="card" style={{ padding:24, marginBottom:16 }}>
            <h2 style={{ fontSize:20, fontWeight:800, fontFamily:'Syne,sans-serif', marginBottom:8 }}>{meta.title||'Untitled Exam'}</h2>
            <div style={{ display:'flex', gap:14, fontSize:13, color:'var(--text1)', flexWrap:'wrap', marginBottom: meta.instructions ? 14 : 0 }}>
              <span>⏱ {meta.duration} min</span><span>💯 {totalPts} pts</span>
              <span>🎯 Pass: {meta.passingMarks} pts</span>
              <span>🔄 {meta.attempts==='0'?'Unlimited':meta.attempts} attempt(s)</span>
            </div>
            {meta.instructions && (
              <div style={{ background:'var(--bg1)', borderRadius:9, padding:'10px 14px', fontSize:13, color:'var(--text1)', lineHeight:1.6 }}>
                <strong>Instructions:</strong> {meta.instructions}
              </div>
            )}
          </div>

          {qs.map((q,qi) => (
            <div key={qi} className="card" style={{ padding:20, marginBottom:12 }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:10, alignItems:'center' }}>
                <span style={{ fontSize:13, fontWeight:700, color:'var(--amber)' }}>Question {qi+1} · {q.type.toUpperCase()}</span>
                <span style={{ fontSize:12, background:'var(--bg1)', padding:'3px 10px', borderRadius:20, color:'var(--text1)' }}>{q.marks} pts</span>
              </div>
              <p style={{ fontSize:14, marginBottom:q.type==='mcq'||q.type==='truefalse' ? 12 : 0 }}>
                {q.question||<em style={{color:'var(--text2)'}}>No question text entered</em>}
              </p>
              {q.type==='mcq' && q.options.map((opt,oi) => (
                <div key={oi} style={{
                  display:'flex', gap:10, alignItems:'center',
                  background: q.answer===oi ? 'rgba(52,211,153,0.08)' : 'var(--bg1)',
                  border:`1px solid ${q.answer===oi ? 'var(--emerald)' : 'var(--border)'}`,
                  borderRadius:8, padding:'8px 14px', marginBottom:7,
                }}>
                  <span style={{ fontSize:12, fontWeight:700, color: q.answer===oi ? 'var(--emerald)' : 'var(--text2)', width:16 }}>{String.fromCharCode(65+oi)}</span>
                  <span style={{ fontSize:13, flex:1 }}>{opt||<em style={{color:'var(--text2)'}}>—</em>}</span>
                  {q.answer===oi && <span style={{ fontSize:11, color:'var(--emerald)', fontWeight:700 }}>✓ Correct</span>}
                </div>
              ))}
              {q.type==='truefalse' && ['True','False'].map((lbl,oi) => (
                <span key={lbl} style={{
                  display:'inline-block', marginRight:8, padding:'6px 18px', borderRadius:8, fontSize:13, fontWeight:600,
                  background: q.answer===oi ? 'rgba(52,211,153,0.1)' : 'var(--bg1)',
                  border:`1px solid ${q.answer===oi ? 'var(--emerald)' : 'var(--border)'}`,
                  color: q.answer===oi ? 'var(--emerald)' : 'var(--text1)',
                }}>{lbl}{q.answer===oi?' ✓':''}</span>
              ))}
            </div>
          ))}

          <div style={{ display:'flex', gap:10 }}>
            <button className="btn-ghost" style={{ padding:'10px 20px' }} onClick={() => setTab(1)}>← Edit</button>
            <button className="btn-primary" style={{ padding:'10px 28px' }} onClick={() => setSaved(true)}>
              {saved ? '✅ Exam Published!' : '🚀 Publish Exam'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateExam;
