
import './style.css';

const incidents = {
  phishing: {
    title: 'I clicked a suspicious link',
    description: 'You opened a link that may have been designed to steal information.',
    urgency: 'Act quickly if you entered a password or payment details.',
    steps: [
      'Close the suspicious website. Do not interact with it further.',
      'If you entered a password, change it immediately using the official website or app. Use a different, trusted device if you suspect yours is compromised.',
      'Change the same password anywhere else you reused it.',
      'Enable multi-factor authentication on affected accounts.',
      'Check account activity, active sessions and recovery details. Sign out unknown sessions.',
      'If you entered card or banking information, contact your bank immediately using its official number.'
    ],
    prevention: [
      'Check website addresses carefully before entering credentials.',
      'Never share one-time passwords or verification codes.',
      'Use a password manager and unique passwords.',
      'Report suspicious messages to the relevant service.'
    ]
  },
  malware: {
    title: 'I downloaded a suspicious file',
    description: 'A file you downloaded may contain unwanted or malicious software.',
    urgency: 'If you ran the file, treat the device as potentially compromised.',
    steps: [
      'Do not open or run the file again.',
      'If you executed it and suspect active compromise, disconnect the device from Wi-Fi or Ethernet.',
      'Do not plug in external drives or copy files from the affected device.',
      'Run a full scan using a reputable, updated security product.',
      'If threats are detected, follow the security product’s removal guidance.',
      'Change important passwords from a separate, trusted device if credentials may have been exposed.',
      'If the device remains compromised, seek professional assistance before using it for sensitive activity.'
    ],
    prevention: [
      'Download software only from official sources.',
      'Check file reputation before opening unfamiliar downloads.',
      'Keep your operating system and security software updated.',
      'Avoid unexpected email attachments and cracked software.'
    ]
  },
  account: {
    title: 'My account may be compromised',
    description: 'Someone may have accessed an account without your permission.',
    urgency: 'Secure the account before the attacker changes its recovery details.',
    steps: [
      'Use the service’s official recovery page from a trusted device.',
      'Change the password if you still have access.',
      'Sign out of all other active sessions and remove unfamiliar devices.',
      'Check recovery email addresses, phone numbers and security settings.',
      'Enable multi-factor authentication.',
      'Review recent activity, messages, purchases and connected applications.',
      'If you cannot access the account, contact the service through its official support channel.'
    ],
    prevention: [
      'Use unique passwords for every important account.',
      'Enable multi-factor authentication.',
      'Review active sessions regularly.',
      'Never share verification codes with anyone.'
    ]
  },
  breach: {
    title: 'My personal information was exposed',
    description: 'Your personal information may have appeared in a data breach or been shared without permission.',
    urgency: 'Prioritise financial accounts and information that can be used to impersonate you.',
    steps: [
      'Identify what information was exposed, such as passwords, email addresses or financial details.',
      'Change exposed passwords immediately, including reused passwords.',
      'Enable multi-factor authentication on important accounts.',
      'Contact your bank if payment or financial information was exposed.',
      'Watch for unusual transactions, password reset messages and identity misuse.',
      'Be alert for targeted scam messages using information from the breach.',
      'Use official support channels if you notice suspicious activity.'
    ],
    prevention: [
      'Use unique passwords and a password manager.',
      'Share only necessary personal information online.',
      'Enable account security alerts.',
      'Regularly review financial and account activity.'
    ]
  },
  ransomware: {
    title: 'I suspect a ransomware attack',
    description: 'Files may have been encrypted or a message may be demanding payment to restore access.',
    urgency: 'Do not rush to pay. Preserve evidence and prevent further spread.',
    steps: [
      'Disconnect the affected device from Wi-Fi, Ethernet and shared networks to help limit spread.',
      'Do not delete ransom notes, suspicious files or other evidence.',
      'Do not connect backup drives to the affected device.',
      'Contact your organisation’s IT or security team if this is a work or college device.',
      'Use a separate trusted device to contact a qualified security professional.',
      'Check whether clean, offline backups are available before attempting restoration.',
      'Report the incident to the appropriate authorities and follow professional recovery guidance.'
    ],
    prevention: [
      'Keep multiple backups, including an offline or isolated copy.',
      'Keep operating systems and software updated.',
      'Use reputable endpoint security software.',
      'Avoid unexpected attachments and downloads.',
      'Use multi-factor authentication and restrict unnecessary account permissions.'
    ]
  }
};

const resources = [
  {
    title: 'Google Account Recovery',
    description: 'Recover access to a Google account.',
    url: 'https://accounts.google.com/signin/recovery'
  },
  {
    title: 'Microsoft Account Recovery',
    description: 'Get help recovering a Microsoft account.',
    url: 'https://account.live.com/password/reset'
  },
  {
    title: 'Cybercrime Reporting Portal (India)',
    description: 'Report cybercrime through the Government of India portal.',
    url: 'https://cybercrime.gov.in/'
  },
  {
    title: 'CERT-In',
    description: 'Indian Computer Emergency Response Team resources.',
    url: 'https://www.cert-in.org.in/'
  }
];

const app = document.querySelector('#recovery-app');

app.innerHTML = `
  <header class="navbar recovery-navbar">
    <a href="/" class="brand">
      <span class="brand-mark">L.</span>
      <span>loot & lock</span>
    </a>
    <nav class="nav-links">
      <a href="/">Home</a>
      <a href="/security-check.html">Security Check</a>
      <a href="/learn.html">Learn</a>
      <a href="/recovery.html">Recovery Center</a>
    </nav>
    <a href="/security-check.html" class="nav-cta">Security Check ↗</a>
  </header>

  <main class="recovery-page">
    <section class="recovery-hero">
      <span class="recovery-eyebrow">LOOT & LOCK / RECOVERY CENTER</span>
      <h1>Something went wrong?<br><em>Let's work through it.</em></h1>
      <p>Cyber incidents can feel overwhelming. Start by telling us what happened. We'll guide you through practical next steps.</p>
    </section>

    <section class="incident-section">
      <div class="recovery-section-heading">
        <span>01 / IDENTIFY THE INCIDENT</span>
        <h2>What happened?</h2>
        <p>Select the situation that best describes your problem.</p>
      </div>

      <div class="incident-grid">
        <button class="incident-card" data-incident="phishing">
          <span class="incident-number">01</span>
          <span class="incident-icon">↗</span>
          <strong>Clicked a suspicious link</strong>
          <small>Possible phishing or stolen credentials</small>
          <span class="incident-arrow">Explore steps →</span>
        </button>

        <button class="incident-card" data-incident="malware">
          <span class="incident-number">02</span>
          <span class="incident-icon">⌘</span>
          <strong>Downloaded a suspicious file</strong>
          <small>Possible malware or unwanted software</small>
          <span class="incident-arrow">Explore steps →</span>
        </button>

        <button class="incident-card" data-incident="account">
          <span class="incident-number">03</span>
          <span class="incident-icon">◎</span>
          <strong>Account compromised</strong>
          <small>Someone may have accessed your account</small>
          <span class="incident-arrow">Explore steps →</span>
        </button>

        <button class="incident-card" data-incident="breach">
          <span class="incident-number">04</span>
          <span class="incident-icon">◇</span>
          <strong>Personal data exposed</strong>
          <small>Information may have been leaked</small>
          <span class="incident-arrow">Explore steps →</span>
        </button>

        <button class="incident-card" data-incident="ransomware">
          <span class="incident-number">05</span>
          <span class="incident-icon">▣</span>
          <strong>Possible ransomware</strong>
          <small>Files locked or ransom demanded</small>
          <span class="incident-arrow">Explore steps →</span>
        </button>
      </div>
    </section>

    <section id="recovery-result" class="recovery-result" hidden>
      <div class="recovery-result-heading">
        <span>02 / YOUR RECOVERY PLAN</span>
        <h2 id="result-title"></h2>
        <p id="result-description"></p>
      </div>

      <div class="recovery-alert">
        <strong>IMPORTANT</strong>
        <p id="result-urgency"></p>
      </div>

      <div class="recovery-checklist">
        <div>
          <span class="recovery-label">IMMEDIATE RESPONSE</span>
          <h3>Your action checklist</h3>
          <p>Tick each step after you have completed it.</p>
        </div>
        <div id="recovery-steps"></div>
        <div class="recovery-progress">
          <span id="progress-text">0 actions completed</span>
          <div class="recovery-progress-track">
            <div id="progress-fill"></div>
          </div>
        </div>
      </div>

      <div class="recovery-prevention">
        <span class="recovery-label">03 / PREVENTION</span>
        <h3>Protect yourself next time</h3>
        <ul id="prevention-list"></ul>
      </div>

      <button class="recovery-reset" id="change-incident">← Choose another incident</button>
    </section>

    <section class="recovery-resources">
      <span class="recovery-label">04 / TRUSTED SUPPORT</span>
      <h2>Need official help?</h2>
      <p>Use official recovery and reporting channels. Never trust unsolicited messages claiming they can recover your account or money for a fee.</p>
      <div class="resource-grid">
        ${resources.map(resource => `
          <a class="resource-card" href="${resource.url}" target="_blank" rel="noopener noreferrer">
            <strong>${resource.title}</strong>
            <span>${resource.description}</span>
            <small>Visit official resource ↗</small>
          </a>
        `).join('')}
      </div>
      <p class="recovery-disclaimer">Loot & Lock provides educational guidance, not incident-response services. These steps cannot guarantee recovery. For active financial fraud, contact your bank immediately and report through official channels. In India, the national cybercrime helpline is 1930.</p>
    </section>
  </main>

  <footer class="recovery-footer">
    <a href="/">L. loot & lock</a>
    <span>DETECT. UNDERSTAND. RECOVER. PROTECT.</span>
  </footer>
`;

const resultSection = document.querySelector('#recovery-result');
const resultTitle = document.querySelector('#result-title');
const resultDescription = document.querySelector('#result-description');
const resultUrgency = document.querySelector('#result-urgency');
const stepsContainer = document.querySelector('#recovery-steps');
const preventionList = document.querySelector('#prevention-list');
const progressText = document.querySelector('#progress-text');
const progressFill = document.querySelector('#progress-fill');

function updateProgress() {
  const checkboxes = [...stepsContainer.querySelectorAll('input[type="checkbox"]')];
  const completed = checkboxes.filter(box => box.checked).length;
  const total = checkboxes.length;

  progressText.textContent = `${completed} of ${total} actions completed`;
  progressFill.style.width = `${total ? completed / total * 100 : 0}%`;
}

function showIncident(type) {
  const incident = incidents[type];
  if (!incident) return;

  resultTitle.textContent = incident.title;
  resultDescription.textContent = incident.description;
  resultUrgency.textContent = incident.urgency;

  stepsContainer.innerHTML = incident.steps.map((step, index) => `
    <label class="recovery-step">
      <input type="checkbox">
      <span class="step-number">${String(index + 1).padStart(2, '0')}</span>
      <span class="step-copy">${step}</span>
    </label>
  `).join('');

  preventionList.innerHTML = incident.prevention
    .map(item => `<li>${item}</li>`)
    .join('');

  resultSection.hidden = false;
  resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  updateProgress();
}

document.querySelectorAll('[data-incident]').forEach(button => {
  button.addEventListener('click', () => {
    showIncident(button.dataset.incident);
  });
});

stepsContainer.addEventListener('change', updateProgress);

document.querySelector('#change-incident').addEventListener('click', () => {
  resultSection.hidden = true;
  document.querySelector('.incident-section').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
});
