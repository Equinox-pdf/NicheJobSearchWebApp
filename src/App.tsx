import { useEffect, useState } from "react"

type View = "home" | "connect" | "analyzing" | "results" | "jobs"
type AuthMode = "login" | "signup"

const platforms = [
  {
    name: "Instagram",
    mark: "IG",
    color: "#BE369D",
    detail: "Creative interests & follows",
  },
  {
    name: "TikTok",
    mark: "TT",
    color: "#191B1C",
    detail: "Content & watch patterns",
  },
  {
    name: "YouTube",
    mark: "YT",
    color: "#E74643",
    detail: "Subscriptions & history",
  },
  {
    name: "X / Twitter",
    mark: "X",
    color: "#192761",
    detail: "Topics & communities",
  },
  {
    name: "Snapchat",
    mark: "SC",
    color: "#9A64AC",
    detail: "Discover interests",
  },
]

const careers = [
  {
    title: "Brand Strategist",
    match: 94,
    tag: "Top match",
    description:
      "Turn cultural trends and audience behavior into memorable brand stories and creative direction.",
    reasons: ["Visual storytelling", "Trend intuition", "Culture & fashion"],
    color: "#E74643",
  },
  {
    title: "Social Impact Producer",
    match: 89,
    tag: "Strong match",
    description:
      "Shape digital campaigns and content that help mission-led organizations move people to action.",
    reasons: ["Community building", "Social causes", "Content creation"],
    color: "#9A64AC",
  },
  {
    title: "UX Researcher",
    match: 84,
    tag: "Worth exploring",
    description:
      "Study what people need and translate those insights into more useful, intuitive digital products.",
    reasons: ["Human behavior", "Curiosity", "Pattern spotting"],
    color: "#526BBD",
  },
]

const jobListings = [
  {
    company: "Monks",
    initials: "M",
    title: "Junior Brand Strategist",
    location: "New York, NY · Hybrid",
    source: "LinkedIn",
    posted: "2d ago",
    match: 96,
  },
  {
    company: "Daybreak Studio",
    initials: "DS",
    title: "Associate Creative Strategist",
    location: "Remote · United States",
    source: "Indeed",
    posted: "Today",
    match: 92,
  },
  {
    company: "Kinship",
    initials: "K",
    title: "Brand & Culture Coordinator",
    location: "Austin, TX · Hybrid",
    source: "Handshake",
    posted: "3d ago",
    match: 88,
  },
]

function Icon({
  name,
  size = 20,
}: {
  name: "arrow" | "spark" | "check" | "lock" | "search" | "bookmark" | "back" | "close"
  size?: number
}) {
  const paths = {
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    spark: (
      <path d="m12 2 1.5 5.2L19 9l-5.5 1.8L12 16l-1.5-5.2L5 9l5.5-1.8L12 2Zm7 13 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z" />
    ),
    check: <path d="m5 12 4 4L19 6" />,
    lock: <path d="M6.5 10V7a5.5 5.5 0 0 1 11 0v3M5 10h14v11H5V10Z" />,
    search: <path d="m20 20-4.7-4.7m2.2-5.8a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z" />,
    bookmark: <path d="M6 3h12v18l-6-4-6 4V3Z" />,
    back: <path d="m15 18-6-6 6-6" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
  }

  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      {paths[name]}
    </svg>
  )
}

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <button className="logo" onClick={onClick} aria-label="Niche home">
      <span className="logo-mark">
        <span />
        <span />
        <span />
      </span>
      <span>niche</span>
    </button>
  )
}

function Header({
  onLogin,
  onHome,
  minimal = false,
}: {
  onLogin: () => void
  onHome: () => void
  minimal?: boolean
}) {
  return (
    <header className="site-header">
      <Logo onClick={onHome} />
      {!minimal && (
        <div className="header-actions">
          <span className="header-note">Already exploring?</span>
          <button className="text-button" onClick={onLogin}>
            Log in
          </button>
        </div>
      )}
      {minimal && (
        <span className="private-note">
          <Icon name="lock" size={15} /> Your data stays private
        </span>
      )}
    </header>
  )
}

function Home({
  onStart,
  onLogin,
}: {
  onStart: () => void
  onLogin: () => void
}) {
  return (
    <main className="home">
      <Header onLogin={onLogin} onHome={() => undefined} />
      <section className="hero">
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <div className="hero-copy">
          <div className="eyebrow">
            <Icon name="spark" size={15} /> Careers, but personal
          </div>
          <h1>Your interests already know where you belong.</h1>
          <p className="hero-sub">
            Skip the generic career quiz. Niche reads the patterns in what you
            actually love online to uncover work that feels like you.
          </p>
          <button className="primary-button hero-button" onClick={onStart}>
            Start your search <Icon name="arrow" />
          </button>
          <p className="microcopy">Free to explore · Takes about 3 minutes</p>
        </div>

        <div className="signal-card card-a">
          <span className="signal-icon coral">
            <Icon name="spark" size={18} />
          </span>
          <div>
            <strong>Creative culture</strong>
            <small>Strong signal</small>
          </div>
          <span className="signal-meter">
            <i style={{ width: "86%" }} />
          </span>
        </div>
        <div className="signal-card card-b">
          <span className="signal-icon purple">#</span>
          <div>
            <strong>Emerging trends</strong>
            <small>Frequent interest</small>
          </div>
          <span className="signal-meter">
            <i style={{ width: "73%" }} />
          </span>
        </div>
        <div className="signal-card card-c">
          <span className="signal-icon blue">◎</span>
          <div>
            <strong>Human behavior</strong>
            <small>Growing interest</small>
          </div>
          <span className="signal-meter">
            <i style={{ width: "64%" }} />
          </span>
        </div>
      </section>
      <section className="how-it-works">
        <div className="section-intro">
          <span>How it works</span>
          <h2>Built around your real interests, not a box to check.</h2>
        </div>
        <div className="steps">
          <article>
            <b>01</b>
            <h3>Connect your world</h3>
            <p>
              Choose the social accounts that best reflect what you care about.
            </p>
          </article>
          <article>
            <b>02</b>
            <h3>We find the signal</h3>
            <p>
              Our algorithm maps the themes, skills, and communities unique to
              you.
            </p>
          </article>
          <article>
            <b>03</b>
            <h3>Meet your next move</h3>
            <p>
              Explore career paths and live roles selected for your personal
              pattern.
            </p>
          </article>
        </div>
      </section>
    </main>
  )
}

function AuthModal({
  initialMode,
  onClose,
  onSuccess,
}: {
  initialMode: AuthMode
  onClose: () => void
  onSuccess: () => void
}) {
  const [mode, setMode] = useState<AuthMode>(initialMode)
  const [method, setMethod] = useState<"email" | "phone">("email")
  const [value, setValue] = useState("")
  const [password, setPassword] = useState("")

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        className="auth-modal"
        role="dialog"
        aria-modal="true"
        aria-label={mode === "signup" ? "Create account" : "Log in"}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <Icon name="close" />
        </button>
        <Logo />
        <div className="auth-heading">
          <p>
            {mode === "signup"
              ? "Your next chapter starts here"
              : "Welcome back"}
          </p>
          <h2>
            {mode === "signup" ? "Create your account" : "Continue your search"}
          </h2>
        </div>
        <div className="method-tabs">
          <button
            className={method === "email" ? "active" : ""}
            onClick={() => setMethod("email")}
          >
            Email
          </button>
          <button
            className={method === "phone" ? "active" : ""}
            onClick={() => setMethod("phone")}
          >
            Phone
          </button>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onSuccess()
          }}
        >
          <label>
            {method === "email" ? "Email address" : "Phone number"}
            <input
              required
              type={method === "email" ? "email" : "tel"}
              placeholder={
                method === "email" ? "you@example.com" : "(555) 000-0000"
              }
              value={value}
              onChange={(event) => setValue(event.target.value)}
            />
          </label>
          <label>
            Password
            <input
              required
              minLength={6}
              type="password"
              placeholder="At least 6 characters"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          <button className="primary-button full-button" type="submit">
            {mode === "signup" ? "Create account" : "Log in"}{" "}
            <Icon name="arrow" />
          </button>
        </form>
        <p className="auth-switch">
          {mode === "signup" ? "Already have an account?" : "New to Niche?"}{" "}
          <button
            onClick={() => setMode(mode === "signup" ? "login" : "signup")}
          >
            {mode === "signup" ? "Log in" : "Create one"}
          </button>
        </p>
        <p className="legal">
          By continuing, you agree to our Terms and Privacy Policy.
        </p>
      </div>
    </div>
  )
}

function Connect({
  connected,
  setConnected,
  onContinue,
  onHome,
}: {
  connected: string[]
  setConnected: (items: string[]) => void
  onContinue: () => void
  onHome: () => void
}) {
  const toggle = (name: string) =>
    setConnected(
      connected.includes(name)
        ? connected.filter((item) => item !== name)
        : [...connected, name],
    )

  return (
    <main className="app-page">
      <Header onLogin={() => undefined} onHome={onHome} minimal />
      <div className="progress-bar">
        <span style={{ width: "40%" }} />
      </div>
      <section className="connect-wrap">
        <div className="step-label">Step 1 of 2</div>
        <h1>What shapes your world?</h1>
        <p className="page-lead">
          Connect at least two platforms. We only look for interest
          patterns—never private messages or personal conversations.
        </p>
        <div className="platform-list">
          {platforms.map((platform) => {
            const isConnected = connected.includes(platform.name)
            return (
              <button
                className={`platform-row ${isConnected ? "connected" : ""}`}
                key={platform.name}
                onClick={() => toggle(platform.name)}
              >
                <span
                  className="platform-mark"
                  style={{ backgroundColor: platform.color }}
                >
                  {platform.mark}
                </span>
                <span className="platform-info">
                  <strong>{platform.name}</strong>
                  <small>{platform.detail}</small>
                </span>
                <span className="connect-action">
                  {isConnected ? (
                    <>
                      <Icon name="check" size={17} /> Connected
                    </>
                  ) : (
                    "Connect"
                  )}
                </span>
              </button>
            )
          })}
        </div>
        <div className="connect-footer">
          <span>
            {connected.length} of {platforms.length} connected
          </span>
          <button
            className="primary-button"
            disabled={connected.length < 2}
            onClick={onContinue}
          >
            Find my matches <Icon name="arrow" />
          </button>
        </div>
      </section>
    </main>
  )
}

function Analyzing() {
  return (
    <main className="analyzing">
      <Logo />
      <div className="analysis-visual">
        <div className="pulse-ring ring-1" />
        <div className="pulse-ring ring-2" />
        <div className="pulse-ring ring-3" />
        <div className="analysis-core">
          <Icon name="spark" size={30} />
        </div>
        <span className="floating-dot dot-1" />
        <span className="floating-dot dot-2" />
        <span className="floating-dot dot-3" />
      </div>
      <span className="step-label light">Finding your signal</span>
      <h1>Connecting the dots...</h1>
      <p>We’re mapping your interests to thousands of career paths.</p>
      <div className="loading-line">
        <span />
      </div>
    </main>
  )
}

function Results({
  onJobs,
  onHome,
}: {
  onJobs: () => void
  onHome: () => void
}) {
  return (
    <main className="app-page results-page">
      <Header onLogin={() => undefined} onHome={onHome} minimal />
      <section className="results-wrap">
        <div className="results-heading">
          <div>
            <div className="eyebrow">
              <Icon name="spark" size={15} /> Your interest map is ready
            </div>
            <h1>You’re a cultural connector.</h1>
            <p>
              Your strongest paths blend creative instincts, people insight, and
              a sharp eye for what’s next.
            </p>
          </div>
          <div className="interest-map" aria-label="Top interest signals">
            <span style={{ background: "#E74643" }}>culture</span>
            <span style={{ background: "#9A64AC" }}>stories</span>
            <span style={{ background: "#526BBD" }}>people</span>
          </div>
        </div>
        <div className="results-label">
          <span>Your career matches</span>
          <small>Based on your unique interest pattern</small>
        </div>
        <div className="career-grid">
          {careers.map((career, index) => (
            <article
              className={`career-card ${index === 0 ? "featured" : ""}`}
              key={career.title}
            >
              <div className="card-top">
                <span
                  className="match-tag"
                  style={{
                    color: career.color,
                    backgroundColor: `${career.color}14`,
                  }}
                >
                  {career.tag}
                </span>
                <strong className="match-score">
                  {career.match}
                  <small>%</small>
                </strong>
              </div>
              <h2>{career.title}</h2>
              <p>{career.description}</p>
              <div className="reason-list">
                {career.reasons.map((reason) => (
                  <span key={reason}>{reason}</span>
                ))}
              </div>
              <button
                className={
                  index === 0 ? "primary-button full-button" : "outline-button"
                }
                onClick={onJobs}
              >
                Explore open roles <Icon name="arrow" size={18} />
              </button>
            </article>
          ))}
        </div>
        <p className="results-footnote">
          Not feeling these yet? Your recommendations get sharper as you explore
          and save roles.
        </p>
      </section>
    </main>
  )
}

function Jobs({ onBack, onHome }: { onBack: () => void onHome: () => void }) {
  const [saved, setSaved] = useState<string[]>([])
  return (
    <main className="app-page jobs-page">
      <Header onLogin={() => undefined} onHome={onHome} minimal />
      <section className="jobs-wrap">
        <button className="back-button" onClick={onBack}>
          <Icon name="back" size={18} /> Back to matches
        </button>
        <div className="jobs-heading">
          <div>
            <span className="step-label">Roles for you</span>
            <h1>Brand strategy jobs</h1>
            <p>
              Live roles gathered from across the market, ranked by your fit.
            </p>
          </div>
          <div className="search-box">
            <Icon name="search" size={18} />
            <span>Brand strategy</span>
            <small>United States</small>
          </div>
        </div>
        <div className="source-row">
          <span>Searching across</span>
          <b>LinkedIn</b>
          <b>indeed</b>
          <b>Handshake</b>
          <span className="live-dot">Live</span>
        </div>
        <div className="job-layout">
          <div className="job-list">
            {jobListings.map((job, index) => (
              <article
                className={`job-card ${index === 0 ? "selected" : ""}`}
                key={job.company}
              >
                <span className="company-mark">{job.initials}</span>
                <div className="job-main">
                  <div>
                    <span className="fit-badge">{job.match}% fit</span>
                    <small>{job.posted}</small>
                  </div>
                  <h2>{job.title}</h2>
                  <p>{job.company}</p>
                  <span>{job.location}</span>
                  <small>via {job.source}</small>
                </div>
                <button
                  className={`save-button ${
                    saved.includes(job.title) ? "saved" : ""
                  }`}
                  onClick={() =>
                    setSaved(
                      saved.includes(job.title)
                        ? saved.filter((item) => item !== job.title)
                        : [...saved, job.title],
                    )
                  }
                  aria-label={`Save ${job.title}`}
                >
                  <Icon name="bookmark" size={19} />
                </button>
              </article>
            ))}
          </div>
          <aside className="job-detail">
            <span className="detail-kicker">Why it fits you</span>
            <h2>Your creative and cultural signals line up.</h2>
            <p>
              This role looks for someone who can translate audience insight
              into a clear point of view—the strongest theme in your profile.
            </p>
            <ul>
              <li>
                <Icon name="check" size={16} /> Trend and culture research
              </li>
              <li>
                <Icon name="check" size={16} /> Creative storytelling
              </li>
              <li>
                <Icon name="check" size={16} /> Audience-first thinking
              </li>
            </ul>
            <button className="primary-button full-button">
              View full listing <Icon name="arrow" />
            </button>
            <small>Opens on LinkedIn</small>
          </aside>
        </div>
      </section>
    </main>
  )
}

export default function App() {
  const [view, setView] = useState<View>("home")
  const [auth, setAuth] = useState<AuthMode | null>(null)
  const [connected, setConnected] = useState<string[]>([])

  useEffect(() => {
    if (view !== "analyzing") return
    const timer = window.setTimeout(() => setView("results"), 2200)
    return () => window.clearTimeout(timer)
  }, [view])

  const goHome = () => setView("home")

  return (
    <>
      {view === "home" && (
        <Home
          onStart={() => setAuth("signup")}
          onLogin={() => setAuth("login")}
        />
      )}
      {view === "connect" && (
        <Connect
          connected={connected}
          setConnected={setConnected}
          onContinue={() => setView("analyzing")}
          onHome={goHome}
        />
      )}
      {view === "analyzing" && <Analyzing />}
      {view === "results" && (
        <Results onJobs={() => setView("jobs")} onHome={goHome} />
      )}
      {view === "jobs" && (
        <Jobs onBack={() => setView("results")} onHome={goHome} />
      )}
      {auth && (
        <AuthModal
          initialMode={auth}
          onClose={() => setAuth(null)}
          onSuccess={() => {
            setAuth(null)
            setView("connect")
          }}
        />
      )}
    </>
  )
}
