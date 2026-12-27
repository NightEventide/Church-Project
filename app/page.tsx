"use client";

import { useState } from "react";

type Role = "Student" | "Teacher" | "Admin";
type Page = "Home" | "Journal" | "Groups" | "Events" | "People";

const nav: { page: Page; icon: string }[] = [
  { page: "Home", icon: "⌂" },
  { page: "Journal", icon: "✎" },
  { page: "Groups", icon: "♧" },
  { page: "Events", icon: "▦" },
  { page: "People", icon: "◉" },
];

const events = [
  { day: "19", month: "NOV", title: "Community dinner", detail: "Thursday · 6:30 PM · Fellowship Hall", label: "Community" },
  { day: "22", month: "NOV", title: "Sunday worship service", detail: "Sunday · 9:30 AM · Main hall", label: "Worship" },
  { day: "25", month: "NOV", title: "Young adults meetup", detail: "Wednesday · 7:00 PM · The Commons", label: "Groups" },
];

function Brand() {
  return <div className="brand"><span className="brand-mark">✝</span><span><b>Haven</b><small>CHURCH COMMUNITY</small></span></div>;
}

export default function Home() {
  const [view, setView] = useState<"signin" | "home">("signin");
  const [mode, setMode] = useState<"Log in" | "Sign up">("Log in");
  const [role, setRole] = useState<Role>("Student");
  const [page, setPage] = useState<Page>("Home");
  const [reflection, setReflection] = useState("");
  const [notice, setNotice] = useState("");

  const enter = () => setView("home");

  if (view === "signin") return (
    <main className="signin-layout">
      <section className="signin-panel">
        <div className="signin-box">
          <Brand />
          <div className="signin-heading"><h1>{mode === "Log in" ? "Welcome back" : "Join your community"}</h1><p>Sign in to continue to your church community.</p></div>
          <div className="auth-tabs"><button className={mode === "Log in" ? "chosen" : ""} onClick={() => setMode("Log in")}>Log in</button><button className={mode === "Sign up" ? "chosen" : ""} onClick={() => setMode("Sign up")}>Sign up</button></div>
          <form className="signin-form" onSubmit={(event) => { event.preventDefault(); enter(); }}>
            {mode === "Sign up" && <label>Your name<input required placeholder="Your name" /></label>}
            <label>Email address<input required type="email" placeholder="you@example.com" /></label>
            <label>Password<input required type="password" placeholder="Enter your password" /></label>
            {mode === "Sign up" && <label>Join as<select value={role} onChange={(event) => setRole(event.target.value as Role)}><option>Student</option><option>Teacher</option><option>Admin</option></select></label>}
            <button className="button-primary" type="submit">{mode}</button>
          </form>
          <p className="switch-mode">{mode === "Log in" ? "New to Haven?" : "Already have an account?"} <button onClick={() => setMode(mode === "Log in" ? "Sign up" : "Log in")}>{mode === "Log in" ? "Create an account" : "Log in"}</button></p>
          <button className="preview-link" onClick={enter}>Preview the community →</button>
        </div>
      </section>
      <aside className="signin-story"><span className="story-kicker">A PLACE TO BELONG</span><div><h2>Faith grows<br />better together.</h2><p>Stay connected with your church community, find upcoming gatherings, and make room for reflection.</p></div><blockquote>“Let us consider how we may spur one another on toward love and good deeds.”<b>HEBREWS 10:24</b></blockquote></aside>
    </main>
  );

  const title = page === "Home" ? "Good morning, Jordan" : page === "People" ? `${role} space` : page;
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <Brand /><span className="nav-caption">YOUR COMMUNITY</span>
        {nav.map((item) => <button key={item.page} className={`nav-link ${page === item.page ? "selected" : ""}`} onClick={() => setPage(item.page)}><span>{item.icon}</span>{item.page}</button>)}
        <div className="sidebar-spacer" />
        <div className="side-help"><b>Need a hand?</b><p>Find answers and learn how to use your church space.</p></div>
        <div className="side-profile"><span>JD</span><div><b>Jordan Davis</b><small>{role} · Haven</small></div><button onClick={() => setView("signin")}>↪</button></div>
      </aside>
      <section className="main-area">
        <header className="topbar"><Brand /><div className="topbar-right"><span className="preview-label">Preview as</span><select aria-label="Preview role" value={role} onChange={(event) => setRole(event.target.value as Role)}><option>Student</option><option>Teacher</option><option>Admin</option></select><button className="top-icon" aria-label="Notifications">♧</button></div></header>
        <div className="page-content">
          <div className="breadcrumb">Haven <span>/</span> {page}</div>
          <div className="page-heading"><div><span className="kicker">MONDAY, NOVEMBER 16, 2026</span><h1>{title}</h1><p>Here’s what’s happening in your church community.</p></div><button className="button-primary" onClick={() => setPage(role === "Student" ? "Journal" : "People")}>＋ Explore {role.toLowerCase()} tools</button></div>
          {page === "Journal" ? <section className="journal-page"><span className="kicker">A MOMENT TO REFLECT</span><h2>Your weekly reflection</h2><p>Take a quiet moment to notice where you found hope this week.</p><label htmlFor="journal-text">What has been on your heart?</label><textarea id="journal-text" value={reflection} onChange={(event) => { setReflection(event.target.value); setNotice(""); }} placeholder="Write a thought, a prayer, or a moment you want to remember…" /><div className="journal-actions"><span>♧ Your reflection is private in this preview.</span><button className="button-primary" disabled={!reflection.trim()} onClick={() => setNotice("Reflection saved in this preview.")}>Save reflection</button></div>{notice && <p className="saved-note">{notice}</p>}</section> : <>
            <div className="stat-grid"><article><span className="stat-icon">♧</span><p>Community members</p><strong>248</strong><small>↗ 12 added this month</small></article><article><span className="stat-icon">▦</span><p>Upcoming events</p><strong>6</strong><small>Across the next 30 days</small></article><article><span className="stat-icon">♡</span><p>Volunteer teams</p><strong>14</strong><small>Serving across the community</small></article><article><span className="stat-icon">◷</span><p>Next gathering</p><strong>9:30</strong><small>Sunday service · Main hall</small></article></div>
            <section className="welcome-banner"><div><span className="kicker light">THIS WEEK AT HAVEN</span><h2>Make room for community.</h2><p>Sunday service is coming up. Invite someone to join you.</p></div><button onClick={() => setPage("Groups")}>View community →</button></section>
            <div className="cards-grid"><section className="card events-card"><div className="card-head"><div><h2>Upcoming events</h2><p>Gatherings and moments to look forward to</p></div><button onClick={() => setPage("Events")}>View calendar →</button></div>{events.map((event) => <article className="event-row" key={event.title}><div className="date-box"><b>{event.day}</b><small>{event.month}</small></div><div className="event-description"><b>{event.title}</b><small>{event.detail}</small></div><span className="event-tag">{event.label}</span></article>)}</section>
              <section className="card notes-card"><div className="card-head"><div><h2>Community notes</h2><p>A few updates from your people</p></div><button>See all →</button></div><article className="note-row"><span className="note-avatar">AM</span><div><b>Alex Morgan <small>2h</small></b><p>Thanks everyone who helped with the food drive. We collected 86 bags!</p></div></article><article className="note-row"><span className="note-avatar green">SK</span><div><b>Sarah Kim <small>5h</small></b><p>Small group sign-ups for December are now open.</p></div></article><article className="note-row"><span className="note-avatar rose">MT</span><div><b>Michael Tan <small>1d</small></b><p>Looking forward to seeing everyone this Sunday.</p></div></article></section></div>
            <section className="reflection-card"><div><span className="kicker">A MOMENT TO REFLECT</span><h2>Your weekly reflection</h2><p>Take a quiet moment to notice where you found hope this week.</p></div><span className="privacy-chip">♧ Only you can see this</span><button className="button-primary" onClick={() => setPage("Journal")}>Write a reflection →</button></section>
          </>}
          <section className="role-section"><div><span className="kicker">HAVEN COMMUNITY</span><h2>Explore by role</h2><p>Preview the spaces your church team can use.</p></div>{(["Admin", "Teacher", "Student"] as const).map((item) => <button className={`role-card ${role === item ? "current" : ""}`} key={item} onClick={() => setRole(item)}><span className="role-mark">{item === "Admin" ? "⌘" : item === "Teacher" ? "▤" : "✦"}</span><span><b>{item}</b><small>{item === "Admin" ? "Manage your community" : item === "Teacher" ? "Guide classes and reflections" : "Write and revisit journals"}</small></span><strong>→</strong></button>)}</section>
        </div>
      </section>
      <nav className="mobile-nav" aria-label="Main navigation">{nav.slice(0, 5).map((item) => <button key={item.page} className={page === item.page ? "selected" : ""} onClick={() => setPage(item.page)}><span>{item.icon}</span>{item.page}</button>)}</nav>
    </main>
  );
}
