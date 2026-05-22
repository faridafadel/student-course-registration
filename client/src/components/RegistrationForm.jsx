import { useState } from 'react';
import './RegistrationForm.css';

const ACADEMIC_YEARS = [
  { value: '', label: 'Select year…' },
  { value: 'freshman', label: 'Freshman' },
  { value: 'sophomore', label: 'Sophomore' },
  { value: 'junior', label: 'Junior' },
  { value: 'senior', label: 'Senior' },
  { value: 'graduate', label: 'Graduate' },
];

const PROGRAMS = [
  { value: '', label: 'Select program…' },
  { value: 'computer-science', label: 'Computer Science' },
  { value: 'business', label: 'Business Administration' },
  { value: 'engineering', label: 'Engineering' },
  { value: 'arts', label: 'Arts & Humanities' },
  { value: 'sciences', label: 'Natural Sciences' },
];

const REGISTRATION_TYPES = [
  { value: 'full-time', label: 'Full-time' },
  { value: 'part-time', label: 'Part-time' },
  { value: 'audit', label: 'Audit only' },
];

const PAYMENT_METHODS = [
  { value: '', label: 'Select payment method…' },
  { value: 'financial-aid', label: 'Financial Aid' },
  { value: 'credit-card', label: 'Credit Card' },
  { value: 'bank-transfer', label: 'Bank Transfer' },
  { value: 'scholarship', label: 'Scholarship' },
];

const initialForm = {
  studentId: '',
  fullName: '',
  email: '',
  phone: '',
  academicYear: '',
  program: '',
  registrationType: 'full-time',
  paymentMethod: '',
  newsletter: false,
  termsAccepted: false,
  notes: '',
  courseIds: [],
};

export default function RegistrationForm({ courses, onSubmit }) {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => ({ ...prev, [field]: null }));
  };

  const toggleCourse = (courseId) => {
    setForm((prev) => {
      const ids = prev.courseIds.includes(courseId)
        ? prev.courseIds.filter((id) => id !== courseId)
        : [...prev.courseIds, courseId];
      return { ...prev, courseIds: ids };
    });
    setFieldErrors((prev) => ({ ...prev, courseIds: null }));
  };

  const validate = () => {
    const errors = {};
    if (!form.studentId.trim()) errors.studentId = 'Student ID is required.';
    if (!form.fullName.trim()) errors.fullName = 'Full name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.email = 'Valid email is required.';
    }
    if (!form.academicYear) errors.academicYear = 'Select your academic year.';
    if (!form.program) errors.program = 'Select your program.';
    if (!form.registrationType) errors.registrationType = 'Select registration type.';
    if (!form.termsAccepted) errors.termsAccepted = 'You must accept the terms.';
    if (form.courseIds.length === 0) errors.courseIds = 'Select at least one course.';
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSubmit({
        studentId: form.studentId.trim(),
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        academicYear: form.academicYear,
        program: form.program,
        registrationType: form.registrationType,
        paymentMethod: form.paymentMethod,
        newsletter: form.newsletter,
        termsAccepted: form.termsAccepted,
        notes: form.notes.trim(),
        courseIds: form.courseIds,
      });
      setForm(initialForm);
      setFieldErrors({});
    } catch {
      /* error shown by parent */
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="reg-form" onSubmit={handleSubmit} noValidate>
      <section className="reg-form__section">
        <h2 className="reg-form__heading">Student Information</h2>
        <div className="reg-form__grid">
          <div className="field">
            <label htmlFor="studentId">Student ID <span className="required">*</span></label>
            <input
              id="studentId"
              type="text"
              value={form.studentId}
              onChange={(e) => update('studentId', e.target.value)}
              placeholder="e.g. STU-2026-001"
              autoComplete="off"
              aria-invalid={!!fieldErrors.studentId}
            />
            {fieldErrors.studentId && <span className="field__error">{fieldErrors.studentId}</span>}
          </div>

          <div className="field">
            <label htmlFor="fullName">Full Name <span className="required">*</span></label>
            <input
              id="fullName"
              type="text"
              value={form.fullName}
              onChange={(e) => update('fullName', e.target.value)}
              placeholder="Your full legal name"
              autoComplete="name"
              aria-invalid={!!fieldErrors.fullName}
            />
            {fieldErrors.fullName && <span className="field__error">{fieldErrors.fullName}</span>}
          </div>

          <div className="field">
            <label htmlFor="email">Email <span className="required">*</span></label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              placeholder="name@university.edu"
              autoComplete="email"
              aria-invalid={!!fieldErrors.email}
            />
            {fieldErrors.email && <span className="field__error">{fieldErrors.email}</span>}
          </div>

          <div className="field">
            <label htmlFor="phone">Phone (optional)</label>
            <input
              id="phone"
              type="tel"
              value={form.phone}
              onChange={(e) => update('phone', e.target.value)}
              placeholder="+1 (555) 000-0000"
              autoComplete="tel"
            />
          </div>

          <div className="field">
            <label htmlFor="academicYear">Academic Year <span className="required">*</span></label>
            <select
              id="academicYear"
              value={form.academicYear}
              onChange={(e) => update('academicYear', e.target.value)}
              aria-invalid={!!fieldErrors.academicYear}
            >
              {ACADEMIC_YEARS.map((y) => (
                <option key={y.value} value={y.value}>{y.label}</option>
              ))}
            </select>
            {fieldErrors.academicYear && <span className="field__error">{fieldErrors.academicYear}</span>}
          </div>

          <div className="field">
            <label htmlFor="program">Program <span className="required">*</span></label>
            <select
              id="program"
              value={form.program}
              onChange={(e) => update('program', e.target.value)}
              aria-invalid={!!fieldErrors.program}
            >
              {PROGRAMS.map((p) => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </select>
            {fieldErrors.program && <span className="field__error">{fieldErrors.program}</span>}
          </div>
        </div>
      </section>

      <section className="reg-form__section">
        <h2 className="reg-form__heading">Registration Details</h2>

        <fieldset className="fieldset">
          <legend>Registration Type <span className="required">*</span></legend>
          <div className="radio-group">
            {REGISTRATION_TYPES.map((type) => (
              <label key={type.value} className="radio-label">
                <input
                  type="radio"
                  name="registrationType"
                  value={type.value}
                  checked={form.registrationType === type.value}
                  onChange={(e) => update('registrationType', e.target.value)}
                />
                <span>{type.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="field field--full">
          <label htmlFor="paymentMethod">Preferred Payment Method</label>
          <select
            id="paymentMethod"
            value={form.paymentMethod}
            onChange={(e) => update('paymentMethod', e.target.value)}
          >
            {PAYMENT_METHODS.map((m) => (
              <option key={m.value} value={m.value}>{m.label}</option>
            ))}
          </select>
        </div>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={form.newsletter}
            onChange={(e) => update('newsletter', e.target.checked)}
          />
          <span>Subscribe to course updates and university newsletter</span>
        </label>
      </section>

      <section className="reg-form__section">
        <h2 className="reg-form__heading">Course Selection <span className="required">*</span></h2>
        {fieldErrors.courseIds && (
          <p className="field__error field__error--block">{fieldErrors.courseIds}</p>
        )}
        <div className="course-checkboxes">
          {courses.map((course) => (
            <label
              key={course.id}
              className={`course-card ${form.courseIds.includes(course.id) ? 'course-card--selected' : ''}`}
            >
              <input
                type="checkbox"
                checked={form.courseIds.includes(course.id)}
                onChange={() => toggleCourse(course.id)}
                disabled={course.seatsLeft <= 0}
              />
              <div className="course-card__body">
                <div className="course-card__header">
                  <strong>{course.code}</strong>
                  <span className="course-card__credits">{course.credits} cr</span>
                </div>
                <span className="course-card__title">{course.title}</span>
                <span className="course-card__meta">
                  {course.department} · {course.schedule}
                </span>
                <span className={`course-card__seats ${course.seatsLeft <= 5 ? 'course-card__seats--low' : ''}`}>
                  {course.seatsLeft > 0 ? `${course.seatsLeft} seats left` : 'Full'}
                </span>
              </div>
            </label>
          ))}
        </div>
      </section>

      <section className="reg-form__section">
        <div className="field field--full">
          <label htmlFor="notes">Additional Notes (optional)</label>
          <textarea
            id="notes"
            rows={3}
            value={form.notes}
            onChange={(e) => update('notes', e.target.value)}
            placeholder="Special accommodations, scheduling conflicts, etc."
          />
        </div>

        <label className={`checkbox-label terms ${fieldErrors.termsAccepted ? 'checkbox-label--error' : ''}`}>
          <input
            type="checkbox"
            checked={form.termsAccepted}
            onChange={(e) => update('termsAccepted', e.target.checked)}
            aria-invalid={!!fieldErrors.termsAccepted}
          />
          <span>
            I agree to the university registration policies and confirm that the information provided is accurate.{' '}
            <span className="required">*</span>
          </span>
        </label>
        {fieldErrors.termsAccepted && (
          <span className="field__error">{fieldErrors.termsAccepted}</span>
        )}
      </section>

      <div className="reg-form__actions">
        <button type="button" className="btn btn--secondary" onClick={() => setForm(initialForm)}>
          Clear Form
        </button>
        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting ? 'Submitting…' : 'Submit Registration'}
        </button>
      </div>
    </form>
  );
}
