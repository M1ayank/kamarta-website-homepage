
import React from 'react'; import './App.css';

export default function App(){ return ( <div> <header className="container header"> <div className="brand"> <div className="logo">KR</div> <div> <div>Kamarta Robotics</div> <div style={{fontSize:'.75rem',color:'var(--muted)'}}>Innovating autonomous systems</div> </div> </div>

<nav className="nav" aria-label="Main navigation">
      <a href="#products">Products</a>
      <a href="#solutions">Solutions</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
      <button className="btn">Get a Demo</button>
    </nav>
  </header>

  <main className="container">
    <section className="hero" aria-labelledby="hero-heading">
      <div>
        <p className="kicker">Autonomy · Precision · Speed</p>
        <h1 id="hero-heading">Robotics engineered for real-world impact</h1>
        <p className="lead">Kamarta Robotics builds modular robotic platforms and intelligent control systems used in manufacturing, inspection, and logistics. Scalable hardware, robust software, and human-centered integration.</p>

        <div className="cta-row">
          <button className="btn">Request demo</button>
          <a href="#products" className="small muted">Explore products →</a>
        </div>

        <div className="cards" aria-hidden>
          <div className="card">
            <h3>Autonomous Platforms</h3>
            <p className="muted small">Rugged mobile robots for indoor & outdoor applications.</p>
          </div>
          <div className="card">
            <h3>Perception Suite</h3>
            <p className="muted small">Sensor fusion and 3D perception for reliable operation.</p>
          </div>
          <div className="card">
            <h3>Fleet Orchestration</h3>
            <p className="muted small">Manage many robots with scheduling and analytics.</p>
          </div>
        </div>
      </div>

      <aside className="hero-image" aria-hidden>
        {/* Replace the src with your image in public/ or import an asset */}
        <img src="public/New folder/download.png" alt="Kamarta Robotics product placeholder" />
      </aside>
    </section>

    <section id="solutions" className="features" aria-label="Solutions overview">
      <div className="feature-item">
        <h3>Manufacturing Automation</h3>
        <p className="muted small">Line integration, quality inspection, and collaborative robots to raise throughput.</p>
      </div>
      <div className="feature-item">
        <h3>Inspection & Monitoring</h3>
        <p className="muted small">High-resolution sensing and repeatable navigation for asset inspections.</p>
      </div>
      <div className="feature-item">
        <h3>Logistics & Fulfillment</h3>
        <p className="muted small">Smart warehousing robots with dynamic routing and safety-first controls.</p>
      </div>
      <div className="feature-item">
        <h3>Custom Engineering</h3>
        <p className="muted small">Tailored integrations, software development, and support packages.</p>
      </div>
    </section>

    <section id="about" style={{marginTop:'2rem'}}>
      <div className="kicker">About us</div>
      <h2 style={{marginTop:'.4rem'}}>Built by engineers who ship</h2>
      <p className="muted" style={{maxWidth:760}}>Kamarta Robotics combines systems engineering, controls, and product design to deliver robots that work reliably outside the lab. We focus on shortening deployment time and lowering total cost of ownership.</p>
    </section>

    <section id="contact" style={{marginTop:'2rem'}}>
      <div className="kicker">Get in touch</div>
      <div style={{display:'flex',gap:'1rem',marginTop:'.75rem',flexWrap:'wrap'}}>
        <input aria-label="email" placeholder="your@company.com" style={{padding:'.6rem 1rem',borderRadius:8,border:'1px solid rgba(255,255,255,0.04)',background:'transparent',color:'inherit'}} />
        <button className="btn">Contact sales</button>
      </div>
    </section>

    <footer className="footer">
      <div>© {new Date().getFullYear()} Kamarta Robotics</div>
      <div className="muted small">Privacy · Terms · Careers</div>
    </footer>
  </main>
</div>

); }
