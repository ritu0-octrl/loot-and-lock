

import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="site-wrapper">

    <header class="navbar">
      <a href="#" class="brand">
        <span class="brand-mark">L.</span>
        <span>loot & lock</span>
      </a>

      <nav class="nav-links">
        <a href="#tools">Our tools</a>
        <a href="#about">Why Loot & Lock?</a>
        <a href="/learn.html">Learn</a>
        <a href="/recovery.html">Recovery Center</a>
      </nav>

      <a class="nav-cta" href="/security-check.html">Security Check <span>↗</span></a>
    </header>

    <main>
      <section class="hero">
        <div class="hero-copy">
          

          <h1>
            The internet is complicated.
            <span>Your security shouldn't be.</span>
          </h1>

          <p class="hero-description">
            Found a suspicious file? Received a strange link?
            Not sure what to do next? Start here. We'll help you
            understand what's happening and what you can do about it.
          </p>

          <div class="hero-actions">
            <a href="/security-check.html" class="primary-button">
               Open Security Check <span>↗</span>
            </a>
            <a href="#learn" class="text-link">Learn about cyber threats <span>→</span></a>
          </div>

          <div class="hero-note">
            <span class="note-symbol">✳</span>
            Cybersecurity guidance for everyday people.
          </div>
        </div>

        <div class="hero-art">
          <div class="art-topline">
            <span>FIG. 01</span>
            <span>YOUR DIGITAL SPACE</span>
          </div>

         
<div class="hero-art">
  <div class="cinematic-stage">

    <!-- Background atmosphere -->
    <div class="core-aura"></div>
    <div class="core-grid"></div>

    <!-- Rotating orbital rings -->
    <div class="energy-ring ring-outer"></div>
    <div class="energy-ring ring-middle"></div>
    <div class="energy-ring ring-inner"></div>

    <!-- Orbiting energy particles -->
    <div class="core-particle particle-one"></div>
    <div class="core-particle particle-two"></div>
    <div class="core-particle particle-three"></div>
    <div class="core-particle particle-four"></div>
    <div class="core-particle particle-five"></div>
    <div class="core-particle particle-six"></div>

    <!-- Main security lock -->
    <div class="core-lock-wrapper">
      <div class="core-lock">

        <div class="core-shackle"></div>

        <div class="core-lock-body">
          <div class="core-highlight"></div>
          <div class="core-keyhole"></div>
          <div class="core-scan"></div>
        </div>

      </div>
    </div>

    <!-- Interface details -->
    <div class="core-caption">
      <span class="core-status-dot"></span>
      SECURITY CORE / ACTIVE
    </div>

    <div class="core-coordinate coordinate-left">
      SYSTEM 001<br>ENCRYPTED
    </div>

    <div class="core-coordinate coordinate-right">
      L&L<br>PROTECTION
    </div>

    <div class="core-bottom-label">
      DETECT <span>✳</span> UNDERSTAND <span>✳</span> PROTECT
    </div>

  </div>
</div>
 


        </div>
      
      </section>

      

      <section class="intro-strip">

        <p>
          GOOD SECURITY STARTS WITH
          <span>KNOWING WHAT'S GOING ON.</span>
        </p>
        <span class="strip-symbol">✳</span>
      </section>

      <section class="tools-section section" id="tools">
        <div class="section-top">
          <div>
            <div class="eyebrow">01 / THE TOOLKIT</div>
            <h2>A little help<br />goes a long way.</h2>
          </div>
          <p class="section-intro">
            You don't need to be a tech expert to make
            smarter decisions online. Start with what
            you need, and take it one step at a time.
          </p>
        </div>

        <div class="tools-grid">
          <article class="tool-card tool-card-main">
            <div class="tool-card-top">
              <span>01 — CHECK</span>
              <span class="tool-icon">⌕</span>
            </div>
            <h3>Something doesn't<br />look right?</h3>
            <p>
              Take a closer look at suspicious files.
              Check file details and learn what a file
              fingerprint can tell you.
            </p>
            <a href="#about">Explore Threat Analyzer <span>↗</span></a>
          </article>

          <article class="tool-card">
            <div class="tool-card-top">
              <span>02 — THINK</span>
              <span class="tool-icon">↗</span>
            </div>
            <h3>Before you<br />click that link.</h3>
            <p>
              Look for common phishing and scam warning
              signs before you trust a message.
            </p>
            <a href="#about">Explore Phishing Checker <span>↗</span></a>
          </article>

          <a href="/recovery.html" class="tool-card">
  <span class="tool-icon">↗</span>
  <h3>Recovery Center</h3>
  <p>Get guided steps to respond to cyber incidents and protect your digital accounts.</p>
  <span class="tool-link">Start recovery →</span>
</a>

          <article class="tool-card">
            <div class="tool-card-top">
              <span>03 — LEARN</span>
              <span class="tool-icon">✳</span>
            </div>
            <h3>Know what you're<br />dealing with.</h3>
            <p>
              Learn about malware, how it spreads,
              and the signs worth paying attention to.
            </p>
            <a href="#learn">Explore Malware Guide <span>↗</span></a>
          </article>

          <article class="tool-card tool-card-dark">
            <div class="tool-card-top">
              <span>04 — RECOVER</span>
              <span class="tool-icon">↺</span>
            </div>
            <h3>Okay. What<br />do I do now?</h3>
            <p>
              Find practical next steps when something
              suspicious happens to your device or account.
            </p>
            <a href="#about">Visit Recovery Center <span>↗</span></a>
          </article>
        </div>
      </section>

      <section class="about-section section" id="about">
        <div class="about-label">
          <div class="eyebrow">02 / WHY WE EXIST</div>
          <span class="about-decoration">L&L.</span>
        </div>

        <div class="about-content">
          <h2>Security advice shouldn't need a <span>translator.</span></h2>
          <p>
            Cybersecurity can feel like a world full of unfamiliar
            words, confusing warnings and expensive tools.
            That's where we come in.
          </p>
          <p>
            Loot & Lock is being built to make everyday digital
            safety easier to understand. We bring useful checks,
            clear explanations and practical guidance together
            in one place.
          </p>
          <p class="about-highlight">
            No unnecessary jargon. Just a better place to start.
          </p>
        </div>
      </section>

      <section class="learn-section section" id="learn">
        <div class="learn-heading">
          <div class="eyebrow">03 / A FEW THINGS WORTH KNOWING</div>
          <h2>Small lessons.<br /><span>Smarter clicks.</span></h2>
        </div>

        <div class="learn-list">
          <a href="#tools" class="learn-item">
            <span>01</span>
            <div>
              <h3>What exactly is malware?</h3>
              <p>Understand the software you don't want on your device.</p>
            </div>
            <span class="learn-arrow">↗</span>
          </a>

          <a href="#tools" class="learn-item">
            <span>02</span>
            <div>
              <h3>How do phishing scams work?</h3>
              <p>Learn how fake messages try to earn your trust.</p>
            </div>
            <span class="learn-arrow">↗</span>
          </a>

          <a href="#tools" class="learn-item">
            <span>03</span>
            <div>
              <h3>What should you do after a suspicious download?</h3>
              <p>A sensible first response can make a difference.</p>
            </div>
            <span class="learn-arrow">↗</span>
          </a>
        </div>
      </section>

      <section class="closing-section">
        <div class="eyebrow">YOUR DIGITAL LIFE DESERVES A LITTLE CARE.</div>
        <h2>Stay curious.<br /><span>Stay a little safer.</span></h2>
        <a href="#tools" class="primary-button">Find your starting point <span>↗</span></a>
      </section>
    </main>

    <footer class="footer">
      <a href="#" class="brand">
        <span class="brand-mark">L.</span>
        <span>loot & lock</span>
      </a>
      <p>Your digital security, decoded.</p>
      <span>DETECT. UNDERSTAND. RECOVER. PROTECT.</span>
    </footer>

  </div>
`


