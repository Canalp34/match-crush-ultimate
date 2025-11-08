import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { db } from './firebaseConfig.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ==================== HEALTH CHECK ====================
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend running!', timestamp: new Date() });
});

// ==================== AUTH ENDPOINTS ====================

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    if (email.length < 5) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password too short' });
    }

    res.json({
      success: true,
      userId: 'user123',
      token: 'mock-token-' + Date.now(),
      user: { email, username: 'Player1' }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Signup
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { email, password, username } = req.body;

    // Validation
    if (!email || !password || !username) {
      return res.status(400).json({ error: 'All fields required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    if (username.length < 3) {
      return res.status(400).json({ error: 'Username too short' });
    }

    res.json({
      success: true,
      userId: 'user' + Date.now(),
      user: { email, username }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== PLAYER ENDPOINTS ====================

// Get Player Stats
app.get('/api/player/:userId/stats', async (req, res) => {
  try {
    const { userId } = req.params;
    
    res.json({
      userId,
      level: 1,
      coins: 1000,
      gems: 50,
      experience: 0,
      bestLevel: 1,
      totalGames: 0,
      winRate: 0
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Level Complete
app.post('/api/player/:userId/level-complete', async (req, res) => {
  try {
    const { userId } = req.params;
    const { levelNumber, score, timeSpent } = req.body;
    
    const coinReward = 50 + levelNumber * 10;
    const xpReward = 100 + levelNumber * 10;
    
    res.json({
      success: true,
      coinReward,
      xpReward,
      gemsReward: Math.floor(levelNumber / 10)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== LEADERBOARD ENDPOINTS ====================

// Global Leaderboard
app.get('/api/leaderboard/global', async (req, res) => {
  try {
    res.json([
      { name: 'Player1', level: 50, score: 50000 },
      { name: 'Player2', level: 45, score: 45000 },
      { name: 'Player3', level: 40, score: 40000 }
    ]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Player Rank
app.get('/api/leaderboard/rank/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    res.json({ userId, rank: 1, percentile: 99 });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== QUESTS ENDPOINTS ====================

app.get('/api/quests/daily/:userId', async (req, res) => {
  try {
    res.json([
      { id: 1, name: 'Morning Match', goal: 3, progress: 0, reward: { coins: 200 } },
      { id: 2, name: 'Combo Master', goal: 1, progress: 0, reward: { gems: 10 } },
      { id: 3, name: 'Boss Slayer', goal: 1, progress: 0, reward: { coins: 500 } }
    ]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== SHOP ENDPOINTS ====================

app.post('/api/shop/purchase', async (req, res) => {
  try {
    const { userId, bundleId } = req.body;
    
    res.json({ success: true, message: 'Purchase complete' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== ERROR HANDLING ====================

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// ==================== START SERVER ====================

app.listen(PORT, () => {
  console.log(`🚀 Match Crush Backend running on port ${PORT}`);
  console.log(`📡 API ready at http://localhost:${PORT}/api`);
});
