import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import roomRoutes from './routes/rooms.js';
import studentRoutes from './routes/students.js';
import securityRoutes from './routes/securities.js';
import nightPassRoutes from './routes/nightPasses.js';
import keyTxnRoutes from './routes/keyTransactions.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/auth', authRoutes);
app.use('/rooms', roomRoutes);
app.use('/students', studentRoutes);
app.use('/securities', securityRoutes);
app.use('/night-passes', nightPassRoutes);
app.use('/key-transactions', keyTxnRoutes);

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
