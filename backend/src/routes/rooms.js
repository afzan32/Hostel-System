import express from 'express';
import { getCollection, updateItem, setCollection } from '../lib/store.js';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(getCollection('rooms'));
});

router.patch('/:number', (req, res) => {
  const number = req.params.number;
  const updates = req.body || {};
  const updated = updateItem('rooms', r => r.number === number, updates);
  if (!updated) return res.status(404).json({ message: 'Room not found' });
  res.json(updated);
});

export default router;
