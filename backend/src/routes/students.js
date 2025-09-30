import express from 'express';
import { getCollection, updateItem } from '../lib/store.js';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(getCollection('students'));
});

router.patch('/:id', (req, res) => {
  const id = req.params.id;
  const updates = req.body || {};
  const updated = updateItem('students', s => s.id === id, updates);
  if (!updated) return res.status(404).json({ message: 'Student not found' });
  res.json(updated);
});

export default router;
