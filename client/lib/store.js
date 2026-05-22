const SEED_COURSES = [
  { id: 1, code: 'CS101', title: 'Introduction to Programming', department: 'Computer Science', credits: 3, capacity: 40, schedule: 'Mon/Wed 10:00–11:30', semester: 'Fall 2026' },
  { id: 2, code: 'CS201', title: 'Data Structures', department: 'Computer Science', credits: 4, capacity: 35, schedule: 'Tue/Thu 13:00–14:30', semester: 'Fall 2026' },
  { id: 3, code: 'MATH150', title: 'Calculus I', department: 'Mathematics', credits: 4, capacity: 50, schedule: 'Mon/Wed/Fri 09:00–10:00', semester: 'Fall 2026' },
  { id: 4, code: 'ENG102', title: 'Academic Writing', department: 'English', credits: 3, capacity: 30, schedule: 'Tue 11:00–13:30', semester: 'Fall 2026' },
  { id: 5, code: 'BUS210', title: 'Principles of Management', department: 'Business', credits: 3, capacity: 45, schedule: 'Thu 15:00–17:30', semester: 'Fall 2026' },
  { id: 6, code: 'PHY110', title: 'General Physics I', department: 'Physics', credits: 4, capacity: 40, schedule: 'Mon/Wed 14:00–15:30', semester: 'Fall 2026' },
];

function getMemory() {
  if (!globalThis.__registrationStore) {
    globalThis.__registrationStore = { registrations: [], nextId: 1 };
  }
  return globalThis.__registrationStore;
}

export function validateRegistration(body) {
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

function countEnrolled(courseId, registrations) {
  return registrations.filter((r) => r.courseIds.includes(courseId)).length;
}

export function getCourseById(id) {
  return SEED_COURSES.find((c) => c.id === Number(id));
}

export function getCourses() {
  const { registrations } = getMemory();
  return SEED_COURSES.map((course) => {
    const enrolled = countEnrolled(course.id, registrations);
    return {
      ...course,
      enrolled,
      seatsLeft: Math.max(0, course.capacity - enrolled),
    };
  });
}

export function getRegistrations() {
  return [...getMemory().registrations].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
}

export function getStats() {
  return {
    totalRegistrations: getMemory().registrations.length,
    totalCourses: SEED_COURSES.length,
  };
}

export function createRegistration(data) {
  for (const courseId of data.courseIds) {
    if (!getCourseById(courseId)) {
      throw new Error(`Course ${courseId} not found.`);
    }
  }

  const store = getMemory();
  const registration = {
    id: store.nextId++,
    studentId: data.studentId,
    fullName: data.fullName,
    email: data.email,
    phone: data.phone || null,
    academicYear: data.academicYear,
    program: data.program,
    registrationType: data.registrationType,
    paymentMethod: data.paymentMethod || null,
    newsletter: Boolean(data.newsletter),
    termsAccepted: Boolean(data.termsAccepted),
    notes: data.notes || null,
    courseIds: data.courseIds,
    createdAt: new Date().toISOString(),
  };

  store.registrations.push(registration);
  return registration;
}
