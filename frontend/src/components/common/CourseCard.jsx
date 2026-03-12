import { Badge, ProgressBar } from './UIElements';

const CourseCard = ({ course, onView, onEnroll, showProgress }) => (
  <div className="card card-lift fade-up" style={{ overflow:'hidden', cursor:'pointer' }} onClick={() => onView(course)}>
    {/* Thumbnail */}
    <div
      className="course-thumb"
      style={{ background:`linear-gradient(135deg,${course.thumb}cc,${course.thumb})`, height:160, display:'flex', alignItems:'center', justifyContent:'center' }}
    >
      <span style={{ fontSize:40 }}>{course.emoji}</span>
    </div>

    {/* Body */}
    <div style={{ padding:'16px' }}>
      <div style={{ display:'flex', gap:6, marginBottom:10, flexWrap:'wrap' }}>
        <Badge variant="indigo">{course.category}</Badge>
        <Badge variant={course.level === 'Beginner' ? 'green' : course.level === 'Intermediate' ? 'amber' : 'red'}>
          {course.level}
        </Badge>
      </div>

      <h3 style={{ fontSize:15, fontWeight:700, color:'var(--text0)', marginBottom:6, lineHeight:1.3, fontFamily:'Syne,sans-serif' }}>
        {course.title}
      </h3>
      <p style={{ fontSize:12, color:'var(--text1)', marginBottom:10 }}>by {course.instructor}</p>

      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: showProgress ? 10 : 0 }}>
        <span style={{ color:'var(--amber)', fontSize:13, fontWeight:600 }}>
          ⭐ {course.rating}{' '}
          <span style={{ color:'var(--text2)', fontWeight:400 }}>({course.students.toLocaleString()})</span>
        </span>
        <span style={{ color:'var(--text0)', fontWeight:700, fontSize:14, fontFamily:'Syne,sans-serif' }}>
          ${course.price}
        </span>
      </div>

      {/* Progress (enrolled courses) */}
      {showProgress && course.enrolled && (
        <div>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:11, color:'var(--text1)', marginBottom:4 }}>
            <span>Progress</span>
            <span style={{ color:'var(--amber)' }}>{course.progress}%</span>
          </div>
          <ProgressBar value={course.progress} />
        </div>
      )}

      {/* Enroll button (browse page) */}
      {!course.enrolled && !showProgress && (
        <button
          className="btn-primary"
          style={{ width:'100%', padding:'8px', fontSize:13, marginTop:8 }}
          onClick={(e) => { e.stopPropagation(); onEnroll(course); }}
        >
          Enroll Now
        </button>
      )}
    </div>
  </div>
);

export default CourseCard;
