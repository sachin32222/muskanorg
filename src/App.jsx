import React, { useEffect, useState } from 'react';

const heroPhoto = '/assets/aistudio/07_Untitled-2760-x-1440-px-2_c18fdc13.png';

export function App() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('muskan-theme') === 'dark'; } catch { return false; }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try { localStorage.setItem('muskan-theme', dark ? 'dark' : 'light'); } catch {}
  }, [dark]);

  return (
    <div className="site-shell">
      <header className="nav-wrap" id="top">
        <a className="logo-mark" href="#top" aria-label="Muskan Sansthan home">
          <img src="/assets/aistudio/02_All-Logo-_c59e2188.png" alt="Muskan Sansthan" style={{ height: 40 }} />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#model">About</a>
          <a href="#studio">Causes</a>
          <a href="#pricing">Campaigns</a>
        </nav>
        <a className="nav-cta" href="https://muskansewa.org/our-campaigns/" data-donate-campaign="general">Donate Now <span>↗</span></a>
      </header>
      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <img className="hero-image" src={heroPhoto} alt="Muskan Sansthan Dungarpur community care" />
          <div className="hero-copy">
            <h1 id="hero-title">Empowering lives,<br /><span>together with hope.</span></h1>
            <p>Muskan Sansthan is a welfare trust bringing lasting care to vulnerable lives, one step at a time.</p>
            <a href="https://muskansewa.org/our-campaigns/" data-donate-campaign="general" className="pill-button hero-button">Donate Now</a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
