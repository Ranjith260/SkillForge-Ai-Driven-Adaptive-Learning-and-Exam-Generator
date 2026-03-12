import { useState } from 'react';
import CourseCard from '../../components/common/CourseCard';
import { EmptyState } from '../../components/common/UIElements';

const BrowseCourses = ({ courses, setCourses, setPage }) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [toast,  setToast]  = useState(null);

  const categories = ['All', ...new Set(courses.map(c => c.category))];

  const filtered = courses.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) ||
                        c.instructor.toLowerCase().includes(search.toLowerCase());
    const matchCat = filter === 'All' || c.category === filter;
    return matchSearch && matchCat;
  });

  const enroll = (course) => {
    setCourses(prev => prev.map(c => c.id === course.id ? { ...c, enrolled:true, progress:0 } : c));
    setToast(`Enrolled in "${course.title}"! 🎉`);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div style={{ padding:'28px 28px 48px' }}>
      {/* Toast */}
      {toast && (
        <div className="fade-in" style={{ position:'fixed', bottom:24, right:24, background:'var(--amber)', color:'#0a0a0a', padding:'12px 20px', borderRadius:10, fontWeight:600, zIndex:100, fontSize:14 }}>
          {toast}
        </div>
      )}

      {/* Header + Filters */}
      <div style={{ marginBottom:24 }}>
        <h2 className="fade-up" style={{ fontSize:24, fontWeight:700, marginBottom:16, fontFamily:'Syne,sans-serif' }}>Browse Courses</h2>
        <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
          <div style={{ flex:1, minWidth:220 }}>
            <input
              className="input-field"
              placeholder="🔍  Search courses, instructors..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ padding:'10px 14px' }}
            />
          </div>
          <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={filter === cat ? 'btn-primary' : 'btn-ghost'}
                style={{ padding:'8px 14px', fontSize:13 }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0
        ? <EmptyState icon="🔍" title="No courses found" sub="Try adjusting your search or filters" />
        : (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:18 }}>
            {filtered.map(c => (
              <CourseCard key={c.id} course={c} onView={() => {}} onEnroll={enroll} showProgress={false} />
            ))}
          </div>
        )
      }
    </div>
  );
};

export default BrowseCourses;
