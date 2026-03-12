// ── FeedbackPage ─────────────────────────────────────────────────────────────
import { useState, useRef, useEffect } from 'react';
import { SectionHeader } from '../../components/common/UIElements';
import { Textarea } from '../../components/common/FormElements';
import { MOCK_INSTRUCTORS, MENTOR_MESSAGES } from '../../data/mockData';

export const FeedbackPage = ({ courses }) => {
  const [stars,     setStars]     = useState({});
  const [reviews,   setReviews]   = useState({});
  const [submitted, setSubmitted] = useState({});
  const enrolled = courses.filter(c => c.enrolled);

  return (
    <div style={{ padding:'28px 28px 48px', maxWidth:800 }}>
      <SectionHeader title="Course Feedback" sub="Share your experience to help others" />
      {enrolled.map(c => (
        <div key={c.id} className="card fade-up" style={{ padding:22, marginBottom:16 }}>
          <div style={{ display:'flex', gap:14, marginBottom:16 }}>
            <div style={{ width:48, height:48, borderRadius:10, background:`${c.thumb}cc`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22 }}>{c.emoji}</div>
            <div>
              <h3 style={{ fontSize:15, fontWeight:700, fontFamily:'Syne,sans-serif' }}>{c.title}</h3>
              <p style={{ fontSize:12, color:'var(--text1)' }}>by {c.instructor}</p>
            </div>
          </div>

          {submitted[c.id] ? (
            <div style={{ background:'rgba(52,211,153,0.1)', border:'1px solid rgba(52,211,153,0.2)', borderRadius:9, padding:'12px 16px', color:'var(--emerald)', fontSize:14 }}>
              ✅ Thank you for your feedback!
            </div>
          ) : (
            <>
              <p style={{ fontSize:13, fontWeight:600, color:'var(--text1)', marginBottom:10 }}>How would you rate this course?</p>
              <div style={{ display:'flex', gap:6, marginBottom:14 }}>
                {[1,2,3,4,5].map(s => (
                  <span key={s} className="star" onClick={() => setStars(p => ({...p,[c.id]:s}))} style={{ color: s <= (stars[c.id]||0) ? '#f59e0b' : 'var(--text2)' }}>★</span>
                ))}
                {stars[c.id] && <span style={{ fontSize:12, color:'var(--text1)', marginLeft:8, alignSelf:'center' }}>{['','Poor','Fair','Good','Very Good','Excellent'][stars[c.id]]}</span>}
              </div>
              <Textarea label="Your Review (optional)" placeholder="What did you like most? What could be improved?" value={reviews[c.id]||''} onChange={e => setReviews(p=>({...p,[c.id]:e.target.value}))} rows={3} />
              <button className="btn-primary" style={{ padding:'9px 22px', fontSize:13 }} disabled={!stars[c.id]} onClick={() => setSubmitted(p=>({...p,[c.id]:true}))}>
                Submit Feedback
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

// ── MentorSupport ─────────────────────────────────────────────────────────────
export const MentorSupport = ({ role = 'student' }) => {
  const [messages, setMessages] = useState(MENTOR_MESSAGES);
  const [input,    setInput]    = useState('');
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:'smooth' }); }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    const newMsg = {
      from: role === 'instructor' ? 'mentor' : 'student',
      name: role === 'instructor' ? 'Dr. Sarah Chen' : 'You',
      text: input,
      time: new Date().toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' }),
    };
    setMessages(p => [...p, newMsg]);
    setInput('');
    if (role === 'student') {
      setTimeout(() => setMessages(p => [...p, { from:'mentor', name:'Dr. Sarah Chen', text:'That\'s a great question! Let me think about the best way to explain this...', time: new Date().toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' }) }]), 1500);
    }
  };

  return (
    <div style={{ padding:'28px', display:'grid', gridTemplateColumns:'280px 1fr', gap:20, height:'calc(100vh - 58px)', maxHeight:'calc(100vh - 58px)' }}>
      {/* Mentor list */}
      <div className="card" style={{ overflow:'hidden', display:'flex', flexDirection:'column' }}>
        <div style={{ padding:'14px 16px', borderBottom:'1px solid var(--border)' }}>
          <p style={{ fontWeight:700, fontSize:14, fontFamily:'Syne,sans-serif' }}>Mentors</p>
          <input className="input-field" placeholder="Search..." style={{ padding:'7px 10px', fontSize:13, marginTop:10 }} />
        </div>
        <div style={{ flex:1, overflowY:'auto', padding:'8px' }}>
          {MOCK_INSTRUCTORS.slice(0,4).map((m,i) => (
            <div key={m.id} style={{ padding:'10px 12px', borderRadius:9, cursor:'pointer', background:i===0?'var(--amber-dim)':'transparent', display:'flex', gap:10, alignItems:'center', marginBottom:4 }}>
              <div style={{ position:'relative' }}>
                <div style={{ width:36, height:36, borderRadius:'50%', background: i===0?'rgba(245,158,11,0.18)':'rgba(129,140,248,0.12)', border:`1.5px solid ${i===0?'rgba(245,158,11,0.4)':'rgba(129,140,248,0.3)'}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:700, color:i===0?'var(--amber)':'var(--indigo)', fontFamily:'Syne,sans-serif' }}>{m.avatar}</div>
                {i < 2 && <span style={{ position:'absolute', bottom:0, right:0, width:9, height:9, background:'var(--emerald)', borderRadius:'50%', border:'2px solid var(--bg2)' }} />}
              </div>
              <div>
                <p style={{ fontSize:13, fontWeight:600, color:i===0?'var(--amber)':'var(--text0)' }}>{m.name}</p>
                <p style={{ fontSize:11, color:'var(--text2)' }}>{i<2?'Online':'Offline'}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat window */}
      <div className="card" style={{ display:'flex', flexDirection:'column', overflow:'hidden' }}>
        <div style={{ padding:'14px 18px', borderBottom:'1px solid var(--border)', display:'flex', gap:10, alignItems:'center' }}>
          <div style={{ width:36, height:36, borderRadius:'50%', background:'rgba(245,158,11,0.18)', border:'1.5px solid rgba(245,158,11,0.4)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:700, color:'var(--amber)', fontFamily:'Syne,sans-serif' }}>SC</div>
          <div>
            <p style={{ fontWeight:700, fontSize:14, fontFamily:'Syne,sans-serif' }}>Dr. Sarah Chen</p>
            <p style={{ fontSize:11, color:'var(--emerald)' }}>● Online now</p>
          </div>
        </div>
        <div style={{ flex:1, overflowY:'auto', padding:'18px', display:'flex', flexDirection:'column', gap:14 }}>
          {messages.map((m, i) => {
            const isMe = m.from === (role === 'instructor' ? 'mentor' : 'student');
            return (
              <div key={i} style={{ display:'flex', justifyContent: isMe ? 'flex-end' : 'flex-start', gap:10, alignItems:'flex-end' }}>
                {!isMe && <div style={{ width:28, height:28, borderRadius:'50%', background:'rgba(129,140,248,0.12)', border:'1.5px solid rgba(129,140,248,0.3)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:10, fontWeight:700, color:'var(--indigo)', flexShrink:0, fontFamily:'Syne,sans-serif' }}>{m.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>}
                <div style={{ maxWidth:'68%', background: isMe ? 'var(--amber)' : 'var(--bg3)', borderRadius: isMe ? '14px 14px 4px 14px' : '14px 14px 14px 4px', padding:'10px 14px' }}>
                  {!isMe && <p style={{ fontSize:11, fontWeight:700, color:'var(--indigo)', marginBottom:4 }}>{m.name}</p>}
                  <p style={{ fontSize:13.5, color: isMe ? '#0a0a0a' : 'var(--text0)', lineHeight:1.5 }}>{m.text}</p>
                  <p style={{ fontSize:10, color: isMe ? 'rgba(10,10,10,0.5)' : 'var(--text2)', marginTop:4, textAlign: isMe ? 'right' : 'left' }}>{m.time}</p>
                </div>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>
        <div style={{ padding:'14px 18px', borderTop:'1px solid var(--border)', display:'flex', gap:10 }}>
          <input className="input-field" placeholder="Type a message..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key==='Enter' && send()} style={{ flex:1, padding:'10px 14px' }} />
          <button className="btn-primary" style={{ padding:'10px 20px' }} onClick={send}>Send →</button>
        </div>
      </div>
    </div>
  );
};

// ── ContactSupport ────────────────────────────────────────────────────────────
export const ContactSupport = () => {
  const [form,      setForm]      = useState({ subject:'', category:'general', message:'' });
  const [submitted, setSubmitted] = useState(false);
  const set = k => e => setForm(p => ({...p,[k]:e.target.value}));

  return (
    <div style={{ padding:'28px 28px 48px', maxWidth:680 }}>
      <SectionHeader title="Contact Support" sub="We typically respond within 2 hours" />

      {submitted ? (
        <div className="card fade-in" style={{ padding:40, textAlign:'center' }}>
          <div style={{ fontSize:56, marginBottom:16 }}>✅</div>
          <h3 style={{ fontSize:22, fontWeight:700, marginBottom:8, fontFamily:'Syne,sans-serif' }}>Ticket Submitted!</h3>
          <p style={{ color:'var(--text1)', marginBottom:24 }}>
            Your ticket #{Math.floor(Math.random()*9000)+1000} has been received. We'll respond within 2 hours.
          </p>
          <button className="btn-ghost" style={{ padding:'10px 24px' }} onClick={() => setSubmitted(false)}>Submit Another</button>
        </div>
      ) : (
        <div className="card fade-up" style={{ padding:28 }}>
          <div style={{ marginBottom:16 }}>
            <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text1)', marginBottom:6 }}>Category</label>
            <select className="input-field" value={form.category} onChange={set('category')} style={{ padding:'11px 14px', appearance:'none', cursor:'pointer' }}>
              {[['general','General Inquiry'],['billing','Billing & Payment'],['technical','Technical Issue'],['course','Course Content'],['account','Account Issue']].map(([v,l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </div>
          <div style={{ marginBottom:16 }}>
            <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text1)', marginBottom:6 }}>Subject</label>
            <input className="input-field" placeholder="Brief description of your issue" value={form.subject} onChange={set('subject')} style={{ padding:'11px 14px' }} />
          </div>
          <Textarea label="Message" placeholder="Describe your issue in detail..." value={form.message} onChange={set('message')} rows={6} />
          <div style={{ display:'flex', gap:12, alignItems:'center' }}>
            <button className="btn-primary" style={{ padding:'11px 28px' }} onClick={() => form.subject && form.message && setSubmitted(true)}>Submit Ticket</button>
            <p style={{ fontSize:12, color:'var(--text2)' }}>Avg. response: 1.8 hours</p>
          </div>
        </div>
      )}

      <div style={{ marginTop:28 }}>
        <h3 style={{ fontSize:17, fontWeight:700, marginBottom:14, fontFamily:'Syne,sans-serif' }}>Common Questions</h3>
        {[
          ['How do I reset my password?','Go to the login page and click "Forgot password". You\'ll receive an email with reset instructions.'],
          ['Can I get a refund?','Yes, we offer a 30-day money-back guarantee for all courses.'],
          ['How do certificates work?','Complete all modules and pass the final exam with 70%+ to earn your certificate.'],
        ].map(([q,a]) => (
          <div key={q} className="card" style={{ padding:16, marginBottom:10 }}>
            <p style={{ fontSize:14, fontWeight:600, color:'var(--text0)', marginBottom:6 }}>❓ {q}</p>
            <p style={{ fontSize:13, color:'var(--text1)' }}>{a}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeedbackPage;
