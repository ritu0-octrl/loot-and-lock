# Loot & Lock

**Your Digital Security, Decoded.**

Loot & Lock is a web-based cybersecurity awareness, threat-intelligence and recovery-assistance application. It helps everyday users check suspicious files and websites against existing threat-intelligence reports, learn about common cyber threats, and follow guided steps after a security incident.

> Loot & Lock is not an antivirus. It does not monitor devices, scan files in a sandbox, or remove malware.

Repository: https://github.com/ritu0-octrl/loot-and-lock

---

## Features

- **Security Check:** look up the reputation of a file (by SHA-256 hash) or a website (by URL) using existing VirusTotal reports.
- **Learn:** educational content on six threat categories: malware, phishing, online scams, ransomware, identity theft and data breaches.
- **Recovery Center:** incident-specific checklists for phishing, suspicious files and malware, compromised accounts, data breaches and ransomware.
- **Home:** an introduction to the platform and links to its tools.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript, Vite |
| Backend | Node.js, Express.js |
| Threat intelligence | VirusTotal API v3 |
| Version control | Git / GitHub |
| Deployment | Render |

---

## Architecture

```
Browser (frontend)  ──►  Express backend  ──►  VirusTotal API v3
   HTML / JS / CSS        validates input,        existing file and
                          holds the API key       URL reports
```

- The **frontend** renders the pages, computes file fingerprints, and displays results.
- The **backend** (`server/index.js`) receives JSON requests, validates them, and serves the built frontend.
- The **provider module** (`server/providers.js`) sends requests to VirusTotal and formats the responses.
- In production, Vite builds the frontend into `dist/`, and Express serves those files together with the API routes.

### Project structure

| File | Purpose |
|---|---|
| `index.html` → `src/main.js` | Home page |
| `security-check.html` → `src/security-check.js` | File and URL lookup interface |
| `learn.html` | Cybersecurity learning content |
| `recovery.html` → `src/recovery.js` | Recovery Center guidance |
| `src/style.css` | Shared styling |
| `server/index.js` | Express routes and static hosting |
| `server/providers.js` | VirusTotal integration |
| `vite.config.js` | API proxy and multi-page build |
| `package.json` | Scripts and dependencies |

---

## API Endpoints

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/health` | GET | Returns basic status and environment labels |
| `/api/check/file` | POST | Validates a SHA-256 hash and returns the existing file report |
| `/api/check/url` | POST | Validates a URL and returns the existing URL report |

**Status codes:** `200` success · `400` invalid input · `500` server or provider failure. VirusTotal responses are mapped as follows: `404` (no report) becomes `unverified`, `401`/`403` indicates an invalid or restricted key, and `429` means the rate limit has been reached.

---

## How Lookups Work

**File reputation**
1. The browser calculates a SHA-256 fingerprint of the selected file.
2. The hash is sent to `POST /api/check/file`.
3. The backend confirms it is exactly 64 hexadecimal characters.
4. The backend requests the existing VirusTotal report for that hash.
5. The verdict and statistics are returned and displayed.

The original file is **not uploaded** in this flow.

**Website reputation**
1. The URL is sent to `POST /api/check/url`.
2. The backend checks that it is a string of at most 2,048 characters, parses it, allows only HTTP and HTTPS, and rejects embedded usernames and passwords.
3. The URL is converted to VirusTotal's URL-safe Base64 identifier.
4. The existing report is requested and returned.

### Verdicts

| Verdict | Meaning |
|---|---|
| `threat_detected` | The malicious count is greater than zero |
| `potentially_malicious` | No malicious detections, but some suspicious ones |
| `no_known_threats` | A report exists with no malicious or suspicious detections |
| `unverified` | No report exists, or there is not enough evidence |

> `no_known_threats` is not a guarantee of safety, and `unverified` does not mean safe. Reports can be old or incomplete.

---

## Security Design

- The VirusTotal API key is read from the `VT_API_KEY` environment variable on the backend and sent in the `x-apikey` header.
- The key is never placed in frontend JavaScript and is never committed to the repository. `.env` is listed in `.gitignore`.
- Express limits JSON request bodies to 10 KB.
- All input is validated on the backend, because browser-side checks can be bypassed.
- User-provided values are passed through an `escapeHTML` helper before being inserted into the page.

---

## Getting Started

### Prerequisites
- Node.js and npm
- A VirusTotal API v3 key

### Installation

```bash
git clone https://github.com/ritu0-octrl/loot-and-lock.git
cd loot-and-lock
npm install
```

### Configuration

Create a `.env` file in the project root:

```env
VT_API_KEY=your_virustotal_api_key
```

### Running

Check the `scripts` section of `package.json` for the exact commands. The app is built with Vite for the frontend and Express for the backend.

---

## Limitations

- Lookups use existing VirusTotal reports only. No fresh analysis is performed.
- The website check does not crawl the site or guarantee that the live page is safe.
- The Recovery Center provides instructions. It does not clean devices, reverse payments or restore accounts.
- Functionality depends on VirusTotal API permissions, quotas and rate limits.

## Future Improvements

- Show report freshness clearly and explain disagreement between security engines.
- Add automated tests for input validation, API errors and result rendering.
- Support additional reputation providers through the existing provider-module structure.
- Consider fresh-analysis submission, only with user consent and in line with API terms.
- Improve accessibility, mobile usability and multilingual learning content.

---

## Disclaimer

This project is for educational and awareness purposes. Do not use it as a replacement for antivirus software or professional incident response. Do not upload private or confidential files for testing.
