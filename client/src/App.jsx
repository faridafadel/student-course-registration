import { useState, useEffect, useCallback } from 'react';
import { fetchCourses, fetchStats, submitRegistration } from './api.js';
import RegistrationForm from './components/RegistrationForm.jsx';
import CourseCatalog from './components/CourseCatalog.jsx';
import AdminPanel from './components/AdminPanel.jsx';
import './App.css';

const TABS = [
  { id: 'register', label: 'Register' },
  { id: 'catalog', label: 'Course Catalog' },
  { id: 'admin', label: 'Registrations' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('register');
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState({ totalRegistrations: 0, totalCourses: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const loadData = useCallback(async () => {
    setError(null);
    try {
      const [coursesData, statsData] = await Promise.all([
        fetchCourses(),
        fetchStats(),
      ]);
      setCourses(coursesData);
      setStats(statsData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmit = async (formData) => {
    setSuccessMessage(null);
    setError(null);
    try {
      const result = await submitRegistration(formData);
      setSuccessMessage(result.message);
      await loadData();
      setActiveTab('register');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header__inner">
          <div className="header__brand">
            <span className="header__logo" aria-hidden="true">📚</span>
            <div>
              <h1 className="header__title">Student Course Registration</h1>
              <p className="header__subtitle">Fall 2026 — Register for your courses online</p>
            </div>
          </div>
          <div className="header__stats" aria-label="System statistics">
            <div className="stat-pill">
              <span className="stat-pill__value">{stats.totalCourses}</span>
              <span className="stat-pill__label">Courses</span>
            </div>
            <div className="stat-pill">
              <span className="stat-pill__value">{stats.totalRegistrations}</span>
              <span className="stat-pill__label">Registrations</span>
            </div>
          </div>
        </div>
      </header>

      <nav className="tabs" aria-label="Main navigation">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`tabs__btn ${activeTab === tab.id ? 'tabs__btn--active' : ''}`}
            onClick={() => {
              setActiveTab(tab.id);
              setSuccessMessage(null);
            }}
            aria-current={activeTab === tab.id ? 'page' : undefined}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main className="main">
        {loading && <p className="loading" role="status">Loading courses…</p>}

        {error && !loading && (
          <div className="alert alert--error" role="alert">
            {error}
            <button type="button" className="alert__retry" onClick={loadData}>
              Retry
            </button>
          </div>
        )}

        {successMessage && (
          <div className="alert alert--success" role="status">
            {successMessage}
          </div>
        )}

        {!loading && activeTab === 'register' && (
          <RegistrationForm courses={courses} onSubmit={handleSubmit} />
        )}
        {!loading && activeTab === 'catalog' && (
          <CourseCatalog courses={courses} />
        )}
        {!loading && activeTab === 'admin' && (
          <AdminPanel onRefresh={loadData} />
        )}
      </main>

      <footer className="footer">
        <p>© 2026 University Course Registration System</p>
      </footer>
    </div>
  );
}
