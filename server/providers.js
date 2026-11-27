
const VT_API = 'https://www.virustotal.com/api/v3';

async function getVirusTotalReport(endpoint) {
  const apiKey = process.env.VT_API_KEY;

  if (!apiKey) {
    throw new Error('VirusTotal API key is not configured.');
  }

  const response = await fetch(`${VT_API}${endpoint}`, {
    method: 'GET',
    headers: {
      accept: 'application/json',
      'x-apikey': apiKey
    }
  });

  // No existing report for this indicator.
  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error('VirusTotal API key is invalid or access is restricted.');
    }

    if (response.status === 429) {
      throw new Error('VirusTotal API rate limit reached.');
    }

    throw new Error(`VirusTotal request failed: ${response.status}`);
  }

  return response.json();
}

function getVerdict(stats = {}) {
  if ((stats.malicious || 0) > 0) {
    return 'threat_detected';
  }

  if ((stats.suspicious || 0) > 0) {
    return 'potentially_malicious';
  }

  return 'no_known_threats';
}

function getTotalEngines(stats = {}) {
  return Object.values(stats).reduce(
    (total, count) => total + (Number(count) || 0),
    0
  );
}

function formatReport(report) {
  const attributes = report.data.attributes;
  const stats = attributes.last_analysis_stats || {};

  return {
    status: getVerdict(stats),
    detections: stats.malicious || 0,
    suspicious: stats.suspicious || 0,
    totalEngines: getTotalEngines(stats),
    stats,
    lastAnalysisDate: attributes.last_analysis_date
      ? new Date(attributes.last_analysis_date * 1000).toISOString()
      : null
  };
}

export const fileProvider = {
  name: 'VirusTotal',
  mode: 'live',

  async checkHash(sha256) {
    const report = await getVirusTotalReport(
      `/files/${encodeURIComponent(sha256)}`
    );

    if (!report) {
      return {
        status: 'unverified',
        source: this.name,
        mode: this.mode,
        hash: sha256,
        detections: null,
        totalEngines: null,
        message: 'No existing VirusTotal report was found for this file hash.'
      };
    }

    return {
      source: this.name,
      mode: this.mode,
      hash: sha256,
      ...formatReport(report),
      message: 'Existing VirusTotal file report retrieved successfully.'
    };
  }
};

export const urlProvider = {
  name: 'VirusTotal',
  mode: 'live',

  async checkUrl(url) {
    // VirusTotal URL identifiers use URL-safe Base64 without padding.
    const urlId = Buffer.from(url, 'utf8').toString('base64url');

    const report = await getVirusTotalReport(
      `/urls/${urlId}`
    );

    if (!report) {
      return {
        status: 'unverified',
        source: this.name,
        mode: this.mode,
        url,
        message: 'No existing VirusTotal report was found for this URL.'
      };
    }

    return {
      source: this.name,
      mode: this.mode,
      url,
      ...formatReport(report),
      message: 'Existing VirusTotal URL report retrieved successfully.'
    };
  }
};
