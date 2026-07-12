/* =============================================
   CareerCraft AI — LinkedIn Optimizer Page
   ============================================= */

import { optimizeLinkedIn, isLoggedIn } from '../api.js';
import { state } from '../state.js';
import { renderAuthGate } from './resume.js';

export function renderLinkedinPage(container) {
  if (!isLoggedIn()) {
    container.innerHTML = renderAuthGate('LinkedIn Optimizer');
    return;
  }

  const jobId = state.get('jobId');
  const jobData = state.get('jobData');

  container.innerHTML = `
    <div class="page-bg">
      <div class="page-bg-orb page-bg-orb-1"></div>
      <div class="page-bg-orb page-bg-orb-2"></div>
    </div>

    <div class="page-container">
      <div class="page-header">
        <h1 class="text-headline page-title">
          <span class="page-title-icon">🔗</span>
          LinkedIn Optimizer
        </h1>
        <p class="text-body-lg page-subtitle">Optimize your LinkedIn profile (Headline, About, Experience) to match the target job description and stand out to recruiters.</p>
      </div>

      ${!jobId ? renderPrereqs() : renderLinkedInUI(jobData)}
    </div>
  `;

  if (jobId) {
    bindLinkedInEvents(container);
  }
}

function renderPrereqs() {
  return `
    <div class="gap-prereq glass" style="max-width: 520px; margin: 0 auto; padding: var(--space-8); border-radius: var(--radius-xl);">
      <h3 class="text-title" style="margin-bottom: var(--space-6); text-align: center;">Prerequisites Required</h3>
      <div class="prereq-checklist">
        <div class="prereq-item prereq-missing">
          <span class="prereq-icon">❌</span>
          <div class="prereq-info">
            <span class="prereq-label">Job Description Parsed</span>
            <span class="prereq-detail">Parse a job description first to optimize your profile against it.</span>
          </div>
          <a href="#/job" class="btn btn-outline btn-sm">Add Job →</a>
        </div>
      </div>
    </div>
  `;
}

function renderLinkedInUI(jobData) {
  return `
    <div class="page-content-grid" style="max-width: 780px;">
      <!-- Config Card -->
      <div class="cl-config-card glass">
        <h3 class="text-title" style="margin-bottom: var(--space-5);">Tailor Your Profile</h3>

        <div class="cl-context-row" style="margin-bottom: var(--space-6);">
          <div class="cl-context-item">
            <span class="cl-context-icon">💼</span>
            <span class="cl-context-text">${escapeHtml(jobData?.title || 'Target Job')}${jobData?.company ? ` @ ${escapeHtml(jobData.company)}` : ''}</span>
          </div>
        </div>

        <div class="auth-form">
          <div class="form-group">
            <label class="form-label" for="li-headline-input">Current Headline (Optional)</label>
            <div class="input-wrap">
              <span class="input-icon">💡</span>
              <input type="text" id="li-headline-input" class="form-input" placeholder="e.g. Software Engineer | Python | Cloud Enthusiast" />
            </div>
            <span class="iv-input-hint">Optimized for keywords and professional hooks.</span>
          </div>

          <div class="form-group">
            <label class="form-label" for="li-about-input">Current About Section (Optional)</label>
            <div class="textarea-wrap">
              <textarea id="li-about-input" class="form-textarea" placeholder="Paste your LinkedIn 'About' / summary here..."></textarea>
            </div>
            <span class="iv-input-hint">If left empty, AI will generate a compelling summary for you based on the job.</span>
          </div>

          <div class="form-group">
            <label class="form-label" for="li-exp-input">Current Experience (Optional)</label>
            <div class="textarea-wrap">
              <textarea id="li-exp-input" class="form-textarea" placeholder="Paste your job titles, company names, and bullet points here..."></textarea>
            </div>
            <span class="iv-input-hint">AI will rewrite descriptions to highlight action verbs, metrics, and key skills.</span>
          </div>

          <button class="btn btn-primary btn-lg btn-full" id="optimize-btn" style="margin-top: var(--space-4);">
            <span class="btn-icon">🚀</span> Optimize Profile
          </button>
          <div class="form-message" id="li-msg"></div>
        </div>
      </div>

      <!-- Result Card -->
      <div class="cl-result-card glass" id="li-result" style="display:none; animation: slide-up 0.5s var(--ease-out) both;">
        <div class="cl-result-header">
          <div class="cl-result-header-left">
            <span class="cl-result-icon">✨</span>
            <h3 class="text-title">Optimized Suggestions</h3>
          </div>
        </div>

        <div class="li-results-stack" style="display: flex; flex-direction: column; gap: var(--space-8);">
          
          <!-- Headline suggestions -->
          <div class="li-result-section" id="li-headline-section" style="display:none;">
            <h4 class="iv-section-title">💡 Headline Alternatives</h4>
            <div class="li-headlines-list" style="display: flex; flex-direction: column; gap: var(--space-3); margin-top: var(--space-3);"></div>
          </div>

          <!-- About optimization -->
          <div class="li-result-section" id="li-about-section" style="display:none;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-3);">
              <h4 class="iv-section-title" style="margin-bottom:0;">📝 Optimized About</h4>
              <button class="btn btn-outline btn-sm" id="copy-about-btn">📋 Copy</button>
            </div>
            <div class="cl-letter-wrap">
              <div class="cl-letter-content" id="li-about-content"></div>
            </div>
            <div class="li-keywords-wrapper" id="li-about-keywords-wrap" style="display:none;">
              <span class="iv-input-hint" style="display:block; margin-bottom: var(--space-2); font-weight: 500;">Keywords Injected:</span>
              <div class="result-skills" id="li-about-keywords"></div>
            </div>
          </div>

          <!-- Experience optimization -->
          <div class="li-result-section" id="li-exp-section" style="display:none;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-3);">
              <h4 class="iv-section-title" style="margin-bottom:0;">💼 Optimized Experience</h4>
              <button class="btn btn-outline btn-sm" id="copy-exp-btn">📋 Copy</button>
            </div>
            <div class="cl-letter-wrap">
              <div class="cl-letter-content" id="li-exp-content" style="white-space: pre-wrap;"></div>
            </div>
            <div class="li-keywords-wrapper" id="li-exp-keywords-wrap" style="display:none;">
              <span class="iv-input-hint" style="display:block; margin-bottom: var(--space-2); font-weight: 500;">Keywords Injected:</span>
              <div class="result-skills" id="li-exp-keywords"></div>
            </div>
          </div>

          <!-- General tips -->
          <div class="li-result-section" id="li-tips-section" style="display:none;">
            <h4 class="iv-section-title">💡 Profile Improvement Tips</h4>
            <ul class="li-tips-list" style="margin-top: var(--space-3); padding-left: var(--space-5); line-height: 1.6; color: var(--on-surface-muted);" id="li-tips-list"></ul>
          </div>

        </div>
      </div>
    </div>
  `;
}

function bindLinkedInEvents(container) {
  const optimizeBtn = container.querySelector('#optimize-btn');
  const msg = container.querySelector('#li-msg');
  const resultCard = container.querySelector('#li-result');

  // Input elements
  const headlineInput = container.querySelector('#li-headline-input');
  const aboutInput = container.querySelector('#li-about-input');
  const expInput = container.querySelector('#li-exp-input');

  // Result elements
  const headlineSection = container.querySelector('#li-headline-section');
  const headlinesList = container.querySelector('.li-headlines-list');
  
  const aboutSection = container.querySelector('#li-about-section');
  const aboutContent = container.querySelector('#li-about-content');
  const aboutKeywordsWrap = container.querySelector('#li-about-keywords-wrap');
  const aboutKeywords = container.querySelector('#li-about-keywords');
  const copyAboutBtn = container.querySelector('#copy-about-btn');

  const expSection = container.querySelector('#li-exp-section');
  const expContent = container.querySelector('#li-exp-content');
  const expKeywordsWrap = container.querySelector('#li-exp-keywords-wrap');
  const expKeywords = container.querySelector('#li-exp-keywords');
  const copyExpBtn = container.querySelector('#copy-exp-btn');

  const tipsSection = container.querySelector('#li-tips-section');
  const tipsList = container.querySelector('#li-tips-list');

  let optimizedData = null;

  optimizeBtn?.addEventListener('click', async () => {
    const headline = headlineInput.value.trim();
    const about = aboutInput.value.trim();
    const experience = expInput.value.trim();
    const jobId = state.get('jobId');

    optimizeBtn.disabled = true;
    optimizeBtn.innerHTML = '<span class="spinner"></span> Customizing Profile...';
    msg.style.display = 'none';
    resultCard.style.display = 'none';

    try {
      const data = await optimizeLinkedIn(jobId, headline, about, experience);
      optimizedData = data;

      // 1. Render Headlines
      const headlineSugg = (data.headline_suggestions || []).filter(h => h && h.toLowerCase() !== '(not provided)');
      if (headlineSugg.length > 0) {
        headlineSection.style.display = 'block';
        headlinesList.innerHTML = headlineSugg.map((h, i) => `
          <div class="li-headline-option glass" style="display: flex; align-items: center; justify-content: space-between; padding: var(--space-3) var(--space-4); border-radius: var(--radius-md); background: var(--surface-200);">
            <div style="font-weight: 500; font-size: 0.92rem; padding-right: var(--space-4); line-height: 1.4;">${escapeHtml(h)}</div>
            <button class="btn btn-outline btn-sm copy-headline-btn" data-text="${escapeAttr(h)}">📋 Copy</button>
          </div>
        `).join('');

        // Bind copy buttons for headlines
        headlinesList.querySelectorAll('.copy-headline-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const text = btn.dataset.text;
            copyToClipboard(text, btn);
          });
        });
      } else {
        headlineSection.style.display = 'none';
      }

      // 2. Render About
      const aboutOpt = (data.about_optimized || '').trim();
      const aboutIsValid = aboutOpt && aboutOpt.toLowerCase() !== '(not provided)';
      if (aboutIsValid) {
        aboutSection.style.display = 'block';
        aboutContent.innerHTML = formatText(aboutOpt);
        
        const aboutKw = data.about_keywords_added || [];
        if (aboutKw.length > 0) {
          aboutKeywordsWrap.style.display = 'block';
          aboutKeywords.innerHTML = aboutKw.map(kw => `<span class="skill-tag">${escapeHtml(kw)}</span>`).join('');
        } else {
          aboutKeywordsWrap.style.display = 'none';
        }
      } else {
        aboutSection.style.display = 'none';
      }

      // 3. Render Experience
      const expOpt = (data.experience_optimized || '').trim();
      const expIsValid = expOpt && expOpt.toLowerCase() !== '(not provided)';
      if (expIsValid) {
        expSection.style.display = 'block';
        expContent.textContent = expOpt;

        const expKw = data.experience_keywords_added || [];
        if (expKw.length > 0) {
          expKeywordsWrap.style.display = 'block';
          expKeywords.innerHTML = expKw.map(kw => `<span class="skill-tag">${escapeHtml(kw)}</span>`).join('');
        } else {
          expKeywordsWrap.style.display = 'none';
        }
      } else {
        expSection.style.display = 'none';
      }

      // 4. Render Tips
      const tips = data.general_tips || [];
      if (tips.length > 0) {
        tipsSection.style.display = 'block';
        tipsList.innerHTML = tips.map(t => `<li style="margin-bottom: var(--space-2);">${escapeHtml(t)}</li>`).join('');
      } else {
        tipsSection.style.display = 'none';
      }

      // Display result card
      resultCard.style.display = 'block';
      showMsg(msg, 'Profile optimized successfully!', 'success');

    } catch (err) {
      showMsg(msg, `Optimization failed: ${err.message}`, 'error');
    } finally {
      optimizeBtn.disabled = false;
      optimizeBtn.innerHTML = '<span class="btn-icon">🚀</span> Optimize Profile';
    }
  });

  // Bind copy handlers
  copyAboutBtn?.addEventListener('click', () => {
    if (optimizedData?.about_optimized) {
      copyToClipboard(optimizedData.about_optimized, copyAboutBtn);
    }
  });

  copyExpBtn?.addEventListener('click', () => {
    if (optimizedData?.experience_optimized) {
      copyToClipboard(optimizedData.experience_optimized, copyExpBtn);
    }
  });
}

function copyToClipboard(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    const originalText = btn.innerHTML;
    btn.innerHTML = '✅ Copied!';
    setTimeout(() => {
      btn.innerHTML = originalText;
    }, 2000);
  }).catch(() => {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    const originalText = btn.innerHTML;
    btn.innerHTML = '✅ Copied!';
    setTimeout(() => {
      btn.innerHTML = originalText;
    }, 2000);
  });
}

function formatText(text) {
  return text
    .split(/\n\n+/)
    .map(p => p.trim())
    .filter(Boolean)
    .map(p => `<p>${p.replace(/\n/g, '<br />')}</p>`)
    .join('');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str || '';
  return div.innerHTML;
}

function escapeAttr(str) {
  return (str || '').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function showMsg(el, text, type) {
  if (!el) return;
  el.textContent = text;
  el.className = `form-message ${type}`;
  el.style.display = 'block';
  if (type === 'success') setTimeout(() => { el.style.display = 'none'; }, 4000);
}
