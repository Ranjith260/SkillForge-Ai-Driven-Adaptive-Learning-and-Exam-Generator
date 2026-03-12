import { useState } from 'react';
import { SectionHeader } from '../../components/common/UIElements';
import { Input, Select } from '../../components/common/FormElements';
import { MOCK_COURSES } from '../../data/mockData';

// ── CreateQuiz ────────────────────────────────────────────────────────────────
export const CreateQuiz = () => {
  const [questions, setQuestions] = useState([{ q:'', options:['','','',''], answer:0 }]);
  const [saved,     setSaved]     = useState(false);

  const addQ      = () => setQuestions(p => [...p, { q:'', options:['','','',''], answer:0 }]);
  const removeQ   = (i) => setQuestions(p => p.filter((_,j) => j!==i));
  const updateQ   = (i,k,v) => setQuestions(p => p.map((q,j) => j===i ? {...q,[k]:v} : q));
  const updateOpt = (qi,oi,v) => setQuestions(p => p.map((q,j) => j===qi ? {...q,options:q.options.map((o,k)=>k===oi?v:o)} : q));

  return (
    <div style={{ padding:'28px 28px 48px', maxWidth:760 }}>
      <SectionHeader title="Create Quiz" sub="Build interactive quizzes for your students" />

      <div className="card fade-up" style={{ padding:22, marginBottom:20 }}>
        <Input label="Quiz Title" placeholder="e.g., Week 3 — React Fundamentals Quiz" value="" onChange={()=>{}} />
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
          <Select label="Course" value="1" onChange={()=>{}} options={MOCK_COURSES.slice(0,3).map(c=>({value:String(c.id),label:c.title}))} />
          <Input label="Time Limit (minutes)" type="number" placeholder="30" value="" onChange={()=>{}} />
        </div>
        <Input label="Passing Score (%)" type="number" placeholder="70" value="" onChange={()=>{}} />
      </div>

      {questions.map((q,qi) => (
        <div key={qi} className="card fade-up" style={{ padding:22, marginBottom:14 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
            <span style={{ fontSize:14, fontWeight:700, color:'var(--amber)', fontFamily:'Syne,sans-serif' }}>Question {qi+1}</span>
            {questions.length > 1 && (
              <button className="btn-danger" style={{ padding:'5px 10px', fontSize:12 }} onClick={() => removeQ(qi)}>Remove</button>
            )}
          </div>
          <Input label="Question" placeholder="Type your question here..." value={q.q} onChange={e=>updateQ(qi,'q',e.target.value)} />
          <p style={{ fontSize:12, fontWeight:600, color:'var(--text1)', marginBottom:8 }}>
            Answer Options <span style={{ color:'var(--amber)' }}>(click radio to mark correct)</span>
          </p>
          {q.options.map((opt,oi) => (
            <div key={oi} style={{ display:'flex', gap:10, marginBottom:8, alignItems:'center' }}>
              <input type="radio" name={`q${qi}`} checked={q.answer===oi} onChange={() => updateQ(qi,'answer',oi)} style={{ accentColor:'var(--amber)', width:16, height:16, flexShrink:0 }} />
              <input className="input-field" placeholder={`Option ${String.fromCharCode(65+oi)}`} value={opt} onChange={e=>updateOpt(qi,oi,e.target.value)} style={{ padding:'8px 12px', fontSize:13 }} />
            </div>
          ))}
        </div>
      ))}

      <div style={{ display:'flex', gap:12, marginTop:8 }}>
        <button className="btn-ghost" style={{ padding:'10px 20px' }} onClick={addQ}>+ Add Question</button>
        {saved
          ? <div style={{ flex:1, background:'rgba(52,211,153,0.1)', border:'1px solid rgba(52,211,153,0.2)', borderRadius:9, padding:'10px 16px', color:'var(--emerald)', fontWeight:600, fontSize:14 }}>✅ Quiz saved successfully!</div>
          : <button className="btn-primary" style={{ padding:'10px 24px' }} onClick={() => setSaved(true)}>Save Quiz ✓</button>
        }
      </div>
    </div>
  );
};

// ── CreateExam ────────────────────────────────────────────────────────────────
export const CreateExam = () => (
  <div style={{ padding:'28px 28px 48px', maxWidth:760 }}>
    <SectionHeader title="Create Final Exam" sub="Design comprehensive exams for course completion" />
    <div className="card fade-up" style={{ padding:24 }}>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
        <Input label="Exam Title"          placeholder="Final Exam — Full Stack Mastery" value="" onChange={()=>{}} />
        <Select label="Course" value="1"   onChange={()=>{}} options={MOCK_COURSES.slice(0,3).map(c=>({value:String(c.id),label:c.title}))} />
        <Input label="Duration (minutes)"  type="number" placeholder="90"  value="" onChange={()=>{}} />
        <Input label="Total Marks"         type="number" placeholder="100" value="" onChange={()=>{}} />
        <Input label="Passing Marks"       type="number" placeholder="70"  value="" onChange={()=>{}} />
        <Select label="Attempt Limit" value="1" onChange={()=>{}} options={[{value:'1',label:'1 attempt'},{value:'2',label:'2 attempts'},{value:'3',label:'3 attempts'},{value:'unlimited',label:'Unlimited'}]} />
      </div>

      <div style={{ border:'1px solid var(--border)', borderRadius:10, padding:16, marginTop:8 }}>
        <p style={{ fontSize:14, fontWeight:700, marginBottom:12, fontFamily:'Syne,sans-serif' }}>Exam Structure</p>
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          {[['Multiple Choice',20,'40 marks'],['True / False',10,'20 marks'],['Short Answer',5,'25 marks'],['Essay',1,'15 marks']].map(([type,count,marks]) => (
            <div key={type} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 14px', background:'var(--bg1)', borderRadius:8 }}>
              <span style={{ fontSize:13, fontWeight:600 }}>{type}</span>
              <div style={{ display:'flex', gap:16, fontSize:12, color:'var(--text1)' }}>
                <span>{count} questions</span>
                <span style={{ background:'rgba(245,158,11,0.12)', color:'var(--amber)', padding:'2px 10px', borderRadius:20, fontSize:11, fontWeight:600 }}>{marks}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="btn-primary" style={{ padding:'12px 28px', marginTop:20 }}>Create Exam →</button>
    </div>
  </div>
);

export default CreateQuiz;
