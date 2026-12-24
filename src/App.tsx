import { useState } from "react";
import { Link, NavLink, Route, Routes, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, Bell, BookOpen, CalendarDays, ChevronDown, CircleUserRound, GraduationCap, HeartHandshake, LayoutDashboard, LogIn, Menu, Network, Search, ShieldCheck, Users, X } from "lucide-react";

function Brand() {
  return <Link to="/" className="brand"><span className="brand-mark">JNV</span><span><b>JNV SIDDHARTHNAGAR</b><small>DIGITAL CAMPUS</small></span></Link>;
}
function Header() {
  const { t, i18n } = useTranslation();
  const [menu, setMenu] = useState(false);
  const changeLanguage = () => {
    const next = i18n.language === "en" ? "hi" : "en";
    i18n.changeLanguage(next); localStorage.setItem("jnv-language", next);
  };
  return <header className="site-header"><div className="container header-inner"><Brand />
    <button className="mobile-menu" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">{menu ? <X/> : <Menu/>}</button>
    <nav className={menu ? "public-nav open" : "public-nav"}>
      <NavLink to="/">{t("navHome")}</NavLink><NavLink to="/about">{t("navAbout")}</NavLink><NavLink to="/alumni">{t("navAlumni")}</NavLink><NavLink to="/events">{t("navEvents")}</NavLink><NavLink to="/stories">{t("navStories")}</NavLink>
    </nav>
    <div className="header-actions"><button className="language-button" onClick={changeLanguage}>{i18n.language === "en" ? "हिन्दी" : "English"}</button><Link className="button button-primary button-small" to="/login">{t("login")}</Link></div>
  </div></header>;
}
function Footer() { const { t } = useTranslation(); return <footer className="footer"><div className="container footer-inner"><Brand/><p>{t("footer")}</p><span>© {new Date().getFullYear()} JNV Siddharthnagar</span></div></footer>; }
function Home() {
  const { t } = useTranslation();
  return <><Header/><main>
    <section className="hero"><div className="container hero-grid"><div className="hero-copy"><div className="eyebrow">{t("eyebrow")}</div><h1>{t("heroTitle")}</h1><p className="lead">{t("heroText")}</p><div className="hero-actions"><Link className="button button-primary" to="/login">{t("explore")} <ArrowRight size={16}/></Link><Link className="button button-outline" to="/login">{t("join")}</Link></div></div>
      <div className="community-panel"><div className="eyebrow">{t("community")}</div><CommunityRow icon={<GraduationCap/>} title={t("students")} text={t("studentsText")}/><CommunityRow icon={<Users/>} title={t("alumni")} text={t("alumniText")}/><CommunityRow icon={<BookOpen/>} title={t("staff")} text={t("staffText")}/></div>
    </div></section>
    <section className="container feature-grid"><Feature icon={<GraduationCap/>} title={t("legacy")} text={t("legacyText")}/><Feature icon={<Users/>} title={t("journeys")} text={t("journeysText")}/><Feature icon={<CalendarDays/>} title={t("memories")} text={t("memoriesText")}/></section>
    <section className="container story-strip"><div><div className="eyebrow">NAVODAY FAMILY</div><h2>{t("about")}</h2><p>{t("aboutText")}</p></div><Link className="text-link" to="/about">Discover our story <ArrowRight size={16}/></Link></section>
  </main><Footer/></>;
}
function CommunityRow({icon,title,text}:{icon:React.ReactNode,title:string,text:string}) { return <div className="community-row"><span className="icon-tile">{icon}</span><span><b>{title}</b><small>{text}</small></span></div>; }
function Feature({icon,title,text}:{icon:React.ReactNode,title:string,text:string}) { return <article className="feature-card"><span className="feature-icon">{icon}</span><h3>{title}</h3><p>{text}</p></article>; }
function Login() {
  const { t } = useTranslation(); const [message,setMessage] = useState(""); const navigate = useNavigate();
  return <div className="auth-page"><div className="auth-top"><Brand/><Link to="/" className="text-link">← Back to website</Link></div><div className="auth-card"><div className="auth-symbol">JNV</div><h1>{t("loginTitle")}</h1><p>{t("loginText")}</p><form onSubmit={e=>{e.preventDefault();setMessage(t("demo"));}}><label>{t("email")}<input required type="text" placeholder="name@example.com"/></label><label>{t("password")}<input required type="password" placeholder="••••••••"/></label><div className="form-options"><label className="remember"><input type="checkbox"/>{t("remember")}</label><button type="button" className="text-button" onClick={()=>setMessage("Password recovery will be enabled when authentication is connected.")}>{t("forgot")}</button></div><button className="button button-primary full-width" type="submit"><LogIn size={16}/>{t("signIn")}</button>{message && <div className="notice" role="status">{message}</div>}</form><div className="auth-bottom">New to the alumni network? <button className="text-button" onClick={()=>setMessage("Registration will be enabled in the next implementation milestone.")}>Request registration</button></div></div><p className="auth-foot">JNV Siddharthnagar · Digital Campus</p></div>;
}
const sideItems = [
  {label:"dashboard",icon:<LayoutDashboard/>,path:"/alumni/dashboard"},
  {label:"directory",icon:<Search/>,path:"/alumni/directory"},
  {label:"batch",icon:<Network/>,path:"/alumni/community"},
  {label:"events",icon:<CalendarDays/>,path:"/alumni/events"},
  {label:"mentorship",icon:<HeartHandshake/>,path:"/alumni/mentorship"},
  {label:"contributions",icon:<ShieldCheck/>,path:"/alumni/contributions"},
  {label:"profile",icon:<CircleUserRound/>,path:"/alumni/profile"}
];
function AlumniDashboard() {
  const {t} = useTranslation(); const [active,setActive] = useState("dashboard"); const [mobileOpen,setMobileOpen] = useState(false);
  return <div className="portal"><aside className={mobileOpen?"sidebar sidebar-open":"sidebar"}><Brand/><div className="side-label">ALUMNI PORTAL</div><nav>{sideItems.map(item=><button key={item.label} className={active===item.label?"side-link selected":"side-link"} onClick={()=>{setActive(item.label);setMobileOpen(false);}}>{item.icon}{t(item.label)}</button>)}</nav><div className="sidebar-user"><span className="avatar">AS</span><span><b>Alumni Member</b><small>JNV Siddharthnagar</small></span></div></aside>
    <div className="portal-main"><header className="portal-header"><button className="mobile-menu portal-menu" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle sidebar"><Menu/></button><div className="portal-heading">{t(active)}</div><div className="portal-user"><button className="icon-button" aria-label="Notifications"><Bell size={18}/></button><span className="avatar">AS</span><span className="user-name">Ankit S.</span><ChevronDown size={14}/></div></header>
      <main className="portal-content"><div className="welcome-row"><div><h1>{t("greeting")}, Ankit</h1><p>{t("dashboardText")}</p></div><span className="verified"><ShieldCheck size={14}/>{t("verified")}</span></div>
      <div className="stats-grid"><Stat value="1,250" label={t("totalAlumni")}/><Stat value="12" label={t("upcoming")}/><Stat value="24" label={t("mentorPosts")}/></div>
      <section className="profile-progress card"><div className="between"><b>{t("complete")}</b><strong>65%</strong></div><div className="progress-track"><div/></div><p>{t("completeText")}</p></section>
      <div className="dashboard-grid"><section className="card"><div className="card-heading"><h2>{t("announcements")}</h2><button className="text-button">View all</button></div><div className="announcement"><span className="announcement-mark">N</span><div><b>Alumni Association Updates</b><p>{t("announcementsText")}</p><small>School · Community</small></div></div><div className="announcement"><span className="announcement-mark">J</span><div><b>Stay connected with your batch</b><p>Keep your profile and contact details up to date.</p><small>Alumni Network</small></div></div></section>
      <section className="card"><div className="card-heading"><h2>{t("nextEvent")}</h2><button className="text-button">View all</button></div><div className="event-date"><b>20</b><span>DEC<br/>2026</span></div><h3>{t("eventTitle")}</h3><p className="muted">{t("eventPlace")}</p><button className="button button-outline button-small">Event details <ArrowRight size={14}/></button></section></div>
      <div className="demo-note">Preview workspace · Sample content only · Authentication and API are not connected.</div>
    </main></div></div>;
}
function Stat({value,label}:{value:string,label:string}) {return <div className="stat-card"><strong>{value}</strong><span>{label}</span></div>;}
function SimplePage({title}:{title:string}) {return <><Header/><main className="container simple-page"><div className="eyebrow">JNV SIDDHARTHNAGAR · DIGITAL CAMPUS</div><h1>{title}</h1><p>This section is planned for the next implementation milestone.</p><Link className="button button-primary" to="/">Return home</Link></main><Footer/></>;}
export default function App() { return <Routes><Route path="/" element={<Home/>}/><Route path="/login" element={<Login/>}/><Route path="/alumni/dashboard" element={<AlumniDashboard/>}/><Route path="/about" element={<SimplePage title="About our school"/>}/><Route path="/alumni" element={<SimplePage title="Alumni network"/>}/><Route path="/events" element={<SimplePage title="Events and reunions"/>}/><Route path="/stories" element={<SimplePage title="Alumni stories"/>}/><Route path="*" element={<SimplePage title="Page not found"/>}/></Routes>; }