import { useState, useEffect, useRef } from "react";

const KOFI_URL = "https://ko-fi.com/tomgallagher";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #07090f;
    --bg2: #0d1018;
    --bg3: #141822;
    --card: #111520;
    --border: #1e2535;
    --teal: #2dd4bf;
    --teal-dim: rgba(45,212,191,0.12);
    --gold: #f59e0b;
    --gold-dim: rgba(245,158,11,0.12);
    --rose: #fb7185;
    --text: #e2e8f0;
    --muted: #64748b;
    --accent: #6366f1;
    --green: #4ade80;
    --radius: 14px;
  }

  body { background: var(--bg); color: var(--text); font-family: 'DM Sans', sans-serif; line-height: 1.6; }

  .app { min-height: 100vh; position: relative; overflow-x: hidden; }

  /* Background */
  .bg-gradient {
    position: fixed; inset: 0; pointer-events: none; z-index: 0;
    background: radial-gradient(ellipse 80% 60% at 50% -20%, rgba(45,212,191,0.08) 0%, transparent 60%),
                radial-gradient(ellipse 60% 40% at 80% 100%, rgba(99,102,241,0.06) 0%, transparent 50%);
  }

  .noise {
    position: fixed; inset: 0; pointer-events: none; z-index: 0; opacity: 0.025;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  }

  main { position: relative; z-index: 1; max-width: 900px; margin: 0 auto; padding: 40px 20px 80px; }

  /* Header */
  .header { text-align: center; margin-bottom: 48px; padding-top: 20px; }
  .header-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: var(--teal-dim); border: 1px solid rgba(45,212,191,0.25);
    color: var(--teal); font-size: 12px; font-weight: 500; letter-spacing: 0.08em;
    text-transform: uppercase; padding: 6px 14px; border-radius: 100px;
    margin-bottom: 20px; font-family: 'JetBrains Mono', monospace;
  }
  .header h1 {
    font-family: 'DM Serif Display', serif; font-size: clamp(32px, 5vw, 52px);
    line-height: 1.1; letter-spacing: -0.02em; margin-bottom: 12px;
    background: linear-gradient(135deg, #e2e8f0 0%, var(--teal) 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }
  .header p { color: var(--muted); font-size: 16px; max-width: 500px; margin: 0 auto 24px; }
  .disclaimer {
    background: rgba(245,158,11,0.08); border: 1px solid rgba(245,158,11,0.2);
    border-radius: 10px; padding: 12px 18px; font-size: 13px; color: #b45309;
    max-width: 600px; margin: 0 auto; display: flex; align-items: flex-start; gap: 10px;
  }

  /* Ko-fi bar */
  .kofi-bar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    background: rgba(7,9,15,0.92); backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
    padding: 10px 24px;
  }
  .kofi-brand { font-family: 'DM Serif Display', serif; font-size: 16px; color: var(--teal); }
  .kofi-btn {
    display: inline-flex; align-items: center; gap: 8px;
    background: linear-gradient(135deg, #f59e0b, #ef4444);
    color: white; font-weight: 600; font-size: 13px;
    padding: 8px 16px; border-radius: 100px; border: none; cursor: pointer;
    text-decoration: none; transition: opacity 0.2s, transform 0.2s;
  }
  .kofi-btn:hover { opacity: 0.9; transform: scale(1.04); }

  /* Search area */
  .search-card {
    background: var(--card); border: 1px solid var(--border); border-radius: var(--radius);
    padding: 28px; margin-bottom: 32px; position: relative; overflow: hidden;
  }
  .search-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, var(--teal), transparent);
  }
  .search-label { font-size: 13px; color: var(--muted); margin-bottom: 12px; font-family: 'JetBrains Mono', monospace; }
  .search-row { display: flex; gap: 12px; flex-wrap: wrap; }
  .search-input {
    flex: 1; min-width: 200px; background: var(--bg2); border: 1px solid var(--border);
    border-radius: 10px; padding: 14px 18px; color: var(--text); font-size: 15px;
    font-family: 'DM Sans', sans-serif; outline: none; transition: border 0.2s;
    resize: vertical; min-height: 56px;
  }
  .search-input:focus { border-color: var(--teal); }
  .search-input::placeholder { color: var(--muted); }
  .search-btn {
    background: var(--teal); color: var(--bg); font-weight: 600; font-size: 15px;
    border: none; border-radius: 10px; padding: 14px 28px; cursor: pointer;
    transition: opacity 0.2s, transform 0.2s; white-space: nowrap;
    font-family: 'DM Sans', sans-serif;
  }
  .search-btn:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); }
  .search-btn:disabled { opacity: 0.5; cursor: not-allowed; }

  /* Quick picks */
  .quick-picks { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
  .quick-chip {
    background: var(--bg2); border: 1px solid var(--border); color: var(--muted);
    font-size: 12px; padding: 6px 14px; border-radius: 100px; cursor: pointer;
    transition: all 0.2s; font-family: 'DM Sans', sans-serif;
  }
  .quick-chip:hover { border-color: var(--teal); color: var(--teal); background: var(--teal-dim); }

  /* Loading */
  .loading-card {
    background: var(--card); border: 1px solid var(--border); border-radius: var(--radius);
    padding: 48px; text-align: center;
  }
  .pulse-ring {
    width: 56px; height: 56px; border-radius: 50%;
    border: 2px solid var(--teal); border-top-color: transparent;
    animation: spin 1s linear infinite; margin: 0 auto 20px;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .loading-text { font-family: 'JetBrains Mono', monospace; font-size: 13px; color: var(--teal); }
  .loading-steps { margin-top: 16px; display: flex; flex-direction: column; gap: 6px; }
  .loading-step { font-size: 13px; color: var(--muted); }
  .loading-step.active { color: var(--teal); }

  /* Result sections */
  .result-header { margin-bottom: 32px; }
  .condition-title {
    font-family: 'DM Serif Display', serif; font-size: 38px; color: var(--text);
    letter-spacing: -0.02em; line-height: 1.1; margin: 12px 0 8px;
  }
  .condition-subtitle { color: var(--muted); font-size: 15px; max-width: 600px; }
  .tag {
    display: inline-block; padding: 4px 12px; border-radius: 100px;
    font-size: 12px; font-weight: 600; letter-spacing: 0.05em;
    text-transform: uppercase; font-family: 'JetBrains Mono', monospace;
  }
  .tag-teal { background: var(--teal-dim); color: var(--teal); border: 1px solid rgba(45,212,191,0.3); }
  .tag-gold { background: var(--gold-dim); color: var(--gold); border: 1px solid rgba(245,158,11,0.3); }

  .section-card {
    background: var(--card); border: 1px solid var(--border);
    border-radius: var(--radius); padding: 28px; margin-bottom: 20px;
    animation: fadeUp 0.4s ease forwards;
  }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }

  .section-title {
    font-family: 'DM Serif Display', serif; font-size: 20px; margin-bottom: 16px;
    display: flex; align-items: center; gap: 10px;
  }
  .section-icon { font-size: 20px; }

  /* Tier treatments */
  .tier { margin-bottom: 20px; }
  .tier-label {
    font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.1em;
    text-transform: uppercase; color: var(--muted); margin-bottom: 10px;
    display: flex; align-items: center; gap: 8px;
  }
  .tier-label::after { content: ''; flex: 1; height: 1px; background: var(--border); }
  .tier-items { display: flex; flex-wrap: wrap; gap: 8px; }
  .tier-item {
    background: var(--bg2); border: 1px solid var(--border);
    border-radius: 8px; padding: 8px 14px; font-size: 14px; color: var(--text);
  }
  .tier-1 .tier-item { border-color: rgba(45,212,191,0.2); }
  .tier-2 .tier-item { border-color: rgba(245,158,11,0.2); }
  .tier-3 .tier-item { border-color: rgba(99,102,241,0.2); }
  .tier-4 .tier-item { border-color: rgba(251,113,133,0.2); }

  /* Symptoms list */
  .symptoms-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 8px; }
  .symptom-item {
    background: var(--bg2); border: 1px solid var(--border); border-radius: 8px;
    padding: 10px 14px; font-size: 14px; display: flex; align-items: center; gap: 8px;
  }
  .symptom-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--teal); flex-shrink: 0; }

  /* Website resources */
  .websites-section { margin-bottom: 20px; }
  .category-header {
    display: flex; align-items: center; justify-content: space-between;
    cursor: pointer; padding: 14px 20px; background: var(--bg2);
    border: 1px solid var(--border); border-radius: 10px; margin-bottom: 2px;
    transition: border-color 0.2s;
  }
  .category-header:hover { border-color: var(--teal); }
  .category-header.open { border-radius: 10px 10px 0 0; border-color: var(--teal); }
  .cat-title { font-weight: 600; font-size: 14px; }
  .cat-count { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--muted); }
  .cat-arrow { transition: transform 0.2s; }
  .cat-arrow.open { transform: rotate(180deg); }
  .websites-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 1px; background: var(--border);
    border: 1px solid var(--teal); border-top: none;
    border-radius: 0 0 10px 10px; overflow: hidden;
  }
  .website-item {
    background: var(--card); padding: 12px 16px;
    display: flex; flex-direction: column; gap: 2px;
    text-decoration: none; transition: background 0.15s;
  }
  .website-item:hover { background: var(--bg3); }
  .website-name { font-size: 13px; font-weight: 500; color: var(--teal); }
  .website-desc { font-size: 12px; color: var(--muted); }

  /* Crisis box */
  .crisis-box {
    background: rgba(251,113,133,0.08); border: 1px solid rgba(251,113,133,0.3);
    border-radius: var(--radius); padding: 20px 24px; margin-bottom: 20px;
    display: flex; gap: 16px; align-items: flex-start;
  }
  .crisis-icon { font-size: 24px; flex-shrink: 0; }
  .crisis-text h3 { color: var(--rose); font-size: 15px; font-weight: 600; margin-bottom: 6px; }
  .crisis-text p { font-size: 14px; color: var(--muted); }
  .crisis-numbers { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
  .crisis-num {
    background: rgba(251,113,133,0.1); border: 1px solid rgba(251,113,133,0.2);
    color: var(--rose); padding: 4px 12px; border-radius: 100px;
    font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 600;
  }

  /* Ko-fi bottom */
  .kofi-bottom {
    background: linear-gradient(135deg, rgba(245,158,11,0.08), rgba(239,68,68,0.08));
    border: 1px solid rgba(245,158,11,0.2); border-radius: var(--radius);
    padding: 32px; text-align: center; margin-top: 32px;
  }
  .kofi-bottom h3 { font-family: 'DM Serif Display', serif; font-size: 24px; margin-bottom: 8px; }
  .kofi-bottom p { color: var(--muted); font-size: 14px; margin-bottom: 20px; }
  .kofi-bottom-btn {
    display: inline-flex; align-items: center; gap: 10px;
    background: linear-gradient(135deg, #f59e0b, #ef4444);
    color: white; font-weight: 700; font-size: 16px;
    padding: 14px 32px; border-radius: 100px; text-decoration: none;
    transition: opacity 0.2s, transform 0.2s;
  }
  .kofi-bottom-btn:hover { opacity: 0.9; transform: scale(1.04); }

  /* Reset btn */
  .reset-btn {
    background: transparent; border: 1px solid var(--border); color: var(--muted);
    padding: 10px 20px; border-radius: 8px; cursor: pointer; font-size: 14px;
    font-family: 'DM Sans', sans-serif; transition: all 0.2s; margin-bottom: 24px;
  }
  .reset-btn:hover { border-color: var(--teal); color: var(--teal); }

  .overview-text { font-size: 15px; line-height: 1.8; color: #94a3b8; }
  .cause-list { list-style: none; display: flex; flex-direction: column; gap: 8px; }
  .cause-item { display: flex; align-items: flex-start; gap: 10px; font-size: 14px; color: #94a3b8; }
  .cause-bullet { color: var(--gold); flex-shrink: 0; margin-top: 4px; }

  @media (max-width: 640px) {
    .search-row { flex-direction: column; }
    .condition-title { font-size: 28px; }
    .websites-grid { grid-template-columns: 1fr; }
  }
`;

const QUICK_PICKS = [
  "Depression", "Anxiety", "ADHD", "PTSD", "OCD",
  "Bipolar", "BPD", "Schizophrenia", "Eating Disorder", "Addiction"
];

export default function MentalHealthDoctor() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadStep, setLoadStep] = useState(0);
  const [openCats, setOpenCats] = useState({});
  const textareaRef = useRef(null);

  const LOAD_STEPS = [
    "Analysing symptoms & context...",
    "Cross-referencing DSM-5 criteria...",
    "Building treatment pathway...",
    "Compiling 100 resource websites...",
    "Finalising your guide..."
  ];

  useEffect(() => {
    let interval;
    if (loading) {
      setLoadStep(0);
      interval = setInterval(() => {
        setLoadStep(s => (s + 1) % LOAD_STEPS.length);
      }, 1800);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleSearch = async (q) => {
    const searchQuery = q || query;
    if (!searchQuery.trim()) return;
    setLoading(true);
    setResult(null);
    setOpenCats({});

    const prompt = `You are a compassionate mental health information assistant. The user has asked about: "${searchQuery}"

Return ONLY valid JSON (no markdown, no preamble) with this exact structure:
{
  "condition": "Full Condition Name",
  "also_known_as": "other names or acronym",
  "category": "e.g. Mood Disorder / Anxiety Disorder",
  "overview": "3-4 sentence compassionate overview of the condition",
  "symptoms": ["symptom 1", "symptom 2", ... up to 12 key symptoms],
  "causes": ["biological cause", "psychological cause", "environmental cause", ... up to 8 causes],
  "treatments": {
    "tier1_clinical": ["CBT", "Medication (SSRIs)", "DBT", ... up to 6 clinical treatments],
    "tier2_lifestyle": ["Regular aerobic exercise", "Sleep hygiene protocol", "Mindfulness-based practices", ... up to 6],
    "tier3_community": ["Peer support groups", "Online forums", "Family therapy", ... up to 5],
    "tier4_emerging": ["TMS", "Ketamine therapy research", "Digital therapeutics", ... up to 4]
  },
  "resources": {
    "Crisis & Immediate Help": [
      {"name": "Site Name", "url": "https://...", "desc": "one line description"},
      ... 5 entries
    ],
    "Official Medical & Research": [
      {"name": "...", "url": "https://...", "desc": "..."},
      ... 10 entries
    ],
    "Therapy Directories": [
      {"name": "...", "url": "https://...", "desc": "..."},
      ... 10 entries
    ],
    "Support Communities & Forums": [
      {"name": "...", "url": "https://...", "desc": "..."},
      ... 15 entries
    ],
    "Self-Help Tools & Apps": [
      {"name": "...", "url": "https://...", "desc": "..."},
      ... 10 entries
    ],
    "Education & Psychoeducation": [
      {"name": "...", "url": "https://...", "desc": "..."},
      ... 15 entries
    ],
    "Books & Reading Resources": [
      {"name": "...", "url": "https://...", "desc": "..."},
      ... 10 entries
    ],
    "Podcasts & Video": [
      {"name": "...", "url": "https://...", "desc": "..."},
      ... 10 entries
    ],
    "Medication Information": [
      {"name": "...", "url": "https://...", "desc": "..."},
      ... 5 entries
    ],
    "Recovery Stories & Hope": [
      {"name": "...", "url": "https://...", "desc": "..."},
      ... 10 entries
    ]
  },
  "disclaimer": "This is educational information only. Please consult a qualified mental health professional for diagnosis and treatment."
}

Populate ALL 100 website entries with real, well-known websites. Return ONLY the JSON object.`;

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 4000,
          messages: [{ role: "user", content: prompt }]
        })
      });
      const data = await response.json();
      const text = data.content?.map(b => b.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setResult(parsed);
      // Open first category by default
      if (parsed.resources) {
        const firstCat = Object.keys(parsed.resources)[0];
        setOpenCats({ [firstCat]: true });
      }
    } catch (err) {
      console.error(err);
      setResult({ error: "Something went wrong. Please try again." });
    }
    setLoading(false);
  };

  const totalWebsites = (resources) =>
    resources ? Object.values(resources).reduce((sum, arr) => sum + arr.length, 0) : 0;

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="bg-gradient" />
        <div className="noise" />

        {/* Ko-fi top bar */}
        <div className="kofi-bar">
          <span className="kofi-brand">🧠 MindGuide</span>
          <a href={KOFI_URL} target="_blank" rel="noopener noreferrer" className="kofi-btn">
            ☕ Support on Ko-fi
          </a>
        </div>

        <main style={{ paddingTop: 80 }}>
          {/* Header */}
          <div className="header">
            <div className="header-badge">
              <span>⬤</span> AI-Powered Mental Health Resource
            </div>
            <h1>Your Mental Health<br />Guide & Resource Hub</h1>
            <p>Compassionate information on any mental health condition — symptoms, treatments, reversals, and 100 curated resources.</p>
            <div className="disclaimer">
              <span>⚠️</span>
              <span>This tool provides educational information only — not medical diagnosis or treatment. Always consult a qualified mental health professional.</span>
            </div>
          </div>

          {/* Crisis box — always visible */}
          <div className="crisis-box">
            <span className="crisis-icon">🆘</span>
            <div className="crisis-text">
              <h3>In Crisis? You're Not Alone.</h3>
              <p>If you're experiencing a mental health emergency, please reach out immediately.</p>
              <div className="crisis-numbers">
                <span className="crisis-num">🇺🇸 988 Suicide & Crisis Lifeline</span>
                <span className="crisis-num">🇬🇧 116 123 Samaritans</span>
                <span className="crisis-num">🌍 findahelpline.com</span>
              </div>
            </div>
          </div>

          {/* Search */}
          {!result && !loading && (
            <div className="search-card">
              <div className="search-label">// describe symptoms or name a condition</div>
              <div className="search-row">
                <textarea
                  ref={textareaRef}
                  className="search-input"
                  placeholder="e.g. 'I feel constantly sad and can't sleep' or just type 'Depression'..."
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSearch(); }}}
                  rows={2}
                />
                <button className="search-btn" onClick={() => handleSearch()} disabled={!query.trim()}>
                  Analyse →
                </button>
              </div>
              <div className="quick-picks">
                {QUICK_PICKS.map(c => (
                  <button key={c} className="quick-chip" onClick={() => { setQuery(c); handleSearch(c); }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="loading-card">
              <div className="pulse-ring" />
              <div className="loading-text">Processing your query</div>
              <div className="loading-steps">
                {LOAD_STEPS.map((s, i) => (
                  <div key={i} className={`loading-step ${i === loadStep ? "active" : ""}`}>
                    {i === loadStep ? "→ " : "   "}{s}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Result */}
          {result && !loading && (
            <>
              <button className="reset-btn" onClick={() => { setResult(null); setQuery(""); }}>
                ← New Search
              </button>

              {result.error ? (
                <div className="section-card">
                  <p style={{ color: "var(--rose)" }}>{result.error}</p>
                </div>
              ) : (
                <>
                  {/* Condition Header */}
                  <div className="result-header">
                    <span className="tag tag-teal">{result.category}</span>
                    <h2 className="condition-title">{result.condition}</h2>
                    {result.also_known_as && (
                      <p className="condition-subtitle">Also known as: {result.also_known_as}</p>
                    )}
                  </div>

                  {/* Overview */}
                  <div className="section-card" style={{ animationDelay: "0s" }}>
                    <div className="section-title">
                      <span className="section-icon">📋</span> Overview
                    </div>
                    <p className="overview-text">{result.overview}</p>
                  </div>

                  {/* Symptoms */}
                  {result.symptoms?.length > 0 && (
                    <div className="section-card" style={{ animationDelay: "0.05s" }}>
                      <div className="section-title">
                        <span className="section-icon">🔍</span> Key Symptoms
                      </div>
                      <div className="symptoms-grid">
                        {result.symptoms.map((s, i) => (
                          <div key={i} className="symptom-item">
                            <div className="symptom-dot" />
                            {s}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Causes */}
                  {result.causes?.length > 0 && (
                    <div className="section-card" style={{ animationDelay: "0.1s" }}>
                      <div className="section-title">
                        <span className="section-icon">🧬</span> Causes & Risk Factors
                      </div>
                      <ul className="cause-list">
                        {result.causes.map((c, i) => (
                          <li key={i} className="cause-item">
                            <span className="cause-bullet">▸</span> {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Treatments & Reversals */}
                  {result.treatments && (
                    <div className="section-card" style={{ animationDelay: "0.15s" }}>
                      <div className="section-title">
                        <span className="section-icon">💊</span> Treatments & Reversal Strategies
                      </div>
                      {[
                        { key: "tier1_clinical", label: "Tier 1 — Clinical (Strongest Evidence)", cls: "tier-1" },
                        { key: "tier2_lifestyle", label: "Tier 2 — Lifestyle & Complementary", cls: "tier-2" },
                        { key: "tier3_community", label: "Tier 3 — Community & Peer Support", cls: "tier-3" },
                        { key: "tier4_emerging", label: "Tier 4 — Emerging & Experimental", cls: "tier-4" }
                      ].map(({ key, label, cls }) => result.treatments[key]?.length > 0 && (
                        <div key={key} className={`tier ${cls}`}>
                          <div className="tier-label">{label}</div>
                          <div className="tier-items">
                            {result.treatments[key].map((t, i) => (
                              <div key={i} className="tier-item">{t}</div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* 100 Websites */}
                  {result.resources && (
                    <div className="section-card" style={{ animationDelay: "0.2s" }}>
                      <div className="section-title">
                        <span className="section-icon">🌐</span>
                        {totalWebsites(result.resources)} Curated Resources
                        <span className="tag tag-gold" style={{ fontSize: 11, marginLeft: 8 }}>
                          All Categories
                        </span>
                      </div>
                      <div className="websites-section">
                        {Object.entries(result.resources).map(([cat, sites]) => (
                          <div key={cat} style={{ marginBottom: 4 }}>
                            <div
                              className={`category-header ${openCats[cat] ? "open" : ""}`}
                              onClick={() => setOpenCats(prev => ({ ...prev, [cat]: !prev[cat] }))}
                            >
                              <span className="cat-title">{cat}</span>
                              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <span className="cat-count">{sites.length} sites</span>
                                <span className={`cat-arrow ${openCats[cat] ? "open" : ""}`}>▾</span>
                              </div>
                            </div>
                            {openCats[cat] && (
                              <div className="websites-grid">
                                {sites.map((site, i) => (
                                  <a
                                    key={i}
                                    href={site.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="website-item"
                                  >
                                    <span className="website-name">{site.name}</span>
                                    <span className="website-desc">{site.desc}</span>
                                  </a>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Disclaimer */}
                  {result.disclaimer && (
                    <div className="disclaimer" style={{ maxWidth: "100%", marginBottom: 20 }}>
                      <span>ℹ️</span> {result.disclaimer}
                    </div>
                  )}

                  {/* Ko-fi bottom CTA */}
                  <div className="kofi-bottom">
                    <h3>☕ Found This Helpful?</h3>
                    <p>Support keeping this resource free, ad-free, and constantly updated.</p>
                    <a href={KOFI_URL} target="_blank" rel="noopener noreferrer" className="kofi-bottom-btn">
                      ☕ Buy Me a Coffee on Ko-fi
                    </a>
                  </div>
                </>
              )}
            </>
          )}
        </main>
      </div>
    </>
  );
}
