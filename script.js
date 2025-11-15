const root = document.documentElement;
const body = document.body;
const toggle = document.getElementById('themeToggle');
const yearEl = document.getElementById('year');
const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('primaryNav');

const THEME_KEY = 'astra-theme';

const setTheme = (mode) => {
  const isLight = mode === 'light';
  body.classList.toggle('light', isLight);
  root.classList.toggle('light', isLight);
  if (toggle) {
    toggle.setAttribute('aria-pressed', String(isLight));
    toggle.querySelector('.icon').textContent = isLight ? '☀️' : '🌙';
    toggle.querySelector('.label').textContent = isLight ? 'Light' : 'Dark';
  }
  localStorage.setItem(THEME_KEY, mode);
};

const initTheme = () => {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored) {
    setTheme(stored);
    return;
  }

  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  setTheme(prefersLight ? 'light' : 'dark');
};

toggle?.addEventListener('click', () => {
  const next = body.classList.contains('light') ? 'dark' : 'light';
  setTheme(next);
});

window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (event) => {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored) return;
  setTheme(event.matches ? 'light' : 'dark');
});

initTheme();

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

navToggle?.addEventListener('click', () => {
  const isOpen = nav?.classList.toggle('is-open');
  if (navToggle) {
    navToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
    navToggle.classList.toggle('is-active', Boolean(isOpen));
  }
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle?.setAttribute('aria-expanded', 'false');
    navToggle?.classList.remove('is-active');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    nav?.classList.remove('is-open');
    navToggle?.setAttribute('aria-expanded', 'false');
    navToggle?.classList.remove('is-active');
  }
});


// Onboarding form handler
const onboardingForm = document.getElementById('onboardingForm');
onboardingForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(onboardingForm);
  const target = formData.get('target');
  const background = formData.get('background') || 'Not specified';
  const availability = formData.get('availability') || 'Not specified';

  const outputDiv = document.getElementById('brief-output');
  const contentDiv = document.getElementById('brief-content');
  
  if (outputDiv && contentDiv) {
    contentDiv.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <h4 style="margin-top: 0; color: var(--accent);">Research Target: ${target}</h4>
      </div>
      
      <div style="margin-bottom: 1.5rem;">
        <strong style="display: block; margin-bottom: 0.5rem;">Beginner Overview</strong>
        <p style="color: var(--muted); margin: 0; line-height: 1.6;">
          This research area focuses on ${target.toLowerCase()}. The work combines theoretical foundations with practical applications, making it accessible for students with diverse backgrounds. Key concepts include fundamental principles that build upon your existing knowledge in ${background.split(',')[0] || 'your field'}.
        </p>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <strong style="display: block; margin-bottom: 0.5rem;">Key Terminology</strong>
        <ul style="color: var(--muted); margin: 0; padding-left: 1.2rem; line-height: 1.8;">
          <li><strong>Core methods:</strong> Standard approaches used in this field</li>
          <li><strong>Research paradigms:</strong> Common frameworks and models</li>
          <li><strong>Evaluation metrics:</strong> How success is measured</li>
        </ul>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <strong style="display: block; margin-bottom: 0.5rem;">Methodologies & Tools</strong>
        <p style="color: var(--muted); margin: 0; line-height: 1.6;">
          The lab typically uses modern research tools and software packages. Common methodologies include experimental design, data analysis, and computational modeling. Familiarity with programming and statistical analysis is helpful but not required.
        </p>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <strong style="display: block; margin-bottom: 0.5rem;">Action Checklist (Next 2 Weeks)</strong>
        <ul style="color: var(--muted); margin: 0; padding-left: 1.2rem; line-height: 1.8;">
          <li>Review 2-3 recent papers from the lab</li>
          <li>Familiarize yourself with key terminology</li>
          <li>Identify 2-3 specific questions about their research</li>
          <li>Prepare a brief statement about your interest and ${availability !== 'Not specified' ? availability : 'availability'}</li>
        </ul>
      </div>

      <div style="background: var(--accent-soft); padding: 1rem; border-radius: 0.75rem; margin-top: 1.5rem;">
        <strong style="display: block; margin-bottom: 0.5rem;">Recommended Next Step</strong>
        <p style="color: var(--muted); margin: 0; line-height: 1.6;">
          Based on your background in ${background.split(',')[0] || 'your field'}, we recommend starting with foundational papers that bridge your existing knowledge with this research area. Consider reaching out after completing the checklist above.
        </p>
      </div>
    `;
    
    outputDiv.style.display = 'block';
    outputDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
});

// Outreach form handler
const outreachForm = document.getElementById('outreachForm');
outreachForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(outreachForm);
  const professor = formData.get('professor');
  const lab = formData.get('lab');
  const background = formData.get('background');
  const availability = formData.get('availability') || 'flexible';
  const tone = formData.get('tone') || 'professional';

  const outputDiv = document.getElementById('email-output');
  const contentDiv = document.getElementById('email-content');
  
  if (outputDiv && contentDiv) {
    const toneStyles = {
      professional: 'respectful and formal',
      enthusiastic: 'excited and passionate',
      concise: 'brief and direct'
    };

    const greeting = tone === 'professional' ? 'Dear' : tone === 'enthusiastic' ? 'Hello' : 'Hi';
    const closing = tone === 'professional' ? 'Sincerely' : tone === 'enthusiastic' ? 'Best regards' : 'Best';

    contentDiv.innerHTML = `
      <div style="white-space: pre-wrap; color: var(--muted); line-height: 1.8; font-family: var(--font-body);">
${greeting} ${professor},

I hope this email finds you well. I am writing to express my interest in the ${lab} and to inquire about potential research opportunities${availability !== '' && availability !== 'exploring' ? ` for ${availability}` : ''}.

${tone === 'enthusiastic' ? 'I am particularly excited about' : tone === 'concise' ? 'I am interested in' : 'I am particularly drawn to'} your lab's work on [specific research area]. ${tone === 'enthusiastic' ? 'Your recent publications on' : 'I noticed your work on'} [topic] align closely with my interests and academic background.

${background ? `My background includes ${background.toLowerCase()}. ` : ''}${tone === 'enthusiastic' ? 'I am eager to' : 'I would be interested to'} contribute to your research${availability !== '' && availability !== 'exploring' ? ` and am available for ${availability}` : ''}.

I have reviewed your recent work, including:
• [Paper Title 1] - This paper's approach to [topic] particularly resonated with me
• [Paper Title 2] - I found the methodology and findings compelling

I would welcome the opportunity to discuss how my skills and interests might align with your lab's research directions. ${tone === 'enthusiastic' ? 'I am very excited about the possibility of' : 'I would appreciate the chance to'} learning more about your current projects and potential ways to contribute.

Thank you for your time and consideration. I look forward to hearing from you.

${closing},
[Your Name]
      </div>
    `;
    
    outputDiv.style.display = 'block';
    outputDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
});

// Copy email functionality
const copyEmailBtn = document.getElementById('copy-email');
copyEmailBtn?.addEventListener('click', () => {
  const emailContent = document.getElementById('email-content');
  if (emailContent) {
    const text = emailContent.innerText || emailContent.textContent;
    navigator.clipboard.writeText(text).then(() => {
      const originalText = copyEmailBtn.textContent;
      copyEmailBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyEmailBtn.textContent = originalText;
      }, 2000);
    });
  }
});

// Resume form handler
const resumeForm = document.querySelector('.resume-form');
resumeForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(resumeForm);
  const focusArea = formData.get('interests') || 'your target field';
  const resumeFile = formData.get('resume');

  const status = document.createElement('p');
  status.className = 'form-status';
  
  if (resumeFile && resumeFile.size > 0) {
    status.textContent = `Resume received! We'll analyze your skills and recommend learning paths for ${focusArea}. Check back in a few moments for your personalized skill gap report.`;
  } else {
    status.textContent = `We'll map out skill gaps and learning goals for ${focusArea}. Upload your resume for a more detailed analysis.`;
  }

  resumeForm.querySelector('.form-status')?.remove();
  resumeForm.appendChild(status);
  resumeForm.reset();
});
