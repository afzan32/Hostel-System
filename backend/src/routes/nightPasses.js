import express from 'express';
import { getCollection, appendItem, updateItem } from '../lib/store.js';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(getCollection('nightPasses'));
});

router.post('/', (req, res) => {
  const base = req.body || {};
  const nightPass = {
    id: 
p,
    studentId: base.studentId,
    roomNumber: base.roomNumber,
    date: base.date,
    arrivalTime: base.arrivalTime,
    dispatchTime: base.dispatchTime,
    reason: base.reason,
    status: base.status || 'pending',
    submittedAt: new Date().toISOString()
  };
  appendItem('nightPasses', nightPass);
  res.status(201).json(nightPass);
});

router.patch('/:id', (req, res) => {
  const updated = updateItem('nightPasses', np => np.id === req.params.id, req.body || {});
  if (!updated) return res.status(404).json({ message: 'Night pass not found' });
  res.json(updated);
});

export default router;
