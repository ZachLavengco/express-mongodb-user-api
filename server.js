const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/User');
const app = express();
app.use(express.json());
app.get('/health', (req, res) => res.json({ ok: true }));
app.post('/users', async (req, res) => {
  const u = await User.create(req.body);
  res.status(201).json(u);
});
const port = process.env.PORT || 3000;
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/demo', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => app.listen(port, () => console.log('listening', port)));
