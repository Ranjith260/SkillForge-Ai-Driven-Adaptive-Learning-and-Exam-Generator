import { useState, useEffect } from 'react';
import { ProgressBar } from '../../components/common/UIElements';
import { QUIZ_QUESTIONS } from '../../data/mockData';

const QuizPage = () => {
  const [started,  setStarted]  = useState(false);
  const [qIdx,     setQIdx]     = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers,  setAnswers]  = useState([]);
  const [finished, setFinished] = useState(false);
  const [timer,    setTimer]    = useState(300);

  useEffect(() => {
    if (!started || finished) return;
    const t = setInterval(() => {
      setTimer(p => {
        if (p <= 1) { clearInterval(t); setFinished(true); return 0; }
        return p - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [started, finished]);

  const reset = () => { setStarted(false); setQIdx(0); setSelected(null); setAnswers([]); setFinished(false); setTimer(300); };

  const handleNext = () => {
    const newAnswers = [...answers, selected];
    if (qIdx + 1 >= QUIZ_QUESTIONS.length) { setAnswers(newAnswers); setFinished(true); }
    else { setAnswers(newAnswers); setQIdx(qIdx + 1); setSelected(null); }
  };

  // ── Start screen ─────────────────────────────────────────────────────────
  if (!started) return (
    <div style={{ padding:'28px', maxWidth:700, margin:'0 auto' }}>
      <div className="card fade-up" style={{ padding:36, textAlign:'center' }}>
        <div style={{ fontSize:56, marginBottom:16 }}>📝</div>
        <h2 style={{ fontSize:24, fontWeight:700, marginBottom:8, fontFamily:'Syne,sans-serif' }}>Web Development Fundamentals</h2>
        <p style={{ color:'var(--text1)', marginBottom:24 }}>5 questions · 5 minutes · Multiple choice</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12, marginBottom:28 }}>
          {[['❓','5','Questions'],['⏱️','5 min','Time limit'],['🎯','70%','Pass score']].map(([icon,v,l]) => (
            <div key={l} style={{ background:'var(--bg1)', borderRadius:10, padding:16 }}>
              <div style={{ fontSize:22, marginBottom:6 }}>{icon}</div>
              <p style={{ fontSize:18, fontWeight:700, fontFamily:'Syne,sans-serif' }}>{v}</p>
              <p style={{ fontSize:12, color:'var(--text1)' }}>{l}</p>
            </div>
          ))}
        </div>
        <button className="btn-primary" style={{ padding:'13px 40px', fontSize:15 }} onClick={() => setStarted(true)}>
          Start Quiz
        </button>
      </div>
    </div>
  );

  // ── Results screen ────────────────────────────────────────────────────────
  const score = answers.filter((a, i) => a === QUIZ_QUESTIONS[i]?.correct).length;
  const pct   = Math.round((score / QUIZ_QUESTIONS.length) * 100);

  if (finished) return (
    <div style={{ padding:'28px', maxWidth:600, margin:'0 auto' }}>
      <div className="card fade-in" style={{ padding:36, textAlign:'center' }}>
        <div style={{ fontSize:72, marginBottom:16 }}>{pct >= 70 ? '🏆' : '😕'}</div>
        <h2 style={{ fontSize:28, fontWeight:800, marginBottom:8, fontFamily:'Syne,sans-serif' }}>
          {pct >= 70 ? 'Passed!' : 'Try Again'}
        </h2>
        <div style={{ width:120, height:120, borderRadius:'50%', border:`6px solid ${pct >= 70 ? 'var(--emerald)' : 'var(--rose)'}`, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px', flexDirection:'column' }}>
          <span style={{ fontSize:32, fontWeight:800, color: pct >= 70 ? 'var(--emerald)' : 'var(--rose)', fontFamily:'Syne,sans-serif' }}>{pct}%</span>
          <span style={{ fontSize:11, color:'var(--text1)' }}>Score</span>
        </div>
        <p style={{ color:'var(--text1)', marginBottom:28 }}>{score}/{QUIZ_QUESTIONS.length} correct answers</p>
        <div style={{ display:'flex', gap:10, justifyContent:'center' }}>
          <button className="btn-primary" style={{ padding:'10px 24px' }} onClick={reset}>Retake Quiz</button>
          <button className="btn-ghost"   style={{ padding:'10px 24px' }}>Review Answers</button>
        </div>
      </div>
    </div>
  );

  // ── Active question ───────────────────────────────────────────────────────
  const q    = QUIZ_QUESTIONS[qIdx];
  const mins = String(Math.floor(timer / 60)).padStart(2,'0');
  const secs = String(timer % 60).padStart(2,'0');

  return (
    <div style={{ padding:'28px', maxWidth:680, margin:'0 auto' }}>
      <div className="card fade-in" style={{ padding:28 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
          <span style={{ fontSize:13, color:'var(--text1)', fontWeight:600 }}>
            Question {qIdx+1} of {QUIZ_QUESTIONS.length}
          </span>
          <span style={{ background:'var(--bg0)', borderRadius:8, padding:'6px 14px', fontSize:13, fontWeight:700, color: timer < 60 ? 'var(--rose)' : 'var(--amber)' }}>
            ⏱ {mins}:{secs}
          </span>
        </div>

        <ProgressBar value={(qIdx / QUIZ_QUESTIONS.length) * 100} height={4} />

        <h3 style={{ fontSize:18, fontWeight:700, margin:'20px 0 20px', lineHeight:1.4, fontFamily:'Syne,sans-serif' }}>
          {q.question}
        </h3>

        <div style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:24 }}>
          {q.options.map((opt, i) => (
            <div
              key={i}
              className={`quiz-option ${selected === i ? 'selected' : ''}`}
              onClick={() => setSelected(i)}
            >
              <div style={{ width:24, height:24, borderRadius:'50%', border:`2px solid ${selected===i ? 'var(--amber)' : 'var(--border)'}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:700, color: selected===i ? 'var(--amber)' : 'var(--text2)', flexShrink:0 }}>
                {String.fromCharCode(65+i)}
              </div>
              <span style={{ fontSize:14, color: selected===i ? 'var(--text0)' : 'var(--text1)' }}>{opt}</span>
            </div>
          ))}
        </div>

        <button
          className="btn-primary"
          style={{ width:'100%', padding:'12px', fontSize:15 }}
          disabled={selected === null}
          onClick={handleNext}
        >
          {qIdx + 1 === QUIZ_QUESTIONS.length ? 'Finish Quiz' : 'Next Question →'}
        </button>
      </div>
    </div>
  );
};

export default QuizPage;
