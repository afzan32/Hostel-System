import express from 'express';
import { getCollection, appendItem, removeItem } from '../lib/store.js';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(getCollection('securities'));
});

router.post('/', (req, res) => {
  const security = { ...req.body, id: req.body?.id || sec };
  appendItem('securities', security);
  res.status(201).json(security);
});

router.delete('/:id', (req, res) => {
  const removed = removeItem('securities', s => s.id === req.params.id);
  if (!removed) return res.status(404).json({ message: 'Not found' });
  res.status(204).end();
});

export default router;
