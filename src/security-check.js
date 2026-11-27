

import './style.css';

document.querySelector('#security-app').innerHTML = `
  <header class="navbar">
    <a href="/" class="logo">L.</a>
    <nav class="security-nav">
      <a href="/">Home</a>
      <a href="/security-check.html" aria-current="page">Security Check</a>
      <a href="/#learn">Learn</a>
      <a href="/#about">About</a>
    </nav>
  </header>

  <main>
    <section class="security-hero">
      <p class="eyebrow">YOUR DIGITAL SAFETY, STARTS HERE</p>
      <h1>
        Before you trust it.<br>
        <em>Check it.</em>
      </h1>
      <p>
        Check suspicious files and websites, understand the risks,
        and find trusted places to verify what you're dealing with.
      </p>
    </section>

    <section class="security-tools">
      <div class="security-tool-card">
        <span class="eyebrow">01 / FILE ANALYSIS</span>
        <div class="tool-icon">↗</div>
        <h2>Check a file.</h2>
        <p>
          Have a suspicious download? Start by examining its
          digital fingerprint and file information.
        </p>

        <label for="securityFile">Choose a file</label>
        <input type="file" id="securityFile">

        <button id="analyzeFile" class="security-button">
          Analyze file →
        </button>

        <div id="fileSecurityResult" class="security-result"></div>
      </div>

      <div class="security-tool-card">
        <span class="eyebrow">02 / WEBSITE ANALYSIS</span>
        <div class="tool-icon">◎</div>
        <h2>Check a website.</h2>
        <p>
          Unsure about a link? Inspect its address for common
          warning signs before visiting.
        </p>

        <label for="securityUrl">Website address</label>
        <input
          type="url"
          id="securityUrl"
          placeholder="https://example.com"
        >

        <button id="analyzeUrl" class="security-button">
          Inspect website →
        </button>

        <div id="urlSecurityResult" class="security-result"></div>
      </div>
    </section>

    <section class="verification-hub">
      <div class="verification-heading">
        <span class="eyebrow">03 / INDEPENDENT VERIFICATION</span>
        <h2>Don't just take our word for it.</h2>
        <p>
          Security is stronger when you verify. Use trusted
          external tools to investigate suspicious files,
          links and websites.
        </p>
      </div>

      <div class="verification-grid">
        <article class="verification-card">
          <span class="verification-number">01</span>
          <h3>VirusTotal</h3>
          <p>
            Check file hashes, URLs, domains and IP addresses
            against multiple security vendors.
          </p>
          <a href="https://www.virustotal.com/"
             target="_blank" rel="noopener noreferrer">
            Verify with VirusTotal ↗
          </a>
        </article>

        <article class="verification-card">
          <span class="verification-number">02</span>
          <h3>urlscan.io</h3>
          <p>
            Investigate how a website behaves, what resources
            it loads and which domains it connects to.
          </p>
          <a href="https://urlscan.io/"
             target="_blank" rel="noopener noreferrer">
            Investigate with urlscan ↗
          </a>
        </article>

        <article class="verification-card">
          <span class="verification-number">03</span>
          <h3>Google Safe Browsing</h3>
          <p>
            Look up Google's current site-status information
            for known dangerous websites.
          </p>
          <a href="https://transparencyreport.google.com/safe-browsing/search"
             target="_blank" rel="noopener noreferrer">
            Check with Google ↗
          </a>
        </article>

        <article class="verification-card">
          <span class="verification-number">04</span>
          <h3>Microsoft Security Intelligence</h3>
          <p>
            Explore Microsoft's malware research, threat
            intelligence and security resources.
          </p>
          <a href="https://www.microsoft.com/en-us/wdsi"
             target="_blank" rel="noopener noreferrer">
            Explore Microsoft Security ↗
          </a>
        </article>
      </div>

      <div class="verification-warning">
        <strong>A note before you verify.</strong>
        <p>
          External services have their own privacy policies.
          Avoid submitting confidential documents, private
          URLs or sensitive information unless you understand
          how the service handles submitted data.
        </p>
      </div>
    </section>
  </main>
`;

const securityFile = document.querySelector('#securityFile');
const analyzeFile = document.querySelector('#analyzeFile');
const fileSecurityResult = document.querySelector('#fileSecurityResult');

const securityUrl = document.querySelector('#securityUrl');
const analyzeUrl = document.querySelector('#analyzeUrl');
const urlSecurityResult = document.querySelector('#urlSecurityResult');

// Escape user-provided content before inserting it into HTML.
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

// Send the SHA-256 fingerprint to our backend.
async function checkFileReputation(hash) {
  const response = await fetch('/api/check/file', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ sha256: hash })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'File reputation request failed.');
  }

  return data;
}

// Send the website address to our backend.
async function checkUrlReputation(url) {
  const response = await fetch('/api/check/url', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ url })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Website reputation request failed.');
  }

  return data;
}



function reputationHTML(result) {
  const status = result.status || 'unverified';
  const stats = result.stats || {};

  const verdicts = {
    threat_detected: {
      label: 'THREAT DETECTED',
      description: 'One or more security engines flagged this indicator as malicious.',
      className: 'll-danger'
    },
    potentially_malicious: {
      label: 'POTENTIALLY MALICIOUS',
      description: 'One or more engines reported suspicious activity.',
      className: 'll-warning'
    },
    no_known_threats: {
      label: 'NO KNOWN THREATS',
      description: 'No malicious or suspicious detections were reported in this analysis.',
      className: 'll-success'
    },
    unverified: {
      label: 'UNVERIFIED',
      description: 'There is not enough reputation evidence to provide a verdict.',
      className: 'll-neutral'
    }
  };

  const verdict = verdicts[status] || verdicts.unverified;

  const count = (value) => {
    const number = Number(value);
    return Number.isFinite(number) && number >= 0
      ? number
      : 0;
  };

  const malicious = count(stats.malicious);
  const suspicious = count(stats.suspicious);
  const harmless = count(stats.harmless);
  const undetected = count(stats.undetected);
  const timeout = count(stats.timeout);
  const unsupported = count(stats['type-unsupported']);

  const total = count(result.totalEngines) ||
    malicious + suspicious + harmless +
    undetected + timeout + unsupported;

  const detections = malicious + suspicious;
  const detectionRate = total > 0
    ? Math.min(100, (detections / total) * 100)
    : 0;

  const analysisDate = result.lastAnalysisDate
    ? new Date(result.lastAnalysisDate).toLocaleString()
    : 'Not available';

  const hasReport =
    status === 'threat_detected' ||
    status === 'potentially_malicious' ||
    status === 'no_known_threats';

  let recommendation;

  if (status === 'threat_detected') {
    recommendation =
      'Avoid opening or executing this item. If you have already interacted with it, investigate your device and consider seeking trusted security assistance.';
  } else if (status === 'potentially_malicious') {
    recommendation =
      'Treat this item cautiously. Avoid entering credentials, downloading files or interacting with it until you have investigated further.';
  } else if (status === 'no_known_threats') {
    recommendation =
      'No malicious or suspicious detections appeared in this report. Continue using normal security precautions because zero detections do not guarantee safety.';
  } else {
    recommendation =
      'No usable reputation report is available. Do not interpret missing information as proof of safety. Consult another trusted security source.';
  }

  return `
    <section class="ll-report">

      <div class="ll-report-header">
        <div>
          <span class="ll-eyebrow">THREAT INTELLIGENCE REPORT</span>
          <h3>Security assessment</h3>
        </div>
        <span class="ll-live-label">
          ${escapeHTML(result.source || 'Reputation provider')}
        </span>
      </div>

      <div class="ll-verdict ${verdict.className}">
        <span class="ll-verdict-dot"></span>
        <div>
          <strong>${verdict.label}</strong>
          <p>${verdict.description}</p>
        </div>
      </div>

      ${
        hasReport
          ? `
            <div class="ll-detection-summary">
              <div>
                <span class="ll-eyebrow">DETECTIONS</span>
                <div class="ll-detection-number">
                  ${malicious + suspicious}
                  <span>/ ${total}</span>
                </div>
                <p>Malicious and suspicious classifications</p>
              </div>

              <div class="ll-meter">
                <div class="ll-meter-track">
                  <div
                    class="ll-meter-fill ${verdict.className}"
                    style="width:${detectionRate}%"
                  ></div>
                </div>
                <span>${detectionRate.toFixed(1)}% detection ratio</span>
              </div>
            </div>

            <div class="ll-engine-breakdown">
              <h4>Engine breakdown</h4>

              <div class="ll-engine-grid">
                <div class="ll-engine-item">
                  <span class="ll-engine-indicator ll-red"></span>
                  <div>
                    <strong>${malicious}</strong>
                    <span>Malicious</span>
                  </div>
                </div>

                <div class="ll-engine-item">
                  <span class="ll-engine-indicator ll-orange"></span>
                  <div>
                    <strong>${suspicious}</strong>
                    <span>Suspicious</span>
                  </div>
                </div>

                <div class="ll-engine-item">
                  <span class="ll-engine-indicator ll-green"></span>
                  <div>
                    <strong>${harmless}</strong>
                    <span>Harmless</span>
                  </div>
                </div>

                <div class="ll-engine-item">
                  <span class="ll-engine-indicator ll-grey"></span>
                  <div>
                    <strong>${undetected}</strong>
                    <span>Undetected</span>
                  </div>
                </div>

                <div class="ll-engine-item">
                  <span class="ll-engine-indicator ll-grey"></span>
                  <div>
                    <strong>${timeout}</strong>
                    <span>Timed out</span>
                  </div>
                </div>

                <div class="ll-engine-item">
                  <span class="ll-engine-indicator ll-grey"></span>
                  <div>
                    <strong>${unsupported}</strong>
                    <span>Unsupported</span>
                  </div>
                </div>
              </div>
            </div>
          `
          : `
            <div class="ll-no-report">
              <h4>No existing reputation report</h4>
              <p>
                VirusTotal did not return an existing report for this
                indicator. This does not mean it is safe.
              </p>
            </div>
          `
      }

      <div class="ll-report-details">
        <h4>Report information</h4>

        <div>
          <span>Provider</span>
          <strong>${escapeHTML(result.source || 'Unknown')}</strong>
        </div>

        <div>
          <span>Connection mode</span>
          <strong>${escapeHTML(result.mode || 'Unknown')}</strong>
        </div>

        <div>
          <span>Last analysis</span>
          <strong>${escapeHTML(analysisDate)}</strong>
        </div>
      </div>

      <div class="ll-recommendation">
        <span class="ll-eyebrow">RECOMMENDED ACTION</span>
        <p>${recommendation}</p>
      </div>

      <p class="ll-report-disclaimer">
        This report reflects existing third-party threat intelligence.
        It is not a guarantee of safety. Detection results can change,
        and independent security engines may disagree.
      </p>

    </section>
  `;
}



// FILE ANALYSIS
analyzeFile.addEventListener('click', async () => {
  const file = securityFile.files[0];

  if (!file) {
    fileSecurityResult.textContent = 'Please select a file first.';
    return;
  }

  if (!crypto.subtle) {
    fileSecurityResult.textContent =
      'Secure browser context required. Open this page through localhost or HTTPS.';
    return;
  }

  analyzeFile.disabled = true;
  analyzeFile.textContent = 'Analyzing...';
  fileSecurityResult.textContent = 'Generating fingerprint...';

  try {
    // The file stays in the browser. Only its hash is sent to the backend.
    const buffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);

    const hash = Array.from(new Uint8Array(hashBuffer))
      .map(byte => byte.toString(16).padStart(2, '0'))
      .join('');

    fileSecurityResult.innerHTML = `
      <h3>File fingerprint generated</h3>
      <p><strong>File:</strong> ${escapeHTML(file.name)}</p>
      <p><strong>Size:</strong> ${(file.size / 1024).toFixed(2)} KB</p>
      <p><strong>Type:</strong> ${escapeHTML(file.type || 'Unknown')}</p>
      <p><strong>SHA-256 fingerprint:</strong></p>
      <code class="hash-value">${hash}</code>
      <p class="result-note">
        This fingerprint identifies the exact file contents.
        It does not independently detect malware.
      </p>
      <p>Contacting Loot & Lock backend...</p>
    `;

    try {
      const result = await checkFileReputation(hash);

      fileSecurityResult.innerHTML += reputationHTML(result);
    } catch (error) {
      fileSecurityResult.innerHTML += `
        <p class="result-note">
          Backend connection failed:
          ${escapeHTML(error.message)}
          <br>Fingerprint generation succeeded, but reputation
          lookup could not be completed.
        </p>
      `;
    }

    fileSecurityResult.innerHTML += `
      <a
        href="https://www.virustotal.com/gui/file/${hash}"
        target="_blank"
        rel="noopener noreferrer"
      >
        Look up this fingerprint on VirusTotal ↗
      </a>
    `;
  } catch (error) {
    fileSecurityResult.textContent =
      'We could not analyze this file. Please try again.';
  } finally {
    analyzeFile.disabled = false;
    analyzeFile.textContent = 'Analyze file →';
  }
});

// WEBSITE ANALYSIS
analyzeUrl.addEventListener('click', async () => {
  const value = securityUrl.value.trim();

  if (!value) {
    urlSecurityResult.textContent = 'Please enter a website address.';
    return;
  }

  let parsedUrl;

  try {
    parsedUrl = new URL(value);
  } catch {
    urlSecurityResult.textContent =
      'This does not look like a valid URL. Include https:// or http://.';
    return;
  }

  if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
    urlSecurityResult.textContent =
      'Only HTTP and HTTPS website addresses can be checked.';
    return;
  }

  const warnings = [];

  if (parsedUrl.protocol !== 'https:') {
    warnings.push('This website does not use HTTPS.');
  }

  if (parsedUrl.username || parsedUrl.password) {
    warnings.push('The URL contains embedded login credentials.');
  }

  if (
    parsedUrl.hostname.startsWith('xn--') ||
    parsedUrl.hostname.includes('.xn--')
  ) {
    warnings.push('The hostname contains an internationalized domain encoding.');
  }

  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(parsedUrl.hostname)) {
    warnings.push('The website uses an IP address instead of a domain name.');
  }

  if (parsedUrl.hostname.length > 50) {
    warnings.push('The hostname is unusually long.');
  }

  const encodedUrl = encodeURIComponent(parsedUrl.href);

  analyzeUrl.disabled = true;
  analyzeUrl.textContent = 'Inspecting...';

  urlSecurityResult.innerHTML = `
    <h3>
      ${warnings.length ? 'Warning signs found' : 'No basic warning signs found'}
    </h3>
    <p>
      ${warnings.length
        ? 'Our preliminary inspection found:'
        : 'Our basic checks did not identify the warning signs we tested for.'}
    </p>
    ${
      warnings.length
        ? `<ul>${warnings.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>`
        : '<p>No obvious issues were identified by these basic checks.</p>'
    }
    <p class="result-note">
      This is a preliminary inspection, not a confirmed security verdict.
      A website can still be malicious even if no warning signs are found.
    </p>
    <p>Contacting Loot & Lock backend...</p>
  `;

  try {
    const result = await checkUrlReputation(parsedUrl.href);

    urlSecurityResult.innerHTML += reputationHTML(result);
  } catch (error) {
    urlSecurityResult.innerHTML += `
      <p class="result-note">
        Backend reputation lookup could not be completed:
        ${escapeHTML(error.message)}
      </p>
    `;
  }

  urlSecurityResult.innerHTML += `
    <a
      href="https://www.virustotal.com/gui/search/${encodedUrl}"
      target="_blank"
      rel="noopener noreferrer"
    >
      Check this URL on VirusTotal ↗
    </a>
  `;

  analyzeUrl.disabled = false;
  analyzeUrl.textContent = 'Inspect website →';
});
