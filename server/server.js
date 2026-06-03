require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

// ── Middleware ──────────────────────────────────────────────────────────────
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  'http://localhost:5176',
  'http://localhost:3000',
  'https://ai-business-insight-generator-fyp.vercel.app',
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.some(o => origin.startsWith(o))) {
      return callback(null, true);
    }
    callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));

// ── Health Check ────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  const key = process.env.GROQ_API_KEY || '';
  res.json({
    status: 'ok',
    groqKeySet: !!(key && !key.includes('your_actual')),
    groqKeyPreview: key ? `${key.slice(0, 4)}...${key.slice(-4)}` : 'NOT SET',
    groqKeyLength: key.length,
    jwtSecretSet: !!process.env.JWT_SECRET,
    mongoUri: process.env.MONGO_URI ? 'set' : 'not set',
  });
});

// ── Groq API Key Test ───────────────────────────────────────────────────────
app.get('/api/health/groq-test', async (req, res) => {
  const key = process.env.GROQ_API_KEY;
  if (!key) {
    return res.status(500).json({ status: 'fail', error: 'GROQ_API_KEY is not set' });
  }
  try {
    const OpenAI = require('openai');
    const client = new OpenAI({ apiKey: key, baseURL: 'https://api.groq.com/openai/v1' });
    const completion = await client.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [{ role: 'user', content: 'Say hello in one word.' }],
      max_tokens: 10,
    });
    res.json({ status: 'ok', reply: completion.choices[0]?.message?.content });
  } catch (err) {
    res.status(err.status || 500).json({
      status: 'fail',
      error: err.message,
      httpStatus: err.status,
      keyPreview: `${key.slice(0, 4)}...${key.slice(-4)}`,
    });
  }
});

// ── Routes ──────────────────────────────────────────────────────────────────
app.use('/api/auth', require('./routes/auth'));
app.use('/api/plans', require('./routes/plans'));
app.use('/api/ai', require('./routes/ai'));
app.use('/api/market', require('./routes/market'));

// ── MongoDB Connection ──────────────────────────────────────────────────────
const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.error('❌ MONGO_URI is not set — database will not work!');
    return;
  }
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');
  } catch (err) {
    console.error('❌ MongoDB Connection Error:', err.message);
    process.exit(1);
  }
};
connectDB();

// ── Startup Checks ──────────────────────────────────────────────────────────
if (!process.env.JWT_SECRET) {
  console.error('❌  JWT_SECRET is not set in .env — authentication will fail!');
}
if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY.includes('your_actual')) {
  console.error('❌  GROQ_API_KEY is not set in .env — AI generation will fail!');
} else {
  console.log('✅  Groq API key loaded.');
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => console.log(`🚀 Server running on port ${PORT}`));
