import './CourseCatalog.css';

export default function CourseCatalog({ courses }) {
  const byDepartment = courses.reduce((acc, course) => {
    const dept = course.department;
    if (!acc[dept]) acc[dept] = [];
    acc[dept].push(course);
    return acc;
  }, {});

  return (
    <div className="catalog">
      <p className="catalog__intro">
        Browse available courses for Fall 2026. Return to the Register tab to enroll.
      </p>
      {Object.entries(byDepartment).map(([department, deptCourses]) => (
        <section key={department} className="catalog__dept">
          <h2 className="catalog__dept-title">{department}</h2>
          <div className="catalog__grid">
            {deptCourses.map((course) => (
              <article key={course.id} className="catalog-card">
                <header className="catalog-card__head">
                  <span className="catalog-card__code">{course.code}</span>
                  <span className="catalog-card__credits">{course.credits} credits</span>
                </header>
                <h3 className="catalog-card__title">{course.title}</h3>
                <ul className="catalog-card__details">
                  <li><strong>Schedule:</strong> {course.schedule}</li>
                  <li><strong>Semester:</strong> {course.semester}</li>
                  <li>
                    <strong>Availability:</strong>{' '}
                    <span className={course.seatsLeft <= 5 ? 'catalog-card__low' : ''}>
                      {course.seatsLeft} of {course.capacity} seats
                    </span>
                  </li>
                </ul>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
