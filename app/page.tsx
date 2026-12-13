"use client";

import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowRight, BookHeart, CalendarDays, Check,
  ChevronDown, CircleHelp, Clock3, CloudSun, Flower2, Heart, Home,
  Leaf, Menu, MessageCircleHeart, Moon, MoreHorizontal, Plus, Search,
  Send, Settings, ShieldCheck, Sparkles, Sun, Wind, X, Zap
} from "lucide-react";

type Mood = { name: string; face: string; note: string; color: string };
const moods: Mood[] = [
  { name: "Amazing", face: "😄", note: "On top of the world", color: "#f4c96b" },
  { name: "Good", face: "🙂", note: "Things feel okay", color: "#a9c99b" },
  { name: "Okay", face: "😐", note: "Taking it as it comes", color: "#b8c8bd" },
  { name: "Low", face: "😔", note: "A little heavy today", color: "#aab8d8" },
  { name: "Rough", face: "😣", note: "Today is a lot", color: "#d5a8a0" },
];
const navItems = [
  { label: "Overview", icon: Home },
  { label: "Mood tracker", icon: Activity },
  { label: "My journal", icon: BookHeart },
  { label: "Self-care", icon: Heart },
  { label: "Insights", icon: Sparkles },
];

export default function HomePage() {
  const [active, setActive] = useState("Overview");
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [checked, setChecked] = useState<string[]>(["water"]);
  const [journal, setJournal] = useState("");
  const [savedEntry, setSavedEntry] = useState("");
  const [breathing, setBreathing] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const tasks = [
    { id: "water", title: "Drink a glass of water", detail: "A little refresh", icon: "💧", time: "2 min" },
    { id: "outside", title: "Step outside for fresh air", detail: "Let the light in", icon: "🌿", time: "5 min" },
    { id: "stretch", title: "Stretch your shoulders", detail: "Release some tension", icon: "🧘", time: "3 min" },
  ];
  const progress = Math.round((checked.length / tasks.length) * 100);
  const today = useMemo(() => new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(new Date()), []);

  function toggleTask(id: string) {
    setChecked(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]);
  }

  const sidebar = (
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark"><Flower2 size={22} strokeWidth={1.8}/></span><span>bloom<span className="brand-dot">.</span></span></div>
      <div className="workspace-label">YOUR SPACE</div>
      <nav className="nav-list">
        {navItems.map(item => {
          const Icon = item.icon;
          return <button key={item.label} className={`nav-item ${active === item.label ? "active" : ""}`} onClick={() => { setActive(item.label); setMobileOpen(false); }}><Icon size={18}/><span>{item.label}</span>{item.label === "My journal" && <span className="nav-count">1</span>}</button>;
        })}
      </nav>
      <div className="sidebar-bottom">
        <div className="support-card"><div className="support-icon"><Heart size={17}/></div><strong>A gentle reminder</strong><p>You don't have to have it all figured out today.</p><span>Take it one moment at a time.</span></div>
        <button className="nav-item settings-item" onClick={() => setActive("Settings")}><Settings size={18}/>Settings</button>
        <div className="profile-row"><div className="avatar">G</div><div className="profile-copy"><strong>Your space</strong><span>Personal wellness</span></div><MoreHorizontal size={18} className="muted-icon"/></div>
      </div>
    </aside>
  );

  return (
    <main className="app-shell">
      {mobileOpen && <div className="mobile-backdrop" onClick={() => setMobileOpen(false)} />}
      {sidebar}
      <section className="main-panel">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Open menu"><Menu size={20}/></button>
          <div className="breadcrumb">Your space <span>/</span> <strong>{active}</strong></div>
          <div className="top-actions"><span className="today-label"><CalendarDays size={15}/>{today}</span><button className="icon-button" aria-label="Help"><CircleHelp size={19}/></button><div className="top-avatar">G</div></div>
        </header>

        <div className="page-content">
          {active === "Overview" ? (
            <>
              <div className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line"/> A MOMENT FOR YOU</div><h1>A little space to <em>bloom.</em></h1><p className="welcome-sub">You showed up today. That’s a lovely place to start.</p></div><div className="sun-art"><div className="sun-circle"><Sun size={31}/></div><span className="sparkle s1">✳</span><span className="sparkle s2">✦</span><span className="sparkle s3">·</span></div></div>

              <section className="checkin-card">
                <div className="checkin-copy"><div className="card-kicker">DAILY CHECK-IN <span className="tiny-dot"/></div><h2>How are you feeling today?</h2><p>There’s no right or wrong answer. Just notice what’s here.</p></div>
                <div className="mood-options">{moods.map(m => <button key={m.name} className={`mood-option ${selectedMood === m.name ? "chosen" : ""}`} onClick={() => setSelectedMood(m.name)}><span className="mood-face">{m.face}</span><span>{m.name}</span></button>)}</div>
                {selectedMood && <div className="mood-confirm"><span>Thanks for checking in. You’re feeling <strong>{selectedMood.toLowerCase()}</strong> today.</span><button onClick={() => setActive("Mood tracker")}>View mood tracker <ArrowRight size={14}/></button></div>}
              </section>

              <div className="section-heading"><div><div className="card-kicker">GENTLE PROGRESS</div><h2>Small steps count</h2></div><button className="text-link" onClick={() => setActive("Self-care")}>See all activities <ArrowRight size={15}/></button></div>
              <div className="content-grid">
                <section className="tasks-card">
                  <div className="tasks-top"><div><h3>Your little wins</h3><p>Kind things you can do for yourself today.</p></div><div className="progress-ring" style={{background:`conic-gradient(#72947d ${progress * 3.6}deg, #e9eee7 0deg)`}}><div>{checked.length}<small>/3</small></div></div></div>
                  <div className="task-list">{tasks.map(t => <button key={t.id} className={`task-row ${checked.includes(t.id) ? "task-done" : ""}`} onClick={() => toggleTask(t.id)}><span className="task-emoji">{t.icon}</span><span className="task-text"><strong>{t.title}</strong><small>{t.detail}</small></span><span className="task-time">{t.time}</span><span className="task-check">{checked.includes(t.id) && <Check size={14}/>}</span></button>)}</div>
                  <div className="progress-caption"><span>{checked.length === 3 ? "You did all three. Lovely work!" : "Every small step is a win."}</span><strong>{progress}%</strong></div><div className="progress-bar"><span style={{width:`${progress}%`}}/></div>
                </section>

                <section className="journal-card">
                  <div className="journal-illustration"><BookHeart size={22}/><span className="journal-star">✦</span></div><div className="card-kicker">A SPACE TO UNLOAD</div><h3>What's on your mind?</h3><p>Let your thoughts land somewhere. This page is yours.</p><textarea value={journal} onChange={e => setJournal(e.target.value)} placeholder="Today, I'm feeling..." rows={3}/><div className="journal-footer"><span>{journal.length} characters</span><button className="primary-button" disabled={!journal.trim()} onClick={() => {setSavedEntry(journal);setJournal("");}}>Save reflection <ArrowRight size={14}/></button></div>{savedEntry && <div className="saved-note"><Check size={14}/> Your reflection was added to this session.</div>}</section>
              </div>

              <div className="bottom-grid">
                <section className="breath-card"><div className="breath-copy"><div className="card-kicker">PAUSE & RESET</div><h3>A moment to breathe</h3><p>A tiny pause can make a little room for calm. No rush, no pressure.</p><button className="breath-button" onClick={() => setBreathing(!breathing)}>{breathing ? <><X size={15}/> End exercise</> : <><Wind size={16}/> { "Try a breathing exercise" } <ArrowRight size={14}/></>}</button></div><div className={`breath-orb ${breathing ? "breathing" : ""}`}><div className="orb-inner"><Wind size={25}/><span>{breathing ? "Breathe in…" : "Just pause"}</span></div></div>{breathing && <div className="breath-hint">Follow the circle: breathe in gently, then breathe out slowly.</div>}</section>
                <section className="quote-card"><div className="quote-mark">“</div><blockquote>You are allowed to be both a masterpiece and a work in progress.</blockquote><div className="quote-author"><span/> A LITTLE NOTE FOR TODAY</div><div className="quote-leaf"><Leaf size={48}/></div></section>
              </div>
              <footer className="page-footer"><span><ShieldCheck size={14}/> Your wellbeing, at your own pace.</span><span>Bloom is a wellness companion, not a substitute for professional care.</span></footer>
            </>
          ) : (
            <section className="section-placeholder">
              <div className="placeholder-icon"><Flower2 size={28}/></div><div className="eyebrow"><span className="eyebrow-line"/> YOUR BLOOM SPACE</div><h1>{active}</h1><p>{active === "Mood tracker" ? "A gentle place to notice how your days are feeling." : active === "My journal" ? "Your thoughts deserve a soft place to land." : active === "Self-care" ? "Small acts of care, chosen by you." : active === "Insights" ? "Get curious about your patterns, without judgement." : "Make this space feel like yours."}</p>
              {active === "Mood tracker" && <div className="placeholder-panel"><h3>Today's check-in</h3><div className="mood-options">{moods.map(m=><button key={m.name} className={`mood-option ${selectedMood===m.name?"chosen":""}`} onClick={()=>setSelectedMood(m.name)}><span className="mood-face">{m.face}</span><span>{m.name}</span></button>)}</div>{selectedMood && <p className="inline-success">Today’s mood: {selectedMood}</p>}</div>}
              {active === "My journal" && <div className="placeholder-panel"><h3>New reflection</h3><textarea className="large-journal" value={journal} onChange={e=>setJournal(e.target.value)} placeholder="Start wherever you are..." rows={6}/><button className="primary-button" disabled={!journal.trim()} onClick={()=>{setSavedEntry(journal);setJournal("");}}>Save reflection <ArrowRight size={14}/></button>{savedEntry && <p className="inline-success">Your latest reflection is saved for this session.</p>}</div>}
              {active === "Self-care" && <div className="placeholder-panel"><h3>Choose a gentle step</h3>{tasks.map(t=><button key={t.id} className="task-row" onClick={()=>toggleTask(t.id)}><span className="task-emoji">{t.icon}</span><span className="task-text"><strong>{t.title}</strong><small>{t.detail}</small></span><span className="task-check">{checked.includes(t.id)&&<Check size={14}/>}</span></button>)}</div>}
              {active === "Insights" && <div className="placeholder-panel insight-placeholder"><Sparkles size={25}/><h3>Your story is still unfolding</h3><p>As you check in over time, your mood patterns and reflections can help you notice what supports you. Your entries are not stored yet in this prototype.</p></div>}
              {active === "Settings" && <div className="placeholder-panel"><h3>Your preferences</h3><p>This prototype keeps your interactions in the current browser session. Account and privacy settings will arrive in a later build.</p></div>}
              <button className="back-button" onClick={()=>setActive("Overview")}> <ArrowRight size={15}/> Back to overview</button>
            </section>
          )}
        </div>
      </section>
    </main>
  );
}
