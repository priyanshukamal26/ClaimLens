import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Activity, Globe, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      {/* 1. NAVBAR */}
      <nav className="landing-nav">
        <div className="nav-container">
          <div className="nav-left" style={{ cursor: 'pointer' }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img 
              src="/goodman_logo.png" 
              alt="ClaimLens Logo" 
              style={{ height: 36, width: 'auto', objectFit: 'contain' }} 
            />
          </div>
          <div className="nav-center">
            <a href="#features">Features</a>
            <a href="#architecture">Architecture</a>
            <a href="#security">Security</a>
          </div>
          <div className="nav-right">
            <button className="nav-link-btn" onClick={() => navigate('/app/overview')}>Log in</button>
            <button className="nav-cta-btn" onClick={() => navigate('/app/overview')}>
              Go to Dashboard
            </button>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Fraud detection for here, there and everywhere.
            </h1>
            <p className="hero-subtitle">
              ClaimLens uses a 3-layer anomaly detection pipeline to surface insights. Never decisions. 
              Join the modern standard for Indian insurance analytics.
            </p>
            <div className="hero-actions">
              <button className="primary-btn" onClick={() => navigate('/app/overview')}>
                See it in action
              </button>
              <a href="#architecture" className="secondary-btn" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                Read the docs
              </a>
            </div>
          </div>
          <div className="hero-widget-container">
            {/* Wise-style interactive widget mock */}
            <div className="hero-widget">
              <div className="widget-header">
                <h3>Risk Calculator Demo</h3>
                <span className="live-badge">● Live</span>
              </div>
              <div className="widget-body">
                <div className="input-group">
                  <label>Claim Amount</label>
                  <div className="input-field">
                    <span>₹</span>
                    <input type="text" value="2,45,000" readOnly />
                  </div>
                </div>
                <div className="calculation-steps">
                  <div className="step">
                    <span className="step-icon">1</span>
                    <span className="step-text">Rules Engine: Pass</span>
                  </div>
                  <div className="step">
                    <span className="step-icon">2</span>
                    <span className="step-text">Isolation Forest: 0.82 Anomaly</span>
                  </div>
                  <div className="step">
                    <span className="step-icon">3</span>
                    <span className="step-text">Louvain Graph: Suspicious Ring</span>
                  </div>
                </div>
                <div className="widget-result">
                  <div className="result-label">Combined Score</div>
                  <div className="result-value">0.89 <span style={{color: '#ff4d4f'}}>High Risk</span></div>
                </div>
                <button className="widget-btn" onClick={() => navigate('/app/review')}>
                  Review in Queue
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SOCIAL PROOF */}
      <section className="social-proof">
        <div className="social-container">
          <p>Trusted to analyze claims for top simulated insurers</p>
          <div className="logo-grid">
            <div className="mock-logo">HDFC ERGO</div>
            <div className="mock-logo">ICICI Lombard</div>
            <div className="mock-logo">Star Health</div>
            <div className="mock-logo">Bajaj Allianz</div>
            <div className="mock-logo">SBI General</div>
          </div>
        </div>
      </section>

      {/* 4. VALUE PROP GRID */}
      <section className="value-props" id="features">
        <div className="grid-container">
          <div className="grid-item">
            <div className="icon-wrapper"><Activity size={24} /></div>
            <h3>Real-time Analytics</h3>
            <p>Powered by DuckDB in-memory engine, analyzing 8,000+ claims instantly without database overhead.</p>
          </div>
          <div className="grid-item">
            <div className="icon-wrapper"><ShieldAlert size={24} /></div>
            <h3>3-Layer Detection</h3>
            <p>Rules engine, Scikit-Learn Isolation Forest, and NetworkX Graph Community detection working in unison.</p>
          </div>
          <div className="grid-item">
            <div className="icon-wrapper"><CheckCircle2 size={24} /></div>
            <h3>Secure Sandbox</h3>
            <p>External access disabled. All queries guarded by sqlglot parsing. Your data never leaves the premises.</p>
          </div>
        </div>
      </section>

      {/* 5. ZIG ZAG HIGHLIGHTS */}
      <section className="highlights" id="architecture">
        <div className="highlight-row">
          <div className="highlight-text">
            <h2>Meet Ask ClaimLens.</h2>
            <p>
              Your personal AI data analyst. Ask questions in plain English, and our 4-stage LLM fallback chain 
              writes the DuckDB SQL, verifies it against a strict allowlist, and narrates the results.
            </p>
            <ul className="feature-list">
              <li><CheckCircle2 size={16} /> Groq (Llama 3 / Qwen) for speed</li>
              <li><CheckCircle2 size={16} /> Gemini 1.5 Pro fallback</li>
              <li><CheckCircle2 size={16} /> Strict SQL Guarding</li>
            </ul>
            <button className="link-btn mt-6" style={{color: 'var(--color-brand-lime)', marginTop: 24}} onClick={() => navigate('/app/overview')}>Explore the Architecture <ArrowRight size={16} /></button>
          </div>
          <div className="highlight-image">
            <div className="mock-ui">
              <div className="mock-header">Ask ClaimLens</div>
              <div className="mock-chat">
                <div className="user-msg">What is the loss ratio for Motor in Maharashtra?</div>
                <div className="ai-msg">
                  <div className="sql-box">SELECT ROUND(SUM(c.claim_amount) / SUM(p.premium_amount) * 100, 2) ...</div>
                  The data shows a loss ratio of 82.4% for Motor policies in Maharashtra.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="highlight-row reverse">
          <div className="highlight-text">
            <h2>Insights, never decisions.</h2>
            <p>
              We believe AI should surface insights, but humans make the decisions. 
              The Review Queue ranks anomalies, but the Decision Log acts as an immutable ledger of human action.
            </p>
            <ul className="feature-list">
              <li><CheckCircle2 size={16} /> Immutable Decision Ledger</li>
              <li><CheckCircle2 size={16} /> Transparent scoring breakdown</li>
              <li><CheckCircle2 size={16} /> Clear accountability</li>
            </ul>
          </div>
          <div className="highlight-image">
            <div className="mock-ui dark">
              <div className="mock-row" style={{display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 12}}>
                <span>CLM-8924</span>
                <span style={{background: 'rgba(255, 235, 59, 0.2)', color: '#ffee58', padding: '4px 8px', borderRadius: 12, fontSize: 12}}>Score: 0.89</span>
              </div>
              <div className="mock-row" style={{display: 'flex', justifyContent: 'space-between', paddingTop: 12}}>
                <span>CLM-2104</span>
                <span style={{background: 'rgba(255, 235, 59, 0.2)', color: '#ffee58', padding: '4px 8px', borderRadius: 12, fontSize: 12}}>Score: 0.76</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. GLOBAL BANNER */}
      <section className="global-banner" id="security">
        <div className="global-content">
          <Globe size={48} style={{opacity: 0.8, marginBottom: 24}} />
          <h2>Ready to analyze claims across India?</h2>
          <p>Join the future of transparent, AI-assisted insurance operations.</p>
          <button className="primary-btn" style={{marginTop: 32}} onClick={() => navigate('/app/overview')}>
            Launch Dashboard
          </button>
        </div>
      </section>

      {/* 7. REFINED FOOTER */}
      <footer className="landing-footer">
        <div className="footer-container">
          <div className="footer-top" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
            <div className="footer-brand" style={{ cursor: 'pointer' }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <img 
                src="/goodman_logo.png" 
                alt="ClaimLens Logo" 
                style={{ height: 38, width: 'auto', background: '#ffffff', padding: '4px 10px', borderRadius: 8, objectFit: 'contain' }} 
              />
            </div>
            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>
              Innovation Hackathon 2026 — Insurance Insight Nexus
            </div>
          </div>

          <div className="footer-links" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 40, marginBottom: 48 }}>
            {/* Makers Section */}
            <div className="link-column">
              <h4 style={{ color: 'var(--color-brand-lime)', fontSize: 16, fontWeight: 700, marginBottom: 16 }}>
                Project Makers
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {/* Priyanshu Kamal */}
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px 14px', borderRadius: 8 }}>
                  <div style={{ fontWeight: 600, color: '#ffffff', fontSize: 14, marginBottom: 6 }}>Priyanshu Kamal</div>
                  <div style={{ display: 'flex', gap: 14, fontSize: 13 }}>
                    <a href="https://github.com/priyanshukamal26/" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.85)', textDecoration: 'none', margin: 0 }}>
                      <span style={{ fontWeight: 700, fontSize: 11, background: 'rgba(255,255,255,0.2)', padding: '1px 5px', borderRadius: 4 }}>GH</span> GitHub
                    </a>
                    <a href="https://www.linkedin.com/in/priyanshukamal/" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#38bdf8', textDecoration: 'none', margin: 0 }}>
                      <span style={{ fontWeight: 700, fontSize: 11, background: 'rgba(56,189,248,0.2)', padding: '1px 5px', borderRadius: 4 }}>IN</span> LinkedIn
                    </a>
                  </div>
                </div>

                {/* Somya Vishnoi */}
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px 14px', borderRadius: 8 }}>
                  <div style={{ fontWeight: 600, color: '#ffffff', fontSize: 14, marginBottom: 6 }}>Somya Vishnoi</div>
                  <div style={{ display: 'flex', gap: 14, fontSize: 13 }}>
                    <a href="https://github.com/Somya-Vishnoi" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.85)', textDecoration: 'none', margin: 0 }}>
                      <span style={{ fontWeight: 700, fontSize: 11, background: 'rgba(255,255,255,0.2)', padding: '1px 5px', borderRadius: 4 }}>GH</span> GitHub
                    </a>
                    <a href="https://www.linkedin.com/in/Somya-Vishnoi/" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#38bdf8', textDecoration: 'none', margin: 0 }}>
                      <span style={{ fontWeight: 700, fontSize: 11, background: 'rgba(56,189,248,0.2)', padding: '1px 5px', borderRadius: 4 }}>IN</span> LinkedIn
                    </a>
                  </div>
                </div>

                {/* Aditya Kumar */}
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px 14px', borderRadius: 8 }}>
                  <div style={{ fontWeight: 600, color: '#ffffff', fontSize: 14, marginBottom: 6 }}>Aditya Kumar</div>
                  <div style={{ display: 'flex', gap: 14, fontSize: 13 }}>
                    <a href="https://github.com/kumaradi9508" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.85)', textDecoration: 'none', margin: 0 }}>
                      <span style={{ fontWeight: 700, fontSize: 11, background: 'rgba(255,255,255,0.2)', padding: '1px 5px', borderRadius: 4 }}>GH</span> GitHub
                    </a>
                    <a href="https://www.linkedin.com/in/aditya958" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#38bdf8', textDecoration: 'none', margin: 0 }}>
                      <span style={{ fontWeight: 700, fontSize: 11, background: 'rgba(56,189,248,0.2)', padding: '1px 5px', borderRadius: 4 }}>IN</span> LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Platform Navigation */}
            <div className="link-column">
              <h4 style={{ color: '#ffffff', fontSize: 16, fontWeight: 700, marginBottom: 16 }}>
                Platform Modules
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span style={{ cursor: 'pointer', color: 'rgba(255,255,255,0.75)', fontSize: 14 }} onClick={() => navigate('/app/overview')}>
                  Executive Overview Dashboard
                </span>
                <span style={{ cursor: 'pointer', color: 'rgba(255,255,255,0.75)', fontSize: 14 }} onClick={() => navigate('/app/review')}>
                  Anomaly Review Queue
                </span>
                <span style={{ cursor: 'pointer', color: 'rgba(255,255,255,0.75)', fontSize: 14 }} onClick={() => navigate('/app/ask')}>
                  Ask ClaimLens (Natural Language AI)
                </span>
                <span style={{ cursor: 'pointer', color: 'rgba(255,255,255,0.75)', fontSize: 14 }} onClick={() => navigate('/app/decisions')}>
                  Immutable Decision Log
                </span>
                <span style={{ cursor: 'pointer', color: 'rgba(255,255,255,0.75)', fontSize: 14 }} onClick={() => navigate('/app/brief')}>
                  Executive Morning Brief
                </span>
              </div>
            </div>

            {/* Tech Stack Highlights */}
            <div className="link-column">
              <h4 style={{ color: '#ffffff', fontSize: 16, fontWeight: 700, marginBottom: 16 }}>
                Architecture & Standards
              </h4>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13, lineHeight: 1.7, marginBottom: 12 }}>
                Built on DuckDB high-concurrency analytical engine, FastAPI on AWS Lambda, CloudFront CDN edge distribution, and 4-tier LLM fallback chain.
              </p>
              <div style={{ display: 'inline-block', background: 'rgba(168,229,0,0.15)', color: 'var(--color-brand-lime)', padding: '6px 12px', borderRadius: 6, fontSize: 12, fontWeight: 600 }}>
                Insights, never decisions.
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2026 ClaimLens. Innovation Hackathon Submission.</p>
            <p className="disclaimer">
              Built for demonstration purposes. Synthetic policy and claims data calibrated against IRDAI industry statistics.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
