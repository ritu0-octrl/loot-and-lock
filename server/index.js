import express from 'express';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fileProvider, urlProvider } from './providers.js';


dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json({ limit: '10kb' }));

// Check whether the backend is running
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    application: 'Loot & Lock',
    environment: 'prototype'
  });
});

// File reputation lookup using a SHA-256 fingerprint
app.post('/api/check/file', async (req, res) => {
  const { sha256 } = req.body || {};

  if (
    typeof sha256 !== 'string' ||
    !/^[a-fA-F0-9]{64}$/.test(sha256)
  ) {
    return res.status(400).json({
      status: 'invalid_input',
      message: 'Please provide a valid SHA-256 fingerprint.'
    });
  }

  try {
    const result = await fileProvider.checkHash(sha256);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'File reputation lookup failed.'
    });
  }
});

// Website reputation lookup
app.post('/api/check/url', async (req, res) => {
  const { url } = req.body || {};

  if (typeof url !== 'string' || url.length > 2048) {
    return res.status(400).json({
      status: 'invalid_input',
      message: 'Please provide a valid website address.'
    });
  }

  let parsed;
  
try {
  parsed = new URL(url);
} catch {
  return res.status(400).json({
    status: 'invalid_input',
    message: 'The website address is invalid.'
  });
}


  if (!['http:', 'https:'].includes(parsed.protocol)) {
    return res.status(400).json({
      status: 'invalid_input',
      message: 'Only HTTP and HTTPS addresses are supported.'
    });
  }

  if (parsed.username || parsed.password) {
    return res.status(400).json({
      status: 'invalid_input',
      message: 'URLs containing embedded credentials are not accepted.'
    });
  }

  try {
    const result = await urlProvider.checkUrl(parsed.href);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Website reputation lookup failed.'
    });
  }
});
// Serve the production website built by Vite
app.use(express.static(path.join(__dirname, '../dist')));
app.listen(PORT, () => {
  console.log(`Loot & Lock backend running at http://localhost:${PORT}`);
});
