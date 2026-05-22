import { useState, useEffect } from 'react';
import { fetchRegistrations } from '../api.js';
import './AdminPanel.css';

const PROGRAM_LABELS = {
  'computer-science': 'Computer Science',
  business: 'Business Administration',
  engineering: 'Engineering',
  arts: 'Arts & Humanities',
  sciences: 'Natural Sciences',
};

export default function AdminPanel({ onRefresh }) {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchRegistrations();
      setRegistrations(data);
      onRefresh?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <p className="admin__loading">Loading registrations…</p>;
  if (error) {
    return (
      <div className="alert alert--error">
        {error}
        <button type="button" className="alert__retry" onClick={load}>Retry</button>
      </div>
    );
  }

  if (registrations.length === 0) {
    return (
      <div className="admin__empty">
        <p>No registrations yet. Submit a registration to see it here.</p>
        <button type="button" className="btn btn--secondary" onClick={load}>
          Refresh
        </button>
      </div>
    );
  }

  return (
    <div className="admin">
      <div className="admin__toolbar">
        <p className="admin__count">{registrations.length} registration(s)</p>
        <button type="button" className="btn btn--secondary" onClick={load}>
          Refresh
        </button>
      </div>
      <div className="admin__table-wrap">
        <table className="admin__table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Student</th>
              <th>Program</th>
              <th>Type</th>
              <th>Courses</th>
            </tr>
          </thead>
          <tbody>
            {registrations.map((reg) => (
              <tr key={reg.id}>
                <td data-label="Date">
                  {new Date(reg.createdAt + 'Z').toLocaleString()}
                </td>
                <td data-label="Student">
                  <strong>{reg.fullName}</strong>
                  <br />
                  <span className="admin__muted">{reg.studentId} · {reg.email}</span>
                </td>
                <td data-label="Program">
                  {PROGRAM_LABELS[reg.program] || reg.program}
                  <br />
                  <span className="admin__muted">{reg.academicYear}</span>
                </td>
                <td data-label="Type">{reg.registrationType}</td>
                <td data-label="Courses">{reg.courseIds.length} selected</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
