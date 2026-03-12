import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PAGE_TITLES } from './data/mockData';
import { MOCK_COURSES } from './data/mockData';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// Layout
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import BrowseCourses from './pages/student/BrowseCourses';
import EnrolledCourses from './pages/student/EnrolledCourses';
import VideoLearning from './pages/student/VideoLearning';
import QuizPage from './pages/student/QuizPage';
import FeedbackPage from './pages/student/FeedbackPage';
import MentorSupport from './pages/student/MentorSupport';
import ContactSupport from './pages/student/ContactSupport';

// Instructor Pages
import InstructorDashboard from './pages/instructor/InstructorDashboard';
import CreateCourse from './pages/instructor/CreateCourse';
import ManageCourses from './pages/instructor/ManageCourses';
import UploadMaterials from './pages/instructor/UploadMaterials';
import CreateQuiz from './pages/instructor/CreateQuiz';
import CreateExam from './pages/instructor/CreateExam';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import InstructorManagement from './pages/admin/InstructorManagement';
import CourseManagement from './pages/admin/CourseManagement';
import ActivityLogs from './pages/admin/ActivityLogs';
import ControlPanel from './pages/admin/ControlPanel';

// ── Page renderer ───────────────────────────────────────────────────────────
const PAGE_MAP = {
  's-dashboard':  (props) => <StudentDashboard    {...props} />,
  's-browse':     (props) => <BrowseCourses       {...props} />,
  's-enrolled':   (props) => <EnrolledCourses     {...props} />,
  's-video':      (props) => <VideoLearning       {...props} />,
  's-quiz':       ()      => <QuizPage />,
  's-feedback':   (props) => <FeedbackPage        {...props} />,
  's-mentor':     ()      => <MentorSupport role="student" />,
  's-support':    ()      => <ContactSupport />,
  'i-dashboard':  (props) => <InstructorDashboard {...props} />,
  'i-create':     ()      => <CreateCourse />,
  'i-manage':     (props) => <ManageCourses       {...props} />,
  'i-upload':     ()      => <UploadMaterials />,
  'i-quiz':       ()      => <CreateQuiz />,
  'i-exam':       ()      => <CreateExam />,
  'i-mentor':     ()      => <MentorSupport role="instructor" />,
  'a-dashboard':  (props) => <AdminDashboard      {...props} />,
  'a-users':      ()      => <UserManagement />,
  'a-instructors':()      => <InstructorManagement />,
  'a-courses':    ()      => <CourseManagement />,
  'a-logs':       ()      => <ActivityLogs />,
  'a-control':    ()      => <ControlPanel />,
};

const DEFAULT_PAGE = { student:'s-dashboard', instructor:'i-dashboard', admin:'a-dashboard' };

// ── Inner app (has access to AuthContext) ────────────────────────────────────
function AppInner() {
  const { user, logout, restoreSession } = useAuth();
  const [route,   setRoute]   = useState('landing');
  const [page,    setPage]    = useState('');
  const [sidebar, setSidebar] = useState(true);
  const [courses, setCourses] = useState(MOCK_COURSES);

  // Restore session on first render
  useEffect(() => { restoreSession(); }, []);

  // If a stored session exists, jump straight to app
  useEffect(() => {
    if (user && route === 'landing') {
      setPage(DEFAULT_PAGE[user.role] || 's-dashboard');
      setRoute('app');
    }
  }, [user]);

  const handleLogin    = (userData) => { setPage(DEFAULT_PAGE[userData.role]); setRoute('app'); };
  const handleRegister = (userData) => handleLogin(userData);
  const handleLogout   = () => { logout(); setRoute('landing'); setPage(''); };
  const navigate       = (dest) => setRoute(dest);
  const toggleSidebar  = () => setSidebar(p => !p);

  const renderCurrentPage = () => {
    const renderer = PAGE_MAP[page];
    if (!renderer || !user) return null;
    return renderer({ user, courses, setCourses, setPage });
  };

  if (route === 'landing')  return <LandingPage  onNavigate={navigate} />;
  if (route === 'login')    return <LoginPage     onLogin={handleLogin}       onNavigate={navigate} />;
  if (route === 'register') return <RegisterPage  onRegister={handleRegister} onNavigate={navigate} />;

  return (
    <div style={{ display:'flex', minHeight:'100vh' }}>
      {!sidebar && (
        <div className="sidebar-overlay" onClick={() => setSidebar(true)} />
      )}
      <Sidebar
        role={user.role}
        currentPage={page}
        setPage={(p) => { setPage(p); if (window.innerWidth < 768) setSidebar(false); }}
        user={user}
        onLogout={handleLogout}
        collapsed={!sidebar}
      />
      <div style={{ flex:1, display:'flex', flexDirection:'column', minWidth:0, overflowX:'hidden' }}>
        <Topbar
          title={PAGE_TITLES[page] || 'SkillForge'}
          onMenuClick={toggleSidebar}
          user={user}
        />
        <main style={{ flex:1, overflowY:'auto' }}>
          {renderCurrentPage()}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  );
}
