import { getCollection } from '../lib/store.js';
import express from 'express';

const router = express.Router();

router.post('/login', (req, res) => {
  const { username, password, role } = req.body || {};

  if (role === 'student') {
    const students = getCollection('students');
    const student = students.find(s => s.registrationNumber === username && s.password === password && s.isApproved);
    if (!student) return res.status(401).json({ message: 'Invalid credentials' });
    return res.json({ id: student.id, name: student.name, role: 'student', registrationNumber: student.registrationNumber, roomNumber: student.roomNumber });
  }

  if (role === 'security') {
    const securities = getCollection('securities');
    const security = securities.find(s => s.username === username && s.password === password);
    if (!security) return res.status(401).json({ message: 'Invalid credentials' });
    return res.json({ id: security.id, name: security.name, role: 'security', username: security.username });
  }

  if (role === 'warden') {
    const warden = getCollection('warden');
    if (warden && warden.username === username && warden.password === password) {
      return res.json({ id: warden.id, name: warden.name, role: 'warden', username: warden.username });
    }
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  return res.status(400).json({ message: 'Unknown role' });
});

export default router;
