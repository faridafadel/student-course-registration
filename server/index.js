import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import {
  getCourses,
  getCourseById,
  createRegistration,
  getRegistrations,
  getStats,
} from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;

const allowedOrigins = process.env.CLIENT_URL
  ? [process.env.CLIENT_URL]
  : ['http://localhost:5173', 'http://127.0.0.1:5173'];

app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.json());

function validateRegistration(body) {
  const errors = [];
  if (!body.studentId?.trim()) errors.push('Student ID is required.');
  if (!body.fullName?.trim()) errors.push('Full name is required.');
  if (!body.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
    errors.push('A valid email address is required.');
  }
  if (!body.academicYear) errors.push('Academic year is required.');
  if (!body.program) errors.push('Program is required.');
  if (!body.registrationType) errors.push('Registration type is required.');
  if (!body.termsAccepted) errors.push('You must accept the terms and conditions.');
  if (!Array.isArray(body.courseIds) || body.courseIds.length === 0) {
    errors.push('Select at least one course.');
  }
  return errors;
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/courses', (_req, res) => {
  try {
    const courses = getCourses().map((c) => ({
      ...c,
      seatsLeft: Math.max(0, c.capacity - (c.enrolled || 0)),
    }));
    res.json(courses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch courses.' });
  }
});

app.get('/api/registrations', (_req, res) => {
  try {
    res.json(getRegistrations());
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch registrations.' });
  }
});

app.get('/api/stats', (_req, res) => {
  try {
    res.json(getStats());
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch stats.' });
  }
});

app.post('/api/registrations', (req, res) => {
  const errors = validateRegistration(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join(' ') });
  }

  try {
    for (const courseId of req.body.courseIds) {
      const course = getCourseById(courseId);
      if (!course) {
        return res.status(400).json({ error: `Course ${courseId} not found.` });
      }
    }

    const registration = createRegistration(req.body);
    res.status(201).json({
      message: 'Registration submitted successfully.',
      registration,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save registration.' });
  }
});

const clientDist = path.join(__dirname, '../client/dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  if (fs.existsSync(clientDist)) {
    console.log('Serving production frontend from client/dist');
  }
});
