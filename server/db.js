import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = process.env.DATABASE_PATH || path.join(dataDir, 'registrations.db');
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    department TEXT NOT NULL,
    credits INTEGER NOT NULL,
    capacity INTEGER NOT NULL DEFAULT 30,
    schedule TEXT NOT NULL,
    semester TEXT NOT NULL DEFAULT 'Fall 2026'
  );

  CREATE TABLE IF NOT EXISTS registrations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id TEXT NOT NULL,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    academic_year TEXT NOT NULL,
    program TEXT NOT NULL,
    registration_type TEXT NOT NULL,
    payment_method TEXT,
    newsletter INTEGER NOT NULL DEFAULT 0,
    terms_accepted INTEGER NOT NULL DEFAULT 0,
    notes TEXT,
    course_ids TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

const courseCount = db.prepare('SELECT COUNT(*) as count FROM courses').get();
if (courseCount.count === 0) {
  const insert = db.prepare(`
    INSERT INTO courses (code, title, department, credits, capacity, schedule, semester)
    VALUES (@code, @title, @department, @credits, @capacity, @schedule, @semester)
  `);

  const seedCourses = [
    { code: 'CS101', title: 'Introduction to Programming', department: 'Computer Science', credits: 3, capacity: 40, schedule: 'Mon/Wed 10:00–11:30', semester: 'Fall 2026' },
    { code: 'CS201', title: 'Data Structures', department: 'Computer Science', credits: 4, capacity: 35, schedule: 'Tue/Thu 13:00–14:30', semester: 'Fall 2026' },
    { code: 'MATH150', title: 'Calculus I', department: 'Mathematics', credits: 4, capacity: 50, schedule: 'Mon/Wed/Fri 09:00–10:00', semester: 'Fall 2026' },
    { code: 'ENG102', title: 'Academic Writing', department: 'English', credits: 3, capacity: 30, schedule: 'Tue 11:00–13:30', semester: 'Fall 2026' },
    { code: 'BUS210', title: 'Principles of Management', department: 'Business', credits: 3, capacity: 45, schedule: 'Thu 15:00–17:30', semester: 'Fall 2026' },
    { code: 'PHY110', title: 'General Physics I', department: 'Physics', credits: 4, capacity: 40, schedule: 'Mon/Wed 14:00–15:30', semester: 'Fall 2026' },
  ];

  const insertMany = db.transaction((courses) => {
    for (const course of courses) insert.run(course);
  });
  insertMany(seedCourses);
}

export function getCourses() {
  return db.prepare(`
    SELECT id, code, title, department, credits, capacity, schedule, semester,
      (SELECT COUNT(*) FROM registrations r, json_each(r.course_ids) je
       WHERE CAST(je.value AS INTEGER) = courses.id) as enrolled
    FROM courses
    ORDER BY department, code
  `).all();
}

export function getCourseById(id) {
  return db.prepare('SELECT * FROM courses WHERE id = ?').get(id);
}

export function createRegistration(data) {
  const stmt = db.prepare(`
    INSERT INTO registrations (
      student_id, full_name, email, phone, academic_year, program,
      registration_type, payment_method, newsletter, terms_accepted,
      notes, course_ids
    ) VALUES (
      @studentId, @fullName, @email, @phone, @academicYear, @program,
      @registrationType, @paymentMethod, @newsletter, @termsAccepted,
      @notes, @courseIds
    )
  `);

  const result = stmt.run({
    studentId: data.studentId,
    fullName: data.fullName,
    email: data.email,
    phone: data.phone || null,
    academicYear: data.academicYear,
    program: data.program,
    registrationType: data.registrationType,
    paymentMethod: data.paymentMethod || null,
    newsletter: data.newsletter ? 1 : 0,
    termsAccepted: data.termsAccepted ? 1 : 0,
    notes: data.notes || null,
    courseIds: JSON.stringify(data.courseIds),
  });

  return { id: result.lastInsertRowid, ...data };
}

export function getRegistrations() {
  const rows = db.prepare(`
    SELECT * FROM registrations ORDER BY created_at DESC
  `).all();

  return rows.map((row) => ({
    id: row.id,
    studentId: row.student_id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    academicYear: row.academic_year,
    program: row.program,
    registrationType: row.registration_type,
    paymentMethod: row.payment_method,
    newsletter: Boolean(row.newsletter),
    termsAccepted: Boolean(row.terms_accepted),
    notes: row.notes,
    courseIds: JSON.parse(row.course_ids),
    createdAt: row.created_at,
  }));
}

export function getStats() {
  const totalRegistrations = db.prepare('SELECT COUNT(*) as count FROM registrations').get().count;
  const totalCourses = db.prepare('SELECT COUNT(*) as count FROM courses').get().count;
  return { totalRegistrations, totalCourses };
}

export default db;
