const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;

// In-memory high score list (resets when server restarts).
const highScores = [];
const MAX_SCORES = 10;

// CORS allowlist: comma-separated origins via env var ALLOWED_ORIGINS,
// e.g. "https://snake-client.onrender.com,https://snake.example.com".
// If unset, all origins are allowed (useful for local dev).
const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
  })
);
app.use(express.json());

// Render and other PaaS providers terminate TLS upstream; trust the proxy
// so req.ip and secure cookies behave correctly.
app.set('trust proxy', 1);

// Lightweight health endpoint for platform health checks.
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

const isValidScorePayload = (payload) => {
  if (!payload || typeof payload !== 'object') return false;
  const { name, score } = payload;

  const hasValidName = typeof name === 'string' && name.trim().length >= 1 && name.trim().length <= 20;
  const hasValidScore = Number.isInteger(score) && score >= 0;
  return hasValidName && hasValidScore;
};

app.get('/scores', (_req, res) => {
  res.json({ scores: highScores });
});

app.post('/scores', (req, res) => {
  if (!isValidScorePayload(req.body)) {
    return res.status(400).json({
      message: 'Invalid payload. Expected: { name: string (1-20 chars), score: integer >= 0 }',
    });
  }

  const entry = {
    name: req.body.name.trim(),
    score: req.body.score,
    createdAt: new Date().toISOString(),
  };

  highScores.push(entry);
  highScores.sort((a, b) => b.score - a.score || a.createdAt.localeCompare(b.createdAt));

  if (highScores.length > MAX_SCORES) {
    highScores.length = MAX_SCORES;
  }

  return res.status(201).json({ message: 'Score saved', entry });
});

app.listen(PORT, () => {
  console.log(`Snake API running on http://localhost:${PORT}`);
});
