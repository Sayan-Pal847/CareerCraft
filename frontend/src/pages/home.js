/* =============================================
   CareerCraft AI — Home Page (Landing)
   Re-renders the full homescreen content
   ============================================= */

export function renderHomePage(container) {
  container.innerHTML = `
    <!-- HERO -->
    <section class="hero" id="hero">
      <div class="hero-bg"></div>
      <div class="hero-mesh"></div>
      <div class="hero-grid"></div>
      <div class="hero-orb hero-orb-1"></div>
      <div class="hero-orb hero-orb-2"></div>
      <div class="hero-orb hero-orb-3"></div>

      <div class="hero-content">
        <div class="hero-chip">
          <span class="chip">
            <span>✨</span>
            Powered by AI · Groq + Llama 3
          </span>
        </div>

        <h1 class="text-display hero-title">
          Your AI Career<br />
          <span class="gradient-text typewriter" id="typewriter-text"></span>
        </h1>

        <p class="text-body-lg hero-subtitle">
          Optimize your resume, analyze skill gaps, generate cover letters, ace mock interviews, and supercharge your LinkedIn profile — all with the power of AI.
        </p>

        <div class="hero-actions">
          <a class="btn btn-primary btn-lg" href="#/login">
            <span class="btn-icon">🚀</span>
            Get Started
          </a>
          <a class="btn btn-outline btn-lg" href="#features">
            <span class="btn-icon">▶</span>
            See How It Works
          </a>
        </div>

        <div class="hero-stats-mini">
          <div class="stat-mini">
            <div class="stat-mini-value" data-count="40" data-suffix="+">0+</div>
            <div class="stat-mini-label">Skills Tracked</div>
          </div>
          <div class="stat-mini">
            <div class="stat-mini-value" data-count="7" data-suffix="">0</div>
            <div class="stat-mini-label">AI Tools</div>
          </div>
          <div class="stat-mini">
            <div class="stat-mini-value" data-count="100" data-suffix="%">0%</div>
            <div class="stat-mini-label">Free to Use</div>
          </div>
        </div>
      </div>
    </section>

    <!-- FEATURES -->
    <section class="features section" id="features">
      <div class="container">
        <div class="features-header reveal">
          <p class="text-label section-label">Powerful Tools</p>
          <h2 class="text-headline">Everything You Need to <span class="gradient-text">Land the Job</span></h2>
          <p class="text-body-lg">Seven AI-powered tools working together to supercharge your career preparation.</p>
        </div>

        <div class="features-grid">
          <div class="feature-card glass reveal reveal-delay-1">
            <div class="feature-icon feature-icon-resume">📄</div>
            <h3 class="feature-title">Resume Analyzer</h3>
            <p class="feature-desc">Upload your PDF resume and let our NLP engine extract skills, experience, and profile data with precision.</p>
          </div>
          <div class="feature-card glass reveal reveal-delay-2">
            <div class="feature-icon feature-icon-job">💼</div>
            <h3 class="feature-title">Job Matcher</h3>
            <p class="feature-desc">Paste any job description and our AI extracts required skills, tools, and qualifications instantly.</p>
          </div>
          <div class="feature-card glass reveal reveal-delay-3">
            <div class="feature-icon feature-icon-gap">📊</div>
            <h3 class="feature-title">Gap Analysis</h3>
            <p class="feature-desc">See your match score, identify missing skills, and get a detailed breakdown of where you stand vs the job requirements.</p>
          </div>
          <div class="feature-card glass reveal reveal-delay-4">
            <div class="feature-icon feature-icon-study">📚</div>
            <h3 class="feature-title">Study Planner</h3>
            <p class="feature-desc">Get a personalized learning roadmap with curated resources — docs, videos, courses — for every skill gap.</p>
          </div>
          <div class="feature-card glass reveal reveal-delay-5">
            <div class="feature-icon feature-icon-cover">✍️</div>
            <h3 class="feature-title">Cover Letter Writer</h3>
            <p class="feature-desc">Generate tailored cover letters in Professional, Enthusiastic, or Confident tones powered by Groq + Llama 3.</p>
          </div>
          <div class="feature-card glass reveal reveal-delay-6">
            <div class="feature-icon feature-icon-interview">🎤</div>
            <h3 class="feature-title">Mock Interview</h3>
            <p class="feature-desc">Practice with an adaptive AI interviewer across Technical or HR modes with Easy, Medium, and Hard difficulty — graded in real-time.</p>
          </div>
          <div class="feature-card glass reveal reveal-delay-1">
            <div class="feature-icon feature-icon-linkedin">🔗</div>
            <h3 class="feature-title">LinkedIn Optimizer</h3>
            <p class="feature-desc">Rewrite your LinkedIn Headline, About section, and Experience bullets to match the target job and stand out to recruiters.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- HOW IT WORKS -->
    <section class="how-it-works section" id="how-it-works">
      <div class="container">
        <div class="how-header reveal">
          <p class="text-label section-label">Simple Workflow</p>
          <h2 class="text-headline">How <span class="gradient-text">CareerCraft</span> Works</h2>
          <p class="text-body-lg" style="color: var(--on-surface-muted); max-width: 500px; margin: 0 auto;">Four simple steps from resume upload to career-ready results.</p>
        </div>

        <div class="steps-container">
          <div class="steps-line reveal"></div>
          <div class="step-card step-1 reveal reveal-delay-1">
            <div class="step-number">1</div>
            <div class="step-icon">📄</div>
            <h4 class="step-title">Upload Resume</h4>
            <p class="step-desc">Upload your PDF and let our parser extract your profile, skills, and experience.</p>
          </div>
          <div class="step-card step-2 reveal reveal-delay-2">
            <div class="step-number">2</div>
            <div class="step-icon">💼</div>
            <h4 class="step-title">Add Job Description</h4>
            <p class="step-desc">Paste the target job listing and we extract the key requirements and skills.</p>
          </div>
          <div class="step-card step-3 reveal reveal-delay-3">
            <div class="step-number">3</div>
            <div class="step-icon">🤖</div>
            <h4 class="step-title">AI Analysis</h4>
            <p class="step-desc">Our engine matches, scores, and identifies gaps between your profile and the job.</p>
          </div>
          <div class="step-card step-4 reveal reveal-delay-4">
            <div class="step-number">4</div>
            <div class="step-icon">🏆</div>
            <h4 class="step-title">Get Results</h4>
            <p class="step-desc">Receive study plans, cover letters, interview prep, and LinkedIn optimization.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- STATS -->
    <section class="stats-section section" id="stats">
      <div class="container">
        <div class="stats-container">
          <div class="stat-card glass reveal reveal-delay-1">
            <div class="stat-value stat-value-1" data-count="7" data-suffix="">0</div>
            <div class="stat-label">AI-Powered Tools</div>
          </div>
          <div class="stat-card glass reveal reveal-delay-2">
            <div class="stat-value stat-value-2" data-count="2" data-suffix="">0</div>
            <div class="stat-label">Interview Types</div>
          </div>
          <div class="stat-card glass reveal reveal-delay-3">
            <div class="stat-value stat-value-3" data-count="3" data-suffix="">0</div>
            <div class="stat-label">Cover Letter Tones</div>
          </div>
          <div class="stat-card glass reveal reveal-delay-4">
            <div class="stat-value stat-value-4" data-count="100" data-suffix="%">0%</div>
            <div class="stat-label">Free to Use</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section section" id="cta">
      <div class="container">
        <div class="cta-box reveal">
          <h2 class="text-headline cta-title">Ready to <span class="gradient-text-warm">Supercharge</span> Your Career?</h2>
          <p class="text-body-lg cta-subtitle">Start your AI-powered career preparation journey today. It's free, fast, and incredibly powerful.</p>
          <div class="cta-actions">
            <a class="btn btn-primary btn-lg" href="#/login">
              <span class="btn-icon">🚀</span>
              Get Started Free
            </a>
            <a class="btn btn-outline btn-lg" href="https://github.com/Sayan-Pal847/CareerCraft" target="_blank" rel="noopener noreferrer">
              <span class="btn-icon">⭐</span>
              Star on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="footer">
      <div class="container">
        <div class="footer-inner">
          <div class="footer-brand">
            <span class="footer-brand-icon">🚀</span>
            <span class="footer-brand-text">CareerCraft AI</span>
          </div>
          <p class="footer-copy">© 2026 CareerCraft AI. Built with ❤️ and Groq.</p>
          <div class="footer-links">
            <a href="#features" class="footer-link">Features</a>
            <a href="#how-it-works" class="footer-link">How It Works</a>
            <a href="https://github.com/Sayan-Pal847/CareerCraft" class="footer-link" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}
