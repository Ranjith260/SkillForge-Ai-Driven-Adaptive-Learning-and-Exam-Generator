// ── Courses ────────────────────────────────────────────────────────────────
export const MOCK_COURSES = [
  { id:1,  title:"Full-Stack Web Development",    instructor:"Dr. Sarah Chen",  category:"Development", level:"Beginner",     students:4821, rating:4.9, price:89,  duration:"48h", thumb:"#1e3a5f", emoji:"⚡", modules:12, enrolled:false, progress:0,  description:"Master full-stack development from zero to deployment. Build real projects with React, Node.js, Express, and PostgreSQL.", tags:["React","Node.js","PostgreSQL"] },
  { id:2,  title:"UI/UX Design Masterclass",       instructor:"Alex Rivera",      category:"Design",      level:"Intermediate", students:3204, rating:4.8, price:79,  duration:"32h", thumb:"#3b1f5f", emoji:"🎨", modules:10, enrolled:true,  progress:65, description:"Learn professional UI/UX design from wireframes to high-fidelity prototypes using Figma.", tags:["Figma","Design Systems","Prototyping"] },
  { id:3,  title:"Machine Learning A-Z",           instructor:"Prof. James Liu",  category:"Data Science",level:"Advanced",     students:6102, rating:4.7, price:109, duration:"56h", thumb:"#1a3a1e", emoji:"🤖", modules:15, enrolled:false, progress:0,  description:"Comprehensive machine learning covering supervised, unsupervised, and reinforcement learning.", tags:["Python","TensorFlow","ML"] },
  { id:4,  title:"Cloud Architecture with AWS",    instructor:"Maria Santos",     category:"Cloud",       level:"Intermediate", students:2891, rating:4.6, price:99,  duration:"40h", thumb:"#3a1a1a", emoji:"☁️", modules:11, enrolled:true,  progress:30, description:"Design and deploy scalable cloud architectures on AWS.", tags:["AWS","Docker","Kubernetes"] },
  { id:5,  title:"Python for Data Analysis",       instructor:"Dr. Kim Park",     category:"Data Science",level:"Beginner",     students:5533, rating:4.8, price:69,  duration:"28h", thumb:"#1e3a3a", emoji:"📊", modules:9,  enrolled:false, progress:0,  description:"Analyze data using Python, Pandas, Matplotlib, and Seaborn.", tags:["Python","Pandas","NumPy"] },
  { id:6,  title:"Cybersecurity Fundamentals",     instructor:"Jake Morrison",    category:"Security",    level:"Beginner",     students:1987, rating:4.5, price:85,  duration:"36h", thumb:"#1a1a3a", emoji:"🔐", modules:13, enrolled:false, progress:0,  description:"Understand cybersecurity principles and ethical hacking techniques.", tags:["Security","Networking","Ethical Hacking"] },
  { id:7,  title:"Mobile App Dev with Flutter",    instructor:"Dr. Sarah Chen",   category:"Mobile",      level:"Intermediate", students:3102, rating:4.7, price:94,  duration:"44h", thumb:"#2a1a3a", emoji:"📱", modules:14, enrolled:false, progress:0,  description:"Build beautiful cross-platform mobile apps with Flutter and Dart.", tags:["Flutter","Dart","Firebase"] },
  { id:8,  title:"DevOps & CI/CD Pipelines",       instructor:"Maria Santos",     category:"DevOps",      level:"Advanced",     students:1654, rating:4.6, price:115, duration:"38h", thumb:"#1a2a1a", emoji:"🔧", modules:10, enrolled:false, progress:0,  description:"Automate software delivery with Jenkins, GitLab CI, Docker, and Kubernetes.", tags:["Jenkins","GitLab","Docker"] },
];

// ── Students ───────────────────────────────────────────────────────────────
export const MOCK_STUDENTS = [
  { id:1, name:"Alice Johnson",  email:"alice@example.com",  status:"active",    enrolled:4, joined:"Jan 12, 2025", avatar:"AJ", progress:78 },
  { id:2, name:"Bob Martinez",   email:"bob@example.com",    status:"active",    enrolled:2, joined:"Feb 3, 2025",  avatar:"BM", progress:45 },
  { id:3, name:"Carol White",    email:"carol@example.com",  status:"inactive",  enrolled:1, joined:"Dec 20, 2024", avatar:"CW", progress:12 },
  { id:4, name:"David Kim",      email:"david@example.com",  status:"active",    enrolled:3, joined:"Mar 1, 2025",  avatar:"DK", progress:91 },
  { id:5, name:"Emma Davis",     email:"emma@example.com",   status:"active",    enrolled:5, joined:"Jan 25, 2025", avatar:"ED", progress:62 },
  { id:6, name:"Frank Lee",      email:"frank@example.com",  status:"suspended", enrolled:0, joined:"Nov 15, 2024", avatar:"FL", progress:0  },
];

// ── Instructors ────────────────────────────────────────────────────────────
export const MOCK_INSTRUCTORS = [
  { id:1, name:"Dr. Sarah Chen",  email:"sarah@example.com", courses:3, students:8021, rating:4.9, status:"approved", joined:"Sep 10, 2024", avatar:"SC" },
  { id:2, name:"Alex Rivera",     email:"alex@example.com",  courses:2, students:3204, rating:4.8, status:"approved", joined:"Oct 5, 2024",  avatar:"AR" },
  { id:3, name:"Prof. James Liu", email:"james@example.com", courses:4, students:6102, rating:4.7, status:"approved", joined:"Aug 20, 2024", avatar:"JL" },
  { id:4, name:"Maria Santos",    email:"maria@example.com", courses:2, students:4545, rating:4.6, status:"pending",  joined:"Mar 5, 2025",  avatar:"MS" },
  { id:5, name:"Jake Morrison",   email:"jake@example.com",  courses:1, students:1987, rating:4.5, status:"pending",  joined:"Mar 8, 2025",  avatar:"JM" },
];

// ── Activity Logs ──────────────────────────────────────────────────────────
export const MOCK_LOGS = [
  { id:1, type:"login",    user:"alice@example.com",       role:"Student",    time:"2 min ago",  ip:"192.168.1.1",  action:"User logged in" },
  { id:2, type:"enroll",   user:"bob@example.com",         role:"Student",    time:"15 min ago", ip:"10.0.0.5",     action:"Enrolled in 'Machine Learning A-Z'" },
  { id:3, type:"create",   user:"sarah@example.com",       role:"Instructor", time:"1 hr ago",   ip:"172.16.0.3",   action:"Created new course: 'Flutter Masterclass'" },
  { id:4, type:"quiz",     user:"carol@example.com",       role:"Student",    time:"2 hr ago",   ip:"192.168.2.10", action:"Completed Quiz #3 with 85% score" },
  { id:5, type:"upload",   user:"james@example.com",       role:"Instructor", time:"3 hr ago",   ip:"10.10.0.2",    action:"Uploaded 5 lecture videos" },
  { id:6, type:"approve",  user:"admin@skillforge.io",     role:"Admin",      time:"5 hr ago",   ip:"127.0.0.1",    action:"Approved course: 'Cybersecurity Fundamentals'" },
  { id:7, type:"login",    user:"david@example.com",       role:"Student",    time:"6 hr ago",   ip:"192.168.3.4",  action:"User logged in" },
  { id:8, type:"feedback", user:"emma@example.com",        role:"Student",    time:"8 hr ago",   ip:"10.1.0.8",     action:"Submitted 5-star feedback for UI/UX Masterclass" },
];

// ── Quiz Questions ─────────────────────────────────────────────────────────
export const QUIZ_QUESTIONS = [
  { id:1, question:"What does HTML stand for?",                                    options:["HyperText Markup Language","High Transfer Markup Language","HyperText Model Language","Home Tool Markup Language"], correct:0 },
  { id:2, question:"Which CSS property controls text size?",                       options:["font-weight","text-size","font-size","letter-spacing"],                                                            correct:2 },
  { id:3, question:"What is the correct way to declare a JavaScript variable?",   options:["variable x = 5","var x = 5","int x = 5","x := 5"],                                                                correct:1 },
  { id:4, question:"Which hook is used for side effects in React?",               options:["useState","useCallback","useEffect","useMemo"],                                                                    correct:2 },
  { id:5, question:"What does REST stand for?",                                    options:["Representational State Transfer","Remote Endpoint Service Technology","Reliable State Transfer","Real-time Event Streaming Tool"], correct:0 },
];

// ── Mentor Messages ────────────────────────────────────────────────────────
export const MENTOR_MESSAGES = [
  { from:"student", name:"You",             text:"Hi! I'm struggling with understanding React's useEffect hook.", time:"10:02 AM" },
  { from:"mentor",  name:"Dr. Sarah Chen",  text:"Happy to help! The useEffect hook runs side effects after renders. It replaces componentDidMount, componentDidUpdate, and componentWillUnmount from class components.", time:"10:05 AM" },
  { from:"student", name:"You",             text:"What exactly counts as a 'side effect'?", time:"10:06 AM" },
  { from:"mentor",  name:"Dr. Sarah Chen",  text:"Great question! Side effects include: fetching data from an API, directly updating the DOM, setting up subscriptions or timers, or logging. Anything that interacts with the outside world beyond rendering UI.", time:"10:09 AM" },
  { from:"student", name:"You",             text:"That makes sense! What about the dependency array?", time:"10:11 AM" },
  { from:"mentor",  name:"Dr. Sarah Chen",  text:"The dependency array controls when the effect re-runs. Empty array [] = run once on mount. No array = run after every render. [var1, var2] = run when those values change. Always include all variables used inside the effect!", time:"10:13 AM" },
];

// ── Page Title Map ─────────────────────────────────────────────────────────
export const PAGE_TITLES = {
  's-dashboard': 'Dashboard',        's-browse':   'Browse Courses',   's-enrolled': 'My Courses',
  's-video':     'Video Learning',   's-quiz':     'Quizzes & Exams',  's-feedback': 'Feedback',
  's-mentor':    'Mentor Support',   's-support':  'Contact Support',
  'i-dashboard': 'Dashboard',        'i-create':   'Create Course',    'i-manage':   'Manage Courses',
  'i-upload':    'Upload Materials', 'i-quiz':     'Create Quiz',       'i-exam':     'Create Exam',
  'i-mentor':    'Mentor Support',
  'a-dashboard': 'Dashboard',        'a-users':    'User Management',  'a-instructors': 'Instructors',
  'a-courses':   'Course Management','a-logs':     'Activity Logs',    'a-control':  'Control Panel',
};

// ── Sidebar Nav Config ─────────────────────────────────────────────────────
export const SIDEBAR_ITEMS = {
  student: [
    { icon:'⚡', label:'Dashboard',      page:'s-dashboard' },
    { icon:'🔍', label:'Browse Courses', page:'s-browse' },
    { icon:'📚', label:'My Courses',     page:'s-enrolled' },
    { icon:'🎬', label:'Video Learning', page:'s-video' },
    { icon:'📝', label:'Quizzes & Exams',page:'s-quiz' },
    { icon:'⭐', label:'Feedback',        page:'s-feedback' },
    { icon:'💬', label:'Mentor Support', page:'s-mentor' },
    { icon:'🎧', label:'Contact Support',page:'s-support' },
  ],
  instructor: [
    { icon:'⚡', label:'Dashboard',        page:'i-dashboard' },
    { icon:'➕', label:'Create Course',    page:'i-create' },
    { icon:'📋', label:'Manage Courses',   page:'i-manage' },
    { icon:'📁', label:'Upload Materials', page:'i-upload' },
    { icon:'❓', label:'Create Quiz',      page:'i-quiz' },
    { icon:'📝', label:'Create Exam',      page:'i-exam' },
    { icon:'💬', label:'Mentor Support',   page:'i-mentor' },
  ],
  admin: [
    { icon:'⚡', label:'Dashboard',         page:'a-dashboard' },
    { icon:'👥', label:'User Management',   page:'a-users' },
    { icon:'🎓', label:'Instructors',        page:'a-instructors' },
    { icon:'📚', label:'Course Management', page:'a-courses' },
    { icon:'📊', label:'Activity Logs',     page:'a-logs' },
    { icon:'⚙️', label:'Control Panel',     page:'a-control' },
  ],
};
