import { useState } from 'react';
import { StatCard, SectionHeader, Badge, ProgressBar, Avatar, EmptyState } from '../../components/common/UIElements';
import { Input, Select } from '../../components/common/FormElements';
import { MOCK_STUDENTS, MOCK_INSTRUCTORS, MOCK_COURSES, MOCK_LOGS } from '../../data/mockData';

// ── AdminDashboard ────────────────────────────────────────────────────────────
export const AdminDashboard = ({ setPage }) => (
  <div style={{ padding:'28px 28px 48px' }}>
    <div className="fade-up" style={{ background:'linear-gradient(135deg,rgba(248,113,113,0.08),rgba(129,140,248,0.06))', border:'1px solid rgba(248,113,113,0.15)', borderRadius:16, padding:'24px 28px', marginBottom:28 }}>
      <p style={{ fontSize:13, color:'var(--rose)', fontWeight:600, marginBottom:4 }}>🔐 Admin Control Center</p>
      <h2 style={{ fontSize:26, fontWeight:800, fontFamily:'Syne,sans-serif' }}>Platform Overview</h2>
      <p style={{ fontSize:14, color:'var(--text1)', marginTop:6 }}>2 instructor applications pending · 1 course flagged for review</p>
    </div>

    <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:14, marginBottom:28 }}>
      <StatCard icon="👥" label="Total Users"      value="52,341" sub="+1.2k this week"     color="#818cf8" delay="delay-1" />
      <StatCard icon="🎓" label="Active Instructors" value="84"  sub="5 pending"            color="#34d399" delay="delay-2" />
      <StatCard icon="📚" label="Total Courses"    value="203"   sub="8 pending review"     color="#f59e0b" delay="delay-3" />
      <StatCard icon="💰" label="Revenue MTD"      value="$84.2K" sub="+22% vs last month"  color="#f87171" delay="delay-4" />
    </div>

    <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:16, marginBottom:24 }}>
      <div className="card fade-up" style={{ padding:22 }}>
        <h3 style={{ fontSize:16, fontWeight:700, marginBottom:18, fontFamily:'Syne,sans-serif' }}>Platform Activity (Last 7 Days)</h3>
        {[['New Enrollments','1,432',82,'var(--amber)'],['Active Sessions','8,901',94,'var(--emerald)'],['Quiz Completions','3,211',67,'var(--indigo)'],['Support Tickets','42',23,'var(--rose)']].map(([label,val,pct,color]) => (
          <div key={label} style={{ marginBottom:14 }}>
            <div style={{ display:'flex', justifyContent:'space-between', fontSize:13, marginBottom:6 }}>
              <span style={{ color:'var(--text1)' }}>{label}</span>
              <span style={{ fontWeight:700, color:'var(--text0)' }}>{val} <span style={{ color, fontWeight:600 }}>↑{pct}%</span></span>
            </div>
            <ProgressBar value={pct} height={5} color={color} />
          </div>
        ))}
      </div>
      <div className="card fade-up delay-1" style={{ padding:22 }}>
        <h3 style={{ fontSize:16, fontWeight:700, marginBottom:18, fontFamily:'Syne,sans-serif' }}>System Health</h3>
        {[['API Response','98ms','var(--emerald)'],['Uptime','99.98%','var(--emerald)'],['DB Load','34%','var(--amber)'],['Storage','61%','var(--amber)'],['CDN','Online','var(--emerald)']].map(([k,v,c]) => (
          <div key={k} style={{ display:'flex', justifyContent:'space-between', padding:'9px 0', borderBottom:'1px solid var(--border)', fontSize:13 }}>
            <span style={{ color:'var(--text1)' }}>{k}</span>
            <span style={{ color:c, fontWeight:600 }}>{v}</span>
          </div>
        ))}
      </div>
    </div>

    <div className="card fade-up" style={{ padding:22 }}>
      <SectionHeader title="Pending Actions" sub="Require your attention" />
      {[['🎓','Instructor Application: Jake Morrison','Review & Approve','a-instructors','amber'],['📚',"New Course Pending: 'DevOps for Beginners'",'Review Course','a-courses','amber'],['🚨','User Reported: Content violation in comment','Investigate','a-logs','red']].map(([icon,text,action,p,variant]) => (
        <div key={text} style={{ display:'flex', gap:14, alignItems:'center', padding:'12px 16px', background:'var(--bg1)', borderRadius:10, marginBottom:10 }}>
          <span style={{ fontSize:22 }}>{icon}</span>
          <p style={{ flex:1, fontSize:13, color:'var(--text0)' }}>{text}</p>
          <button className="btn-ghost" style={{ padding:'7px 14px', fontSize:12, flexShrink:0 }} onClick={() => setPage(p)}>{action} →</button>
        </div>
      ))}
    </div>
  </div>
);

// ── UserManagement ────────────────────────────────────────────────────────────
export const UserManagement = () => {
  const [search, setSearch] = useState('');
  const [users,  setUsers]  = useState(MOCK_STUDENTS);

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const toggleStatus = (id) => setUsers(p => p.map(u => u.id===id ? {...u, status: u.status==='active'?'suspended':'active'} : u));

  return (
    <div style={{ padding:'28px 28px 48px' }}>
      <SectionHeader title="User Management" sub={`${users.length} students registered`} action={<button className="btn-primary" style={{ padding:'9px 18px', fontSize:13 }}>+ Invite User</button>} />
      <div className="card fade-up" style={{ overflow:'hidden' }}>
        <div style={{ padding:'14px 16px', borderBottom:'1px solid var(--border)', display:'flex', gap:12, flexWrap:'wrap' }}>
          <input className="input-field" placeholder="🔍 Search users..." value={search} onChange={e=>setSearch(e.target.value)} style={{ padding:'8px 12px', maxWidth:280 }} />
        </div>
        <div style={{ overflowX:'auto' }}>
          <table className="data-table">
            <thead><tr><th>Student</th><th>Email</th><th>Enrolled</th><th>Progress</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id}>
                  <td><div style={{ display:'flex', gap:10, alignItems:'center' }}><Avatar initials={u.avatar} size={30} /><span style={{ fontWeight:600, color:'var(--text0)' }}>{u.name}</span></div></td>
                  <td>{u.email}</td>
                  <td><span style={{ color:'var(--amber)', fontWeight:600 }}>{u.enrolled}</span></td>
                  <td><div style={{ display:'flex', gap:8, alignItems:'center', minWidth:100 }}><div style={{ flex:1 }}><ProgressBar value={u.progress} height={5} /></div><span style={{ fontSize:11, color:'var(--amber)', flexShrink:0 }}>{u.progress}%</span></div></td>
                  <td><Badge variant={u.status==='active'?'green':u.status==='inactive'?'default':'red'}>{u.status}</Badge></td>
                  <td style={{ fontSize:12 }}>{u.joined}</td>
                  <td>
                    <div style={{ display:'flex', gap:6 }}>
                      <button className="btn-ghost" style={{ padding:'5px 10px', fontSize:11 }}>View</button>
                      <button onClick={() => toggleStatus(u.id)} className={u.status==='active'?'btn-danger':'btn-ghost'} style={{ padding:'5px 10px', fontSize:11 }}>{u.status==='active'?'Suspend':'Restore'}</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ── InstructorManagement ──────────────────────────────────────────────────────
export const InstructorManagement = () => {
  const [instructors, setInstructors] = useState(MOCK_INSTRUCTORS);
  const approve = (id) => setInstructors(p => p.map(i => i.id===id ? {...i,status:'approved'} : i));
  const reject  = (id) => setInstructors(p => p.filter(i => i.id!==id));

  return (
    <div style={{ padding:'28px 28px 48px' }}>
      <SectionHeader title="Instructor Management" sub={`${instructors.filter(i=>i.status==='approved').length} approved · ${instructors.filter(i=>i.status==='pending').length} pending`} />
      <div className="card fade-up" style={{ overflow:'hidden' }}>
        <div style={{ overflowX:'auto' }}>
          <table className="data-table">
            <thead><tr><th>Instructor</th><th>Courses</th><th>Students</th><th>Rating</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead>
            <tbody>
              {instructors.map(ins => (
                <tr key={ins.id}>
                  <td>
                    <div style={{ display:'flex', gap:10, alignItems:'center' }}>
                      <Avatar initials={ins.avatar} size={30} color="#34d399" />
                      <div>
                        <p style={{ fontWeight:600, color:'var(--text0)', fontSize:13 }}>{ins.name}</p>
                        <p style={{ fontSize:11, color:'var(--text2)' }}>{ins.email}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ color:'var(--amber)', fontWeight:600 }}>{ins.courses}</td>
                  <td>{ins.students.toLocaleString()}</td>
                  <td>⭐ {ins.rating}</td>
                  <td><Badge variant={ins.status==='approved'?'green':'amber'}>{ins.status}</Badge></td>
                  <td style={{ fontSize:12 }}>{ins.joined}</td>
                  <td>
                    <div style={{ display:'flex', gap:6 }}>
                      {ins.status === 'pending' ? (
                        <>
                          <button className="btn-primary" style={{ padding:'5px 12px', fontSize:11 }} onClick={() => approve(ins.id)}>Approve</button>
                          <button className="btn-danger"  style={{ padding:'5px 10px', fontSize:11 }} onClick={() => reject(ins.id)}>Reject</button>
                        </>
                      ) : (
                        <>
                          <button className="btn-ghost"  style={{ padding:'5px 10px', fontSize:11 }}>View</button>
                          <button className="btn-danger" style={{ padding:'5px 10px', fontSize:11 }}>Suspend</button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ── CourseManagement ──────────────────────────────────────────────────────────
export const CourseManagement = () => {
  const [courses, setCourses] = useState(MOCK_COURSES.map((c,i) => ({...c, status: i<5?'published':i<7?'pending':'draft'})));
  const approve = (id) => setCourses(p => p.map(c => c.id===id ? {...c,status:'published'} : c));
  const reject  = (id) => setCourses(p => p.map(c => c.id===id ? {...c,status:'rejected'}  : c));

  return (
    <div style={{ padding:'28px 28px 48px' }}>
      <SectionHeader title="Course Management" sub={`${courses.filter(c=>c.status==='pending').length} courses pending review`} />
      <div className="card fade-up" style={{ overflow:'hidden' }}>
        <div style={{ overflowX:'auto' }}>
          <table className="data-table">
            <thead><tr><th>Course</th><th>Instructor</th><th>Category</th><th>Students</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {courses.map(c => (
                <tr key={c.id}>
                  <td>
                    <div style={{ display:'flex', gap:10, alignItems:'center' }}>
                      <span style={{ fontSize:22 }}>{c.emoji}</span>
                      <div>
                        <p style={{ fontWeight:600, color:'var(--text0)', fontSize:13, maxWidth:180, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{c.title}</p>
                        <p style={{ fontSize:11, color:'var(--text2)' }}>{c.modules} modules</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize:13 }}>{c.instructor}</td>
                  <td><Badge variant="indigo">{c.category}</Badge></td>
                  <td style={{ color:'var(--amber)', fontWeight:600 }}>{c.students.toLocaleString()}</td>
                  <td style={{ fontWeight:700, fontFamily:'Syne,sans-serif' }}>${c.price}</td>
                  <td><Badge variant={c.status==='published'?'green':c.status==='pending'?'amber':'red'}>{c.status}</Badge></td>
                  <td>
                    <div style={{ display:'flex', gap:6 }}>
                      {c.status === 'pending' && <>
                        <button className="btn-primary" style={{ padding:'5px 12px', fontSize:11 }} onClick={() => approve(c.id)}>Approve</button>
                        <button className="btn-danger"  style={{ padding:'5px 10px', fontSize:11 }} onClick={() => reject(c.id)}>Reject</button>
                      </>}
                      {c.status === 'published' && <>
                        <button className="btn-ghost"  style={{ padding:'5px 10px', fontSize:11 }}>View</button>
                        <button className="btn-danger" style={{ padding:'5px 10px', fontSize:11 }}>Unpublish</button>
                      </>}
                      {c.status !== 'pending' && c.status !== 'published' && (
                        <button className="btn-ghost" style={{ padding:'5px 10px', fontSize:11 }}>Review</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ── ActivityLogs ──────────────────────────────────────────────────────────────
export const ActivityLogs = () => {
  const typeColor = { login:'var(--indigo)', enroll:'var(--emerald)', create:'var(--amber)', quiz:'var(--amber)', upload:'var(--amber)', approve:'var(--emerald)', feedback:'var(--emerald)' };
  const typeBg    = { login:'var(--indigo-dim)', enroll:'rgba(52,211,153,0.1)', create:'var(--amber-dim)', quiz:'var(--amber-dim)', upload:'var(--amber-dim)', approve:'rgba(52,211,153,0.1)', feedback:'rgba(52,211,153,0.1)' };

  return (
    <div style={{ padding:'28px 28px 48px' }}>
      <SectionHeader title="Activity Logs" sub="Real-time platform event log" action={<button className="btn-ghost" style={{ padding:'7px 14px', fontSize:13 }}>Export CSV</button>} />
      <div className="card fade-up" style={{ overflow:'hidden' }}>
        <div style={{ padding:'14px 16px', borderBottom:'1px solid var(--border)', display:'flex', gap:10 }}>
          <input className="input-field" placeholder="🔍 Filter logs..." style={{ padding:'7px 12px', maxWidth:250 }} />
        </div>
        <div style={{ overflowX:'auto' }}>
          <table className="data-table">
            <thead><tr><th>Event</th><th>User</th><th>Role</th><th>Action</th><th>IP Address</th><th>Time</th></tr></thead>
            <tbody>
              {MOCK_LOGS.map(log => (
                <tr key={log.id}>
                  <td><span style={{ display:'inline-block', padding:'2px 10px', borderRadius:6, background:typeBg[log.type], color:typeColor[log.type], fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.04em' }}>{log.type}</span></td>
                  <td style={{ fontSize:13, color:'var(--text0)' }}>{log.user}</td>
                  <td><Badge variant={log.role==='Admin'?'red':log.role==='Instructor'?'green':'indigo'}>{log.role}</Badge></td>
                  <td style={{ fontSize:13, maxWidth:260 }}>{log.action}</td>
                  <td style={{ fontSize:12, fontFamily:'monospace', color:'var(--text2)' }}>{log.ip}</td>
                  <td style={{ fontSize:12, color:'var(--text2)' }}>{log.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ── ControlPanel ──────────────────────────────────────────────────────────────
export const ControlPanel = () => {
  const [settings, setSettings] = useState({ maintenance:false, registration:true, emailVerify:true, autoApprove:false, maxStudents:500, maxUpload:2048 });
  const [saved,    setSaved]    = useState(false);
  const toggle = (k) => setSettings(p => ({...p,[k]:!p[k]}));

  const Toggle = ({ value, onChange }) => (
    <div onClick={onChange} style={{ width:44, height:24, borderRadius:99, background:value?'var(--amber)':'var(--bg3)', cursor:'pointer', position:'relative', transition:'background 0.2s', flexShrink:0 }}>
      <div style={{ position:'absolute', top:3, left:value?22:3, width:18, height:18, borderRadius:'50%', background:'white', transition:'left 0.2s', boxShadow:'0 1px 4px rgba(0,0,0,0.3)' }} />
    </div>
  );

  return (
    <div style={{ padding:'28px 28px 48px', maxWidth:800 }}>
      <SectionHeader title="Control Panel" sub="Platform-wide configuration and settings" />

      <div className="card fade-up" style={{ padding:24, marginBottom:16, border:'1px solid rgba(248,113,113,0.2)' }}>
        <h3 style={{ fontSize:15, fontWeight:700, color:'var(--rose)', marginBottom:16, fontFamily:'Syne,sans-serif' }}>⚠️ Critical Settings</h3>
        {[['Maintenance Mode','Put platform into maintenance mode. All users will see a maintenance page.','maintenance'],['New Registrations','Allow new users to register on the platform.','registration']].map(([title,desc,key]) => (
          <div key={key} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'14px 0', borderBottom:'1px solid var(--border)' }}>
            <div><p style={{ fontSize:14, fontWeight:600, color:'var(--text0)', marginBottom:3 }}>{title}</p><p style={{ fontSize:12, color:'var(--text1)' }}>{desc}</p></div>
            <Toggle value={settings[key]} onChange={() => toggle(key)} />
          </div>
        ))}
      </div>

      <div className="card fade-up delay-1" style={{ padding:24, marginBottom:16 }}>
        <h3 style={{ fontSize:15, fontWeight:700, marginBottom:16, fontFamily:'Syne,sans-serif' }}>General Settings</h3>
        {[['Email Verification Required','New users must verify their email before accessing courses.','emailVerify'],['Auto-approve Instructor Applications','Automatically approve instructor registrations without manual review.','autoApprove']].map(([title,desc,key]) => (
          <div key={key} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'14px 0', borderBottom:'1px solid var(--border)' }}>
            <div><p style={{ fontSize:14, fontWeight:600, color:'var(--text0)', marginBottom:3 }}>{title}</p><p style={{ fontSize:12, color:'var(--text1)' }}>{desc}</p></div>
            <Toggle value={settings[key]} onChange={() => toggle(key)} />
          </div>
        ))}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginTop:14 }}>
          <Input label="Max Students per Course" type="number" value={String(settings.maxStudents)} onChange={e=>setSettings(p=>({...p,maxStudents:e.target.value}))} />
          <Input label="Max Upload Size (MB)"    type="number" value={String(settings.maxUpload)}   onChange={e=>setSettings(p=>({...p,maxUpload:e.target.value}))} />
        </div>
      </div>

      <div className="card fade-up delay-2" style={{ padding:24, marginBottom:16, border:'1px solid rgba(248,113,113,0.15)' }}>
        <h3 style={{ fontSize:15, fontWeight:700, color:'var(--rose)', marginBottom:16, fontFamily:'Syne,sans-serif' }}>🗑️ Danger Zone</h3>
        {[['Clear All Cache','Force refresh all cached content','Clear Cache'],['Reset Platform Analytics','Erase all analytics data. This is irreversible.','Reset Analytics'],['Export All Data','Export complete platform data as JSON backup.','Export Data']].map(([t,d,a]) => (
          <div key={t} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px 14px', background:'rgba(248,113,113,0.04)', borderRadius:9, border:'1px solid rgba(248,113,113,0.1)', marginBottom:10 }}>
            <div><p style={{ fontSize:13, fontWeight:600, color:'var(--text0)' }}>{t}</p><p style={{ fontSize:12, color:'var(--text1)' }}>{d}</p></div>
            <button className="btn-danger" style={{ padding:'7px 16px', fontSize:12, flexShrink:0 }}>{a}</button>
          </div>
        ))}
      </div>

      <div style={{ display:'flex', gap:10 }}>
        {saved
          ? <div style={{ background:'rgba(52,211,153,0.1)', border:'1px solid rgba(52,211,153,0.2)', borderRadius:9, padding:'12px 20px', color:'var(--emerald)', fontWeight:600, fontSize:14 }}>✅ Settings saved successfully!</div>
          : <button className="btn-primary" style={{ padding:'12px 28px', fontSize:15 }} onClick={() => setSaved(true)}>Save All Settings</button>
        }
        <button className="btn-ghost" style={{ padding:'12px 20px' }}>Reset to Defaults</button>
      </div>
    </div>
  );
};

export default AdminDashboard;
