import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  Routes, Route, NavLink, Link, useLocation, useNavigate
} from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity, ArrowDown, ArrowRight, ArrowUpRight, Award, BarChart3, Bell,
  BookMarked, BookOpen, Bookmark, BrainCircuit, CalendarDays, Check,
  CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, CircleHelp,
  Clock3, Compass, GraduationCap, Home, Layers3, LayoutDashboard, Library,
  ListChecks, LockKeyhole, LogIn, Menu, Moon, Play, Plus, Search, Settings,
  ShieldCheck, Sparkles, Star, Sun, Target, Timer, TrendingUp, Trophy,
  UserRound, Users, X, Zap, ChevronUp, Mail, Eye, EyeOff, Flame
} from "lucide-react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
  BarChart, Bar
} from "recharts";

const ThemeContext = createContext(null);
const useTheme = () => useContext(ThemeContext);
const AuthContext = createContext(null);
const useAuth = () => useContext(AuthContext);

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: .55, ease: [.22, 1, .36, 1] } }
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: .09 } } };

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem("aceprep-theme") || "light");
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("aceprep-theme", theme);
  }, [theme]);
  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}
function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("aceprep-user")) } catch { return null; }
  });
  const login = (name = "Amara") => {
    const next = { name, email: "student@aceprep.ng" };
    setUser(next); localStorage.setItem("aceprep-user", JSON.stringify(next));
  };
  const logout = () => { setUser(null); localStorage.removeItem("aceprep-user"); };
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}
function ScrollManager() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [pathname]);
  return null;
}
function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 420);
    window.addEventListener("scroll", fn); return () => window.removeEventListener("scroll", fn);
  }, []);
  return <AnimatePresence>{visible && <motion.button initial={{ opacity: 0, y: 15, scale: .8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 15 }} className="back-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><ChevronUp size={19}/></motion.button>}</AnimatePresence>;
}
function ThemeSwitch({ compact = false }) {
  const { theme, setTheme } = useTheme();
  return <button className={`theme-switch ${compact ? "compact" : ""}`} onClick={() => setTheme(theme === "light" ? "dark" : "light")} aria-label="Toggle light and dark theme">
    {theme === "light" ? <Moon size={17}/> : <Sun size={17}/>}<span>{compact ? "" : theme === "light" ? "Dark mode" : "Light mode"}</span>
  </button>;
}
function Brand({ light = false }) {
  return <Link to="/" className={`brand ${light ? "brand-light" : ""}`}><span className="brand-mark"><GraduationCap size={21}/></span><span>Ace<span>Prep</span></span></Link>;
}
function Button({ children, to, variant = "primary", className = "", onClick, type = "button" }) {
  const cls = `btn btn-${variant} ${className}`;
  return to ? <Link to={to} className={cls}>{children}</Link> : <button type={type} onClick={onClick} className={cls}>{children}</button>;
}
function PublicHeader() {
  const [open, setOpen] = useState(false);
  return <header className="public-header glass-nav">
    <Brand/>
    <nav className={`public-nav ${open ? "nav-open" : ""}`}>
      <NavLink to="/exams" onClick={() => setOpen(false)}>Examinations</NavLink>
      <NavLink to="/features" onClick={() => setOpen(false)}>Features</NavLink>
      <NavLink to="/how-it-works" onClick={() => setOpen(false)}>How it works</NavLink>
      <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
    </nav>
    <div className="header-actions"><ThemeSwitch compact/><Link className="login-link" to="/auth">Log in</Link><Button to="/auth?mode=register" className="header-cta">Get started <ArrowUpRight size={16}/></Button></div>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
  </header>;
}
function Footer() {
  return <footer className="footer"><div className="footer-top"><div className="footer-brand"><Brand/><p>Helping every student prepare with confidence, one question at a time.</p><div className="social-dots"><span>in</span><span>𝕏</span><span>◎</span></div></div><div><b>Explore</b><Link to="/exams">Examinations</Link><Link to="/features">Platform features</Link><Link to="/how-it-works">How it works</Link></div><div><b>For students</b><Link to="/auth">Create account</Link><Link to="/dashboard">Dashboard preview</Link><Link to="/faq">FAQs</Link></div><div><b>Company</b><Link to="/about">About AcePrep</Link><a href="mailto:hello@aceprep.ng">Contact</a><Link to="/privacy">Privacy</Link></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} AcePrep. Built for the next generation.</span><span>Made for ambitious learners in Nigeria <span className="nigeria-dot">●</span></span></div></footer>;
}
const heroSlides = [
  { tag: "YOUR PREPARATION, REIMAGINED", title: <>Big goals.<br/><em>Brilliant</em> preparation.</>, text: "A smarter way to prepare for WAEC, JAMB, NECO and the exams that shape your future.", chip: "Your next chapter starts here", visual: "study" },
  { tag: "PRACTICE WITH PURPOSE", title: <>Every question<br/>takes you <em>further.</em></>, text: "Build confidence with focused CBT practice, past questions and clear performance insights.", chip: "Practice. Learn. Improve.", visual: "cbt" },
  { tag: "MAKE EVERY STUDY SESSION COUNT", title: <>A plan today.<br/><em>Success</em> tomorrow.</>, text: "Turn your goals into a practical study routine with a planner that keeps you moving.", chip: "Small steps. Big progress.", visual: "planner" }
];
function HeroVisual({ type }) {
  return <div className={`hero-visual visual-${type}`}>
    <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
    <div className="visual-glow"/>
    <div className="floating-chip chip-top"><span className="chip-icon"><Flame size={15}/></span><span><b>7 day streak</b><small>You're on fire!</small></span></div>
    <div className="mock-window">
      <div className="mock-top"><span className="mock-dots"><i/><i/><i/></span><span>aceprep.ng / student</span><span className="mock-avatar">A</span></div>
      {type === "study" && <div className="mock-content"><div className="mock-greeting"><small>MONDAY, 18 NOVEMBER</small><b>Good morning, Amara <span>✦</span></b><small>Ready to make today count?</small></div><div className="mock-stats"><div><small>Study time</small><b>2h 40m</b><span>↗ 18% this week</span></div><div><small>Average score</small><b>84%</b><span>Looking good!</span></div></div><div className="mock-progress"><div><b>Weekly study goal</b><small>4 of 5 sessions</small></div><div className="progress-track"><i style={{width:"78%"}}/></div></div><div className="mock-subjects"><span className="subject-mini green">M</span><span className="subject-mini yellow">E</span><span className="subject-mini purple">B</span><span className="subject-mini blue">C</span><span className="subject-label">Your learning journey</span></div></div>}
      {type === "cbt" && <div className="mock-content"><div className="exam-label"><span>JAMB • MATHEMATICS</span><b><Timer size={13}/> 24:38</b></div><small className="question-count">QUESTION 12 OF 40</small><h3>If 3x + 5 = 20, find the value of x.</h3><div className="mock-options"><span className="chosen">A <b>5</b><Check size={14}/></span><span>B <b>6</b></span><span>C <b>7</b></span><span>D <b>8</b></span></div><div className="mock-exam-footer"><span>● 11 answered</span><span>Question navigator →</span></div></div>}
      {type === "planner" && <div className="mock-content"><div className="planner-title"><div><small>YOUR STUDY PLAN</small><b>This week, in focus</b></div><CalendarDays size={21}/></div><div className="mini-calendar">{["M","T","W","T","F","S","S"].map((d,i)=><div key={i} className={i===2?"today":""}><small>{d}</small><b>{18+i}</b></div>)}</div><div className="mini-task"><span className="task-check"><Check size={13}/></span><span><b>Mathematics revision</b><small>9:00 AM · 45 minutes</small></span><span className="task-tag">Done</span></div><div className="mini-task"><span className="task-check empty"/><span><b>Biology past questions</b><small>11:30 AM · 30 minutes</small></span><span className="task-tag upcoming">Next</span></div></div>}
    </div>
    <div className="floating-chip chip-bottom"><span className="score-ring">✓</span><span><b>Progress unlocked</b><small>Keep the momentum</small></span></div>
    <div className="hero-spark spark-a">✳</div><div className="hero-spark spark-b">✦</div>
  </div>;
}
function Landing() {
  const [slide, setSlide] = useState(0);
  useEffect(() => { const t = setInterval(() => setSlide(s => (s + 1) % heroSlides.length), 6500); return () => clearInterval(t); }, []);
  const current = heroSlides[slide];
  return <>
    <PublicHeader/>
    <main>
      <section className="hero section-wrap">
        <div className="hero-copy">
          <motion.div key={slide+"tag"} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="eyebrow"><span className="eyebrow-dot"/> {current.tag}</motion.div>
          <AnimatePresence mode="wait"><motion.h1 key={slide+"title"} initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-15}} transition={{duration:.45}}>{current.title}</motion.h1></AnimatePresence>
          <AnimatePresence mode="wait"><motion.p key={slide+"text"} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{delay:.08}}>{current.text}</motion.p></AnimatePresence>
          <div className="hero-buttons"><Button to="/auth?mode=register">Start preparing <ArrowRight size={17}/></Button><Button to="/features" variant="outline"><Play size={15} fill="currentColor"/> Explore the platform</Button></div>
          <div className="hero-proof"><div className="avatar-stack"><span>A</span><span>T</span><span>Z</span><span>+</span></div><div><b>Built around your ambition</b><small>Everything you need, in one learning space.</small></div></div>
          <div className="hero-controls"><div className="slide-dots">{heroSlides.map((s,i)=><button key={s.tag} aria-label={`Show slide ${i+1}`} className={i===slide?"active":""} onClick={()=>setSlide(i)}/>)}</div><button onClick={()=>setSlide((slide+heroSlides.length-1)%heroSlides.length)} aria-label="Previous slide"><ChevronLeft size={17}/></button><button onClick={()=>setSlide((slide+1)%heroSlides.length)} aria-label="Next slide"><ChevronRight size={17}/></button><span>0{slide+1} <i>/ 0{heroSlides.length}</i></span></div>
        </div>
        <AnimatePresence mode="wait"><motion.div key={current.visual} initial={{opacity:0,scale:.94,x:20}} animate={{opacity:1,scale:1,x:0}} exit={{opacity:0,scale:1.02,x:-12}} transition={{duration:.65,ease:[.22,1,.36,1]}}><HeroVisual type={current.visual}/></motion.div></AnimatePresence>
        <div className="hero-bottom-note"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></div>
      </section>
      <section className="exam-strip"><div className="strip-inner"><span>PREPARE FOR YOUR NEXT BIG MOMENT</span><div className="exam-logos"><b>WAEC</b><b>JAMB <i>/ UTME</i></b><b>NECO</b><b>NABTEB</b><b className="other-exam">AND MORE</b></div></div></section>
      <section className="section section-wrap intro-section">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{once:true}} className="section-heading"><span className="eyebrow">A BETTER WAY TO PREPARE</span><h2>Your goals deserve<br/><em>a smarter system.</em></h2><p>Preparing for an important examination can feel like a lot. AcePrep brings your practice, resources and study routine together, so you can focus on making progress.</p></motion.div>
        <motion.div className="intro-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{once:true}}>
          <FeatureCard icon={<Target/>} number="01" title="Know what to focus on" text="See your learning activity and identify the subjects that need a little more attention."/>
          <FeatureCard icon={<Zap/>} number="02" title="Practice with purpose" text="Build familiarity and confidence with structured practice and CBT-style sessions."/>
          <FeatureCard icon={<CalendarDays/>} number="03" title="Make a plan that works" text="Break big study goals into smaller, manageable sessions and stay consistent."/>
        </motion.div>
      </section>
      <section className="showcase-section"><div className="section-wrap showcase-grid"><div className="showcase-copy"><span className="eyebrow">YOUR STUDENT SPACE</span><h2>One place to make<br/><em>every session count.</em></h2><p>From your first revision session to your final practice test, keep your preparation organized and your next step clear.</p><ul className="check-list"><li><CheckCircle2/> A personal learning overview</li><li><CheckCircle2/> Practice and past-question access</li><li><CheckCircle2/> A study plan you can follow</li><li><CheckCircle2/> Progress you can understand</li></ul><Button to="/auth?mode=register">Create your free account <ArrowRight size={16}/></Button></div><div className="showcase-art"><div className="showcase-halo"/><div className="showcase-panel glass-panel"><div className="panel-top"><span>YOUR LEARNING SNAPSHOT</span><span className="live-pill">● LIVE PREVIEW</span></div><div className="panel-big"><div><small>Learning consistency</small><b>Looking strong.</b><span>Keep showing up for yourself.</span></div><div className="circle-progress"><b>78<small>%</small></b></div></div><div className="panel-chart"><div className="chart-label"><b>Weekly activity</b><small>Study sessions</small></div><div className="bar-set">{[35,52,42,74,60,88,69].map((h,i)=><i key={i} style={{height:h+"%"}} className={i===5?"bar-highlight":""}/>)}</div><div className="chart-days">{["M","T","W","T","F","S","S"].map((d,i)=><small key={i}>{d}</small>)}</div></div><div className="panel-bottom"><span><i className="tiny-dot green-dot"/> Practice</span><span><i className="tiny-dot gold-dot"/> Revision</span><span><i className="tiny-dot purple-dot"/> Learning</span></div></div><div className="float-note float-note-one"><Trophy/><span><b>One step closer</b><small>Progress adds up</small></span></div><div className="float-note float-note-two"><Sparkles/><span><b>Your next win</b><small>Starts with today</small></span></div></div></div></section>
      <section className="section section-wrap feature-section"><div className="section-heading centered"><span className="eyebrow">THE ACEPREP TOOLKIT</span><h2>Everything works better<br/>when it works <em>together.</em></h2><p>A connected set of tools to support the way you learn, practise and prepare.</p></div><div className="bento-grid">
        <BentoCard className="bento-large" icon={<BookOpen/>} label="LEARN" title="Build understanding, one topic at a time." text="Keep your subjects, topics and learning resources organized." visual={<div className="book-stack"><div className="book book-one">MATHEMATICS <b>01</b></div><div className="book book-two">BIOLOGY <b>02</b></div><div className="book book-three">ENGLISH <b>03</b></div></div>}/>
        <BentoCard icon={<Timer/>} label="PRACTICE" title="Get comfortable with the clock." text="A focused CBT-style practice experience." visual={<div className="timer-art"><b>24:38</b><span>TIME REMAINING</span><div><i/></div></div>}/>
        <BentoCard icon={<CalendarDays/>} label="PLAN" title="Turn intention into action." text="Give your study goals a place on your calendar." visual={<div className="calendar-art"><span>MON</span><span>TUE</span><span className="cal-active">WED</span><span>THU</span><span>FRI</span><b>18</b><b>19</b><b className="cal-active">20</b><b>21</b><b>22</b></div>}/>
        <BentoCard className="bento-wide" icon={<TrendingUp/>} label="UNDERSTAND YOUR PROGRESS" title="See the effort behind your improvement." text="Review your practice activity and discover where to focus next." visual={<div className="mini-bars">{[25,44,38,65,52,83,72,94,75,100].map((h,i)=><i key={i} style={{height:h+"%"}}/>)}</div>}/>
      </div></section>
      <section className="quote-section"><div className="section-wrap quote-inner"><span className="quote-mark">“</span><h2>Your future is worth<br/><em>preparing for.</em></h2><p>Start where you are. Build a rhythm. Keep getting better.</p><Button to="/auth?mode=register" variant="light">Let's get started <ArrowUpRight size={16}/></Button><div className="quote-orb orb-a"/><div className="quote-orb orb-b"/></div></section>
      <section className="section section-wrap faq-preview"><div><span className="eyebrow">GOOD TO KNOW</span><h2>Questions?<br/><em>We've got you.</em></h2><p>Find answers about getting started and using AcePrep.</p><Link to="/faq" className="text-link">Visit help centre <ArrowRight size={16}/></Link></div><div className="faq-mini"><details><summary>Who can use AcePrep? <Plus size={17}/></summary><p>AcePrep is designed for Nigerian students preparing for WAEC, JAMB, NECO and other supported examinations.</p></details><details><summary>Can I practise at my own pace? <Plus size={17}/></summary><p>Yes. The platform is designed to help you organize your learning and practise in a way that fits your routine.</p></details><details><summary>Will AI study tools be available? <Plus size={17}/></summary><p>AI-powered learning features are part of the future product direction. Availability will be announced when they are ready.</p></details></div></section>
    </main><Footer/>
  </>;
}
function FeatureCard({icon,number,title,text}) { return <motion.div variants={fadeUp} className="feature-card"><div className="feature-card-top"><span className="feature-icon">{icon}</span><small>{number}</small></div><h3>{title}</h3><p>{text}</p><ArrowUpRight className="feature-arrow" size={18}/></motion.div>; }
function BentoCard({icon,label,title,text,visual,className=""}) { return <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{once:true,amount:.15}} className={`bento-card ${className}`}><div className="bento-content"><span className="bento-icon">{icon}</span><small>{label}</small><h3>{title}</h3><p>{text}</p></div><div className="bento-visual">{visual}</div></motion.div>; }

function ContentPage({eyebrow,title,description,children}) {
  return <><PublicHeader/><main className="content-page"><div className="content-hero section-wrap"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div><div className="section-wrap content-body">{children}</div></main><Footer/></>;
}
function ExamsPage() {
  const exams = [{name:"WAEC",full:"West African Senior School Certificate Examination",desc:"Prepare for your senior school certificate examination with structured revision and practice.",subjects:"Core and elective subjects",color:"mint",icon:"W"},{name:"JAMB / UTME",full:"Joint Admissions and Matriculation Board",desc:"Build exam familiarity, practise questions and prepare for your next academic step.",subjects:"UTME subject combinations",color:"gold",icon:"J"},{name:"NECO",full:"National Examinations Council",desc:"Organize your preparation and practise across your selected subjects.",subjects:"SSCE subjects",color:"purple",icon:"N"},{name:"NABTEB",full:"National Business and Technical Examinations Board",desc:"A dedicated preparation space for technical and vocational examination pathways.",subjects:"Technical and vocational subjects",color:"blue",icon:"N"}];
  return <ContentPage eyebrow="EXAMINATION PATHWAYS" title={<>Prepare for the exam.<br/><em>Prepare for what's next.</em></>} description="Choose your examination pathway and build a preparation routine around your goals."><div className="exam-cards">{exams.map((e,i)=><motion.div className="exam-card" key={e.name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{once:true}} transition={{delay:i*.07}}><div className={`exam-emblem ${e.color}`}>{e.icon}</div><span className="eyebrow">{e.full}</span><h3>{e.name}</h3><p>{e.desc}</p><small>{e.subjects}</small><Link to="/auth?mode=register" className="text-link">Prepare with AcePrep <ArrowRight size={15}/></Link></motion.div>)}</div><div className="notice-box"><ShieldCheck/><p><b>Built to grow with your goals.</b><br/>Examination availability and subject content depend on the resources supported by the platform.</p></div></ContentPage>;
}
function FeaturesPage() {
  const features=[["CBT practice","Build familiarity with timed, exam-style practice sessions.",<Timer/>],["Past questions","Explore question collections by examination, subject and year.",<Library/>],["Study planner","Turn your revision goals into a practical weekly routine.",<CalendarDays/>],["Performance insights","Understand your activity, scores and areas to revisit.",<BarChart3/>],["Subject learning","Keep learning resources and topics organized.",<BookOpen/>],["Bookmarks","Save useful questions and return to them later.",<Bookmark/>]];
  return <ContentPage eyebrow="THE ACEPREP EXPERIENCE" title={<>Tools for your journey.<br/><em>Built around you.</em></>} description="A connected preparation space designed to make studying feel more organized, focused and achievable."><div className="feature-page-grid">{features.map((f,i)=><motion.div className="feature-page-card" key={f[0]} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{once:true}}><span className="feature-icon">{f[2]}</span><small>0{i+1} / ACEPREP TOOLKIT</small><h3>{f[0]}</h3><p>{f[1]}</p></motion.div>)}</div><div className="future-card"><div><span className="eyebrow">ON THE HORIZON</span><h2>Learning that gets<br/><em>more personal.</em></h2><p>Future AI-powered tools are planned to support explanations, study recommendations and personalized revision.</p><span className="coming-pill"><Sparkles size={14}/> Future direction</span></div><div className="future-orb"><BrainCircuit size={74}/><span/><i/></div></div></ContentPage>;
}
function HowPage() {
  const steps=[["01","Choose your path","Select the examination you're preparing for and identify the subjects that matter to you."],["02","Make your plan","Organize your study time into realistic sessions and set goals you can keep."],["03","Learn and practise","Use available learning resources and CBT-style practice to build confidence."],["04","Review and improve","Look back at your activity and results to decide what deserves attention next."]];
  return <ContentPage eyebrow="HOW ACEPREP WORKS" title={<>A clearer path from<br/><em>preparation to progress.</em></>} description="Good preparation is not one big moment. It's a series of small, intentional steps."><div className="steps-list">{steps.map((s,i)=><motion.div className="step-row" key={s[0]} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{once:true}}><span className="step-number">{s[0]}</span><div><h3>{s[1]}</h3><p>{s[2]}</p></div><ArrowUpRight/></motion.div>)}</div></ContentPage>;
}
function AboutPage() {
  return <ContentPage eyebrow="ABOUT ACEPREP" title={<>Every learner deserves<br/><em>a fair shot at success.</em></>} description="AcePrep is being shaped around a simple belief: better preparation should feel more accessible, organized and encouraging."><div className="about-panel"><div className="about-symbol"><GraduationCap size={58}/><Sparkles size={24}/></div><div><span className="eyebrow">OUR PURPOSE</span><h2>Make preparation feel possible.</h2><p>We want students to spend less energy figuring out how to prepare and more energy learning, practising and improving. AcePrep brings essential study tools into one thoughtfully designed experience.</p><p>Our focus is on clarity, consistency and confidence — for students taking different examination paths across Nigeria.</p></div></div></ContentPage>;
}
function FAQPage() {
  const items=[["What is AcePrep?","AcePrep is an examination preparation platform designed to bring learning, CBT practice, past questions, planning and performance tracking into one student space."],["Which examinations does it support?","The platform is designed for WAEC, JAMB/UTME, NECO, NABTEB and other supported examination pathways. Actual available content depends on the deployed platform."],["Is AcePrep an official examination body?","No. AcePrep is an independent learning and preparation platform, not an examination authority."],["Can I use it on my phone?","The experience is designed to adapt to mobile, tablet and desktop screens."],["Does AcePrep have an AI tutor?","AI-powered study assistance is a future direction. It should only be presented as available once the feature has been implemented and connected."],["How do I get started?","Create an account, choose your examination preferences and explore the learning tools available to you."]];
  return <ContentPage eyebrow="HELP CENTRE" title={<>A few answers to<br/><em>get you moving.</em></>} description="Helpful information about AcePrep and your preparation journey."><div className="faq-full">{items.map((it,i)=><details key={i}><summary>{it[0]}<Plus size={18}/></summary><p>{it[1]}</p></details>)}</div></ContentPage>;
}
function PrivacyPage() { return <ContentPage eyebrow="YOUR INFORMATION" title="Privacy matters." description="A starter privacy information page for this frontend demo."><div className="legal-copy"><h3>Demo notice</h3><p>This downloadable project is a frontend starter. It does not include a production backend, real account storage, analytics service or payment processing.</p><h3>Before launch</h3><p>Publish a reviewed privacy policy that explains the information collected by your deployed application, why it is collected, how it is stored, retention periods, student rights and how users can contact the operator.</p><h3>Student information</h3><p>Do not collect unnecessary personal information. Protect student accounts and any learning or performance records through appropriate server-side security and access controls.</p></div></ContentPage>; }

function AuthPage() {
  const [mode,setMode] = useState(new URLSearchParams(window.location.search).get("mode")==="register"?"register":"login");
  const [show,setShow] = useState(false);
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [message,setMessage] = useState("");
  const {login} = useAuth(); const navigate=useNavigate();
  const submit = e => { e.preventDefault(); if(!email || !password || (mode==="register" && !name)) {setMessage("Please complete all required fields.");return;} login(name.trim().split(" ")[0] || "Student"); navigate("/dashboard"); };
  return <div className="auth-page"><div className="auth-top"><Brand/><div><span>Already have a plan?</span> <Link to="/">Back to home</Link></div></div><div className={`auth-shell ${mode==="register"?"register-mode":""}`}>
    <div className="auth-form-side"><div className="auth-form-wrap"><span className="eyebrow">{mode==="login"?"WELCOME BACK":"YOUR NEXT CHAPTER"}</span><h1>{mode==="login"?"Good to see you.":"Let's get you started."}</h1><p>{mode==="login"?"Sign in and pick up where your preparation left off.":"Create your AcePrep account and make your study goals real."}</p>
      <div className="auth-mode-tabs"><button className={mode==="login"?"selected":""} onClick={()=>{setMode("login");setMessage("")}}>Sign in</button><button className={mode==="register"?"selected":""} onClick={()=>{setMode("register");setMessage("")}}>Create account</button></div>
      <form onSubmit={submit} className="auth-form">
        <AnimatePresence>{mode==="register"&&<motion.label initial={{opacity:0,height:0}} animate={{opacity:1,height:"auto"}} exit={{opacity:0,height:0}}>Full name<div className="input-wrap"><UserRound size={17}/><input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Amara Okafor" required={mode==="register"}/></div></motion.label>}</AnimatePresence>
        <label>Email address<div className="input-wrap"><Mail size={17}/><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/></div></label>
        <label>Password<div className="input-wrap"><LockKeyhole size={17}/><input type={show?"text":"password"} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" required/><button type="button" className="input-eye" onClick={()=>setShow(!show)}>{show?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label>
        {mode==="login"&&<div className="form-extras"><label className="remember"><input type="checkbox"/> Remember me</label><button type="button" className="forgot" onClick={()=>setMessage("Password recovery should be connected to your authentication provider.")}>Forgot password?</button></div>}
        {message&&<div className="form-message">{message}</div>}
        <button className="btn btn-primary auth-submit" type="submit">{mode==="login"?"Sign in to AcePrep":"Create my account"} <ArrowRight size={17}/></button>
      </form>
      <div className="auth-terms">By continuing, you agree to our <Link to="/privacy">Privacy information</Link> and applicable terms.</div>
      <div className="auth-demo-note"><ShieldCheck size={15}/> Interactive frontend demo — connect your authentication service before production.</div>
    </div></div>
    <div className="auth-art-side"><div className="auth-art-bg"/><div className="auth-art-content"><div className="auth-art-kicker"><Sparkles size={15}/> YOUR POTENTIAL, IN MOTION</div><AnimatePresence mode="wait"><motion.div key={mode} initial={{opacity:0,x:mode==="login"?30:-30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:mode==="login"?-20:20}} transition={{duration:.55}}><h2>{mode==="login"?"You have goals.":"Big dreams need"}<br/><em>{mode==="login"?"Let's keep going.":"a brilliant plan."}</em></h2><p>{mode==="login"?"Every focused session is a step forward. Your learning space is ready when you are.":"Make room for better habits, stronger practice and a future you're proud of."}</p></motion.div></AnimatePresence><div className="auth-student-scene"><div className="scene-window"><div className="scene-sun"/><div className="scene-book book-left"/><div className="scene-book book-right"/><div className="scene-student"><div className="student-hair"/><div className="student-head"/><div className="student-body"/><div className="student-arm"/></div><div className="scene-desk"/></div><div className="scene-note"><span><BookOpen size={16}/></span><div><b>One page at a time.</b><small>Your effort is adding up.</small></div></div></div><div className="auth-art-footer"><span>LEARN WITH INTENTION</span><span>GROW WITH CONFIDENCE ✳</span></div></div></div>
  </div></div>;
}

const initialTasks=[{id:1,time:"08:00 AM",subject:"Mathematics",task:"Revise quadratic equations",done:true},{id:2,time:"10:30 AM",subject:"English Language",task:"Practise comprehension",done:false},{id:3,time:"01:00 PM",subject:"Biology",task:"Review cell structure",done:false},{id:4,time:"04:00 PM",subject:"Chemistry",task:"Attempt 20 past questions",done:false}];
function DashboardLayout({children}) {
  const [mobile,setMobile]=useState(false); const {user,logout}=useAuth(); const location=useLocation();
  const groups=[{label:"OVERVIEW",items:[["Dashboard",LayoutDashboard,"/dashboard"]]},{label:"LEARNING",items:[["My subjects",BookOpen,"/dashboard/subjects"],["Past questions",Library,"/dashboard/past-questions"],["CBT practice",Timer,"/dashboard/cbt"]]},{label:"YOUR PROGRESS",items:[["Study planner",CalendarDays,"/dashboard/planner"],["Performance",BarChart3,"/dashboard/performance"],["Bookmarks",Bookmark,"/dashboard/bookmarks"]]}];
  return <div className="dashboard-shell"><aside className={`sidebar ${mobile?"sidebar-open":""}`}><div className="sidebar-brand"><Brand/><button className="sidebar-close" onClick={()=>setMobile(false)}><X/></button></div><div className="sidebar-student"><div className="student-avatar">{user?.name?.[0]||"S"}</div><div><b>{user?.name||"Student"}</b><small>Student account</small></div><ChevronDown size={15}/></div><nav className="side-nav">{groups.map(g=><div className="nav-group" key={g.label}><small>{g.label}</small>{g.items.map(([label,Icon,to])=><NavLink end={to==="/dashboard"} onClick={()=>setMobile(false)} to={to} key={to} className={({isActive})=>isActive?"side-link active":"side-link"}><Icon size={18}/>{label}{label==="CBT practice"&&<span className="nav-new">TRY</span>}</NavLink>)}</div>)}</nav><div className="sidebar-bottom"><div className="sidebar-upgrade"><div className="upgrade-icon"><Sparkles size={17}/></div><b>Your next win starts here.</b><p>Small, consistent steps make a difference.</p><Link to="/dashboard/planner">View study plan <ArrowRight size={14}/></Link></div><NavLink to="/dashboard/settings" className="side-link"><Settings size={18}/> Settings</NavLink><button className="side-link logout-link" onClick={logout}><LogIn size={18}/> Sign out</button></div></aside><div className="dashboard-main"><header className="dash-topbar"><button className="mobile-menu dash-menu" onClick={()=>setMobile(true)}><Menu/></button><div className="dash-breadcrumb"><span>Workspace</span><ChevronRight size={14}/><b>{location.pathname.split("/").pop()?.replaceAll("-"," ")||"Dashboard"}</b></div><div className="dash-top-actions"><div className="dash-search"><Search size={16}/><input placeholder="Search your workspace"/></div><ThemeSwitch compact/><button className="icon-button" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-avatar">{user?.name?.[0]||"S"}</div></div></header><div className="dash-content">{children}</div></div>{mobile&&<div className="sidebar-scrim" onClick={()=>setMobile(false)}/>}</div>;
}
function PageTitle({eyebrow,title,desc,action}) { return <div className="page-title"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{desc}</p></div>{action}</div>; }
const performanceData=[{day:"Mon",score:58},{day:"Tue",score:67},{day:"Wed",score:62},{day:"Thu",score:75},{day:"Fri",score:71},{day:"Sat",score:84},{day:"Sun",score:88}];
function DashboardHome() {
  const {user}=useAuth();
  const stats=[["Practice sessions","24","This month",Activity],["Average accuracy","82%","Across recent practice",Target],["Study time","12h 40m","Time invested",Clock3],["Subjects explored","6","Keep it going",BookOpen]];
  return <><div className="dash-welcome"><div><span className="eyebrow">YOUR LEARNING SPACE</span><h1>Good morning, {user?.name||"Student"} <span>✦</span></h1><p>A new day is a new chance to get a little better. What's the plan?</p></div><div className="date-chip"><CalendarDays size={16}/>{new Date().toLocaleDateString("en-NG",{weekday:"short",day:"numeric",month:"short"})}</div></div><div className="dash-hero-card"><div><span className="dash-hero-label"><Sparkles size={14}/> YOUR NEXT STEP</span><h2>Make today<br/><em>count.</em></h2><p>A focused 30-minute session is a great place to start.</p><Link to="/dashboard/planner">Open today's plan <ArrowRight size={15}/></Link></div><div className="dash-hero-art"><div className="hero-art-circle"><BookOpen size={42}/></div><div className="art-orbit orbit-a"/><div className="art-orbit orbit-b"/><span className="art-star star-one">✦</span><span className="art-star star-two">✳</span></div></div><div className="stat-grid">{stats.map(([label,value,sub,Icon],i)=><motion.div className="stat-card" key={label} variants={fadeUp} initial="hidden" animate="visible" transition={{delay:i*.08}}><div className="stat-card-top"><span>{label}</span><i><Icon size={17}/></i></div><b>{value}</b><small>{sub}</small></motion.div>)}</div><div className="dashboard-grid"><div className="dash-panel performance-panel"><div className="panel-heading"><div><h3>Practice activity</h3><p>Your recent learning rhythm</p></div><button className="select-chip">Last 7 days <ChevronDown size={14}/></button></div><div className="chart-summary"><b>88% <span>↗</span></b><small>Latest practice score · sample preview</small></div><div className="main-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={performanceData} margin={{top:8,right:8,left:-25,bottom:0}}><defs><linearGradient id="greenFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#159767" stopOpacity={.25}/><stop offset="95%" stopColor="#159767" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 5" vertical={false} stroke="var(--chart-grid)"/><XAxis dataKey="day" tickLine={false} axisLine={false} tick={{fill:"var(--muted)",fontSize:11}}/><YAxis tickLine={false} axisLine={false} tick={{fill:"var(--muted)",fontSize:10}}/><Tooltip contentStyle={{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:12,color:"var(--text)"}}/><Area type="monotone" dataKey="score" stroke="#159767" strokeWidth={3} fill="url(#greenFill)" activeDot={{r:5}}/></AreaChart></ResponsiveContainer></div></div><div className="dash-panel today-panel"><div className="panel-heading"><div><h3>Today's focus</h3><p>Keep your momentum going</p></div><Link to="/dashboard/planner" className="panel-more">See all</Link></div><div className="focus-progress"><div><b>1 of 4 tasks</b><small>25% complete</small></div><div className="progress-track"><i style={{width:"25%"}}/></div></div>{initialTasks.slice(0,3).map(t=><div className="focus-task" key={t.id}><span className={t.done?"task-check done":"task-check"}>{t.done&&<Check size={12}/>}</span><div><b>{t.subject}</b><small>{t.time} · {t.task}</small></div></div>)}</div><div className="dash-panel quick-panel"><div className="panel-heading"><div><h3>Jump back in</h3><p>Your tools, one tap away</p></div></div><div className="quick-grid"><Link to="/dashboard/cbt"><span className="quick-icon green"><Timer/></span><b>CBT practice</b><small>Test your knowledge</small></Link><Link to="/dashboard/past-questions"><span className="quick-icon gold"><Library/></span><b>Past questions</b><small>Explore questions</small></Link><Link to="/dashboard/planner"><span className="quick-icon purple"><CalendarDays/></span><b>Study planner</b><small>Organize your week</small></Link><Link to="/dashboard/performance"><span className="quick-icon blue"><TrendingUp/></span><b>Performance</b><small>Review your progress</small></Link></div></div></div><div className="demo-disclaimer"><ShieldCheck size={15}/> Demo workspace with sample learning metrics. Connect your existing backend to display real student records.</div></>;
}
function SubjectsPage() {
  const subjects=[["Mathematics","Algebra, geometry, statistics","72%","mint"],["English Language","Comprehension, grammar, lexis","48%","gold"],["Biology","Cell biology, ecology, genetics","64%","purple"],["Chemistry","Atomic structure, reactions","35%","blue"],["Physics","Mechanics, waves, electricity","21%","coral"],["Economics","Markets, production, trade","56%","mint"]];
  return <><PageTitle eyebrow="YOUR LEARNING LIBRARY" title="My subjects" desc="Keep your learning organized and pick up where you left off." action={<Button to="/dashboard/cbt"><Plus size={16}/> Practise now</Button>}/><div className="subject-grid">{subjects.map((s,i)=><motion.div className="subject-card" key={s[0]} variants={fadeUp} initial="hidden" animate="visible" transition={{delay:i*.05}}><div className={`subject-symbol ${s[3]}`}>{s[0][0]}</div><span className="subject-kicker">SUBJECT 0{i+1}</span><h3>{s[0]}</h3><p>{s[1]}</p><div className="subject-progress-label"><small>Learning progress</small><b>{s[2]}</b></div><div className="progress-track"><i style={{width:s[2]}}/></div><Link to="/dashboard/past-questions" className="text-link">Explore questions <ArrowRight size={14}/></Link></motion.div>)}</div><div className="demo-disclaimer">Sample subject catalogue for the UI starter. Replace with the subjects and topics available in your content system.</div></>;
}
function PastQuestionsPage() {
  const [exam,setExam]=useState("All examinations"); const [subject,setSubject]=useState("All subjects"); const [query,setQuery]=useState("");
  const rows=[["WAEC","Mathematics","2023","50 questions","mint"],["JAMB / UTME","English Language","2022","40 questions","gold"],["NECO","Biology","2023","50 questions","purple"],["WAEC","Chemistry","2021","50 questions","blue"],["JAMB / UTME","Physics","2024","40 questions","coral"],["NECO","Economics","2022","50 questions","mint"]];
  const filtered=rows.filter(r=>(exam==="All examinations"||r[0]===exam)&&(subject==="All subjects"||r[1]===subject)&&r.join(" ").toLowerCase().includes(query.toLowerCase()));
  return <><PageTitle eyebrow="QUESTION LIBRARY" title="Past questions" desc="Find a practice set by examination, subject or year."/><div className="filter-bar"><div className="search-field"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search subjects or years"/></div><select value={exam} onChange={e=>setExam(e.target.value)}><option>All examinations</option><option>WAEC</option><option>JAMB / UTME</option><option>NECO</option></select><select value={subject} onChange={e=>setSubject(e.target.value)}><option>All subjects</option>{["Mathematics","English Language","Biology","Chemistry","Physics","Economics"].map(s=><option key={s}>{s}</option>)}</select></div><div className="question-list">{filtered.map((r,i)=><div className="question-row" key={i}><div className={`question-icon ${r[4]}`}><BookMarked/></div><div className="question-main"><span>{r[0]} · {r[2]}</span><b>{r[1]}</b><small>{r[3]} · Practice set preview</small></div><button className="bookmark-button" aria-label="Bookmark question set"><Bookmark size={18}/></button><Link to="/dashboard/cbt" className="btn btn-outline btn-small">Practise <ArrowRight size={14}/></Link></div>)}{filtered.length===0&&<div className="empty-state"><Search/><b>No matching sets</b><p>Try another search or change your filters.</p></div>}</div><div className="demo-disclaimer">These are illustrative catalogue entries, not verified or supplied past examination papers. Connect properly sourced question content before publishing.</div></>;
}
const quizQuestions=[{q:"Which of the following is the SI unit of force?",a:["Joule","Newton","Watt","Pascal"],correct:1,explain:"The newton (N) is the SI derived unit of force."},{q:"If 3x + 5 = 20, what is the value of x?",a:["3","4","5","6"],correct:2,explain:"Subtract 5 from both sides: 3x = 15. Divide by 3: x = 5."},{q:"Which organelle is known as the powerhouse of the cell?",a:["Nucleus","Ribosome","Mitochondrion","Vacuole"],correct:2,explain:"Mitochondria produce most of the energy used by a cell."},{q:"What is the closest meaning of 'diligent'?",a:["Careless","Hardworking","Uncertain","Impatient"],correct:1,explain:"Diligent means showing care and conscientious effort."}];
function CBTPage() {
  const [started,setStarted]=useState(false),[index,setIndex]=useState(0),[answers,setAnswers]=useState({}),[submitted,setSubmitted]=useState(false);
  const q=quizQuestions[index]; const score=quizQuestions.reduce((n,x,i)=>n+(answers[i]===x.correct?1:0),0);
  const reset=()=>{setStarted(false);setIndex(0);setAnswers({});setSubmitted(false)};
  return <><PageTitle eyebrow="PRACTICE ARENA" title="CBT practice" desc="Build confidence with focused, exam-style practice." action={<span className="practice-tag"><span/> PRACTICE MODE</span>}/>{!started?<div className="cbt-intro"><div className="cbt-intro-art"><div className="cbt-orbit"/><div className="cbt-book"><BookOpen size={54}/></div><span className="cbt-star">✦</span></div><div className="cbt-intro-copy"><span className="eyebrow">READY WHEN YOU ARE</span><h2>Give your knowledge<br/><em>a good workout.</em></h2><p>This short sample session helps demonstrate the CBT experience. Choose an answer, move between questions and review your result.</p><div className="cbt-meta"><span><ListChecks/> 4 questions</span><span><Clock3/> Untimed demo</span><span><Target/> Instant review</span></div><Button onClick={()=>setStarted(true)}>Start practice <ArrowRight size={16}/></Button></div></div>:<div className="cbt-workspace"><div className="cbt-work-head"><div><span className="eyebrow">GENERAL PRACTICE</span><h2>Knowledge check</h2></div><span className="question-counter">{submitted?"COMPLETED":`QUESTION ${index+1} / ${quizQuestions.length}`}</span></div>{submitted?<div className="result-card"><div className="result-medal"><Trophy size={36}/></div><span className="eyebrow">SESSION COMPLETE</span><h2>You showed up. That's a win.</h2><div className="result-score">{score}<small> / {quizQuestions.length}</small></div><p>You answered {score} questions correctly. Review the explanations below and use them to guide your next revision session.</p><div className="review-list">{quizQuestions.map((x,i)=><div key={i} className="review-item"><div><b>Question {i+1}</b><small>{x.q}</small><p>{x.explain}</p></div><span className={answers[i]===x.correct?"correct-pill":"wrong-pill"}>{answers[i]===x.correct?"Correct":"Review"}</span></div>)}</div><Button onClick={reset}>Try again <ArrowRight size={16}/></Button></div>:<><div className="cbt-progress"><i style={{width:((index+1)/quizQuestions.length*100)+"%"}}/></div><div className="cbt-question-card"><span className="eyebrow">QUESTION {index+1}</span><h2>{q.q}</h2><div className="answer-options">{q.a.map((a,i)=><button key={i} onClick={()=>setAnswers({...answers,[index]:i})} className={answers[index]===i?"answer-option chosen":"answer-option"}><span>{String.fromCharCode(65+i)}</span>{a}{answers[index]===i&&<CheckCircle2/>}</button>)}</div><div className="cbt-controls"><button className="btn btn-outline" disabled={index===0} onClick={()=>setIndex(index-1)}><ChevronLeft size={16}/> Previous</button><span>{Object.keys(answers).length} of {quizQuestions.length} answered</span>{index===quizQuestions.length-1?<Button onClick={()=>setSubmitted(true)}>Submit answers <Check size={16}/></Button>:<Button onClick={()=>setIndex(index+1)}>Next question <ChevronRight size={16}/></Button>}</div></div></>}</div>}</>;
}
function PlannerPage() {
  const [tasks,setTasks]=useState(initialTasks); const [newTask,setNewTask]=useState("");
  const toggle=id=>setTasks(ts=>ts.map(t=>t.id===id?{...t,done:!t.done}:t));
  const add=()=>{if(!newTask.trim())return;setTasks(ts=>[...ts,{id:Date.now(),time:"NEW",subject:"Personal goal",task:newTask,done:false}]);setNewTask("");};
  const completed=tasks.filter(t=>t.done).length;
  return <><PageTitle eyebrow="YOUR ROUTINE, YOUR RHYTHM" title="Study planner" desc="A little structure can make a big difference."/><div className="planner-summary"><div><span className="eyebrow">TODAY'S PROGRESS</span><h2>{completed} of {tasks.length} <em>completed</em></h2><div className="progress-track"><i style={{width:(completed/tasks.length*100)+"%"}}/></div></div><div className="planner-streak"><Flame/><b>Keep your rhythm</b><small>Every session counts.</small></div></div><div className="planner-layout"><div className="dash-panel planner-tasks"><div className="panel-heading"><div><h3>Today's study plan</h3><p>Check off each task as you go</p></div><span className="date-chip">Today</span></div>{tasks.map(t=><div className={`planner-task ${t.done?"task-complete":""}`} key={t.id}><button className={t.done?"task-check done":"task-check"} onClick={()=>toggle(t.id)}>{t.done&&<Check size={13}/>}</button><div className="planner-time">{t.time}</div><div className="planner-task-info"><b>{t.subject}</b><small>{t.task}</small></div><span className={t.done?"task-status done-status":"task-status"}>{t.done?"Completed":"To do"}</span></div>)}</div><div className="dash-panel add-task-panel"><span className="quick-icon green"><Plus/></span><h3>Add a study goal</h3><p>What would you like to make time for?</p><div className="search-field"><input value={newTask} onChange={e=>setNewTask(e.target.value)} onKeyDown={e=>e.key==="Enter"&&add()} placeholder="e.g. Revise organic chemistry"/></div><Button onClick={add} className="full-button"><Plus size={16}/> Add to my plan</Button><small className="muted-note">Demo tasks are stored in this page session.</small></div></div></>;
}
function PerformancePage() {
  const bars=[{subject:"Mathematics",score:82},{subject:"English",score:76},{subject:"Biology",score:91},{subject:"Chemistry",score:68},{subject:"Physics",score:73}];
  return <><PageTitle eyebrow="YOUR GROWTH, IN VIEW" title="Performance" desc="Reflect on your practice and spot where to focus next."/><div className="stat-grid performance-stats"><div className="stat-card"><div className="stat-card-top"><span>Average score</span><i><Target/></i></div><b>78%</b><small>Illustrative practice data</small></div><div className="stat-card"><div className="stat-card-top"><span>Questions answered</span><i><CheckCircle2/></i></div><b>248</b><small>Across sample sessions</small></div><div className="stat-card"><div className="stat-card-top"><span>Study consistency</span><i><Flame/></i></div><b>7 days</b><small>Sample streak</small></div></div><div className="performance-layout"><div className="dash-panel"><div className="panel-heading"><div><h3>Subject snapshot</h3><p>Illustrative accuracy by subject</p></div></div><div className="subject-bars">{bars.map(b=><div className="subject-bar-row" key={b.subject}><span>{b.subject}</span><div className="progress-track"><i style={{width:b.score+"%"}}/></div><b>{b.score}%</b></div>)}</div></div><div className="dash-panel performance-tip"><span className="quick-icon gold"><Sparkles/></span><span className="eyebrow">A GENTLE REMINDER</span><h3>Progress isn't always a straight line.</h3><p>Use your results as information, not a judgement. Revisit topics that feel challenging and celebrate the effort you put in.</p><Link to="/dashboard/planner" className="text-link">Plan a revision session <ArrowRight size={15}/></Link></div></div><div className="demo-disclaimer">All scores and charts on this demo page are illustrative. Connect real assessment records before using them for student decisions.</div></>;
}
function BookmarksPage() {
  return <><PageTitle eyebrow="YOUR SAVED LEARNING" title="Bookmarks" desc="Keep useful questions and learning resources close at hand."/><div className="empty-state large-empty"><div className="empty-illustration"><Bookmark size={34}/></div><h3>Your saved items will live here.</h3><p>When bookmark functionality is connected to your question library, saved resources will appear in this space.</p><Button to="/dashboard/past-questions" variant="outline">Explore past questions <ArrowRight size={15}/></Button></div></>;
}
function SettingsPage() {
  const {theme,setTheme}=useTheme(); const {user}=useAuth();
  return <><PageTitle eyebrow="MAKE IT YOUR SPACE" title="Settings" desc="A few preferences to make AcePrep feel more like yours."/><div className="settings-grid"><div className="dash-panel settings-card"><span className="quick-icon green"><UserRound/></span><h3>Profile</h3><p>Signed in as {user?.email||"demo student"}</p><small>Profile management should connect to your account service.</small></div><div className="dash-panel settings-card"><span className="quick-icon purple"><Sun/></span><h3>Appearance</h3><p>Choose the look that feels right for your study space.</p><div className="theme-options"><button className={theme==="light"?"theme-choice selected":"theme-choice"} onClick={()=>setTheme("light")}><Sun/> Light</button><button className={theme==="dark"?"theme-choice selected":"theme-choice"} onClick={()=>setTheme("dark")}><Moon/> Dark</button></div></div><div className="dash-panel settings-card"><span className="quick-icon gold"><Bell/></span><h3>Notifications</h3><p>Study reminders and learning updates can be configured here.</p><span className="coming-pill">Preferences coming with backend integration</span></div></div></>;
}
function DashboardPage() {
  const {user}=useAuth(); const location=useLocation();
  const isRoot=location.pathname==="/dashboard";
  return <DashboardLayout>{isRoot?<DashboardHome/>:<Routes>
    <Route path="subjects" element={<SubjectsPage/>}/>
    <Route path="past-questions" element={<PastQuestionsPage/>}/>
    <Route path="cbt" element={<CBTPage/>}/>
    <Route path="planner" element={<PlannerPage/>}/>
    <Route path="performance" element={<PerformancePage/>}/>
    <Route path="bookmarks" element={<BookmarksPage/>}/>
    <Route path="settings" element={<SettingsPage/>}/>
    <Route path="*" element={<DashboardHome/>}/>
  </Routes>}</DashboardLayout>;
}
function ProtectedDashboard() {
  const {user}=useAuth(); const location=useLocation();
  if(!user) return <NavigateToAuth from={location.pathname}/>;
  return <DashboardPage/>;
}
function NavigateToAuth({from}) { const navigate=useNavigate(); useEffect(()=>navigate("/auth",{replace:true,state:{from}}),[navigate,from]); return null; }

export default function App() {
  return <ThemeProvider><AuthProvider><ScrollManager/><Routes>
    <Route path="/" element={<Landing/>}/>
    <Route path="/exams" element={<ExamsPage/>}/>
    <Route path="/features" element={<FeaturesPage/>}/>
    <Route path="/how-it-works" element={<HowPage/>}/>
    <Route path="/about" element={<AboutPage/>}/>
    <Route path="/faq" element={<FAQPage/>}/>
    <Route path="/privacy" element={<PrivacyPage/>}/>
    <Route path="/auth" element={<AuthPage/>}/>
    <Route path="/dashboard/*" element={<ProtectedDashboard/>}/>
    <Route path="*" element={<Landing/>}/>
  </Routes><BackToTop/></AuthProvider></ThemeProvider>;
}