import express from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

// 1. MongoDB 연결
mongoose.connect('mongodb://localhost:27017/testDB')
  .then(() => console.log('MongoDB connected 🎉'))
  .catch(err => console.error('MongoDB connection error:', err));

// 2. 간단한 User 스키마 & 모델
const userSchema = new mongoose.Schema({
  name: String,
  age: Number
});

const User = mongoose.model('User', userSchema);

// 3. health check 라우트
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// 4. 샘플 사용자 생성 (POST /users)
app.post('/users', async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. 모든 사용자 조회 (GET /users)
app.get('/users', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));