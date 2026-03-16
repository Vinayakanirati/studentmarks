import { useEffect, useState } from 'react';
import { fetchOverallTopper, fetchSubjectToppers } from '../api';

export default function Stats() {
  const [subjectToppers, setSubjectToppers] = useState(null);
  const [overallTopper, setOverallTopper] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const [subjects, overall] = await Promise.all([fetchSubjectToppers(), fetchOverallTopper()]);
        setSubjectToppers(subjects);
        setOverallTopper(overall);
      } catch (err) {
        setError('Unable to load stats.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="container">
        <div className="card center" style={{ padding: '2rem' }}>
          <p>Loading analytics…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="card">
          <div className="alert">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header animate-fade-in" style={{ borderBottom: '2px solid var(--secondary)' }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '3rem' }}>Institutional Analytics</h1>
      </header>

      <div className="glass-card animate-fade-in">
        <h2 className="glow-text" style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', marginBottom: '1rem' }}>Overall Scholastic Leadership</h2>
        <div className="animate-fade-in" style={{ marginBottom: '3rem' }}>
          {overallTopper ? (
            <div className="stats-card glow-gold" style={{ borderLeft: '8px solid var(--secondary)' }}>
              <div className="label">Premier Scholastic Delegate</div>
              <div className="value" style={{ fontSize: '2.5rem' }}>{overallTopper.studentName}</div>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                Maintaining a distinguished average of <strong>{overallTopper.average.toFixed(2)}%</strong> across all disciplines.
              </p>
            </div>
          ) : (
            <p className="text-muted">Analytics pending further grade submissions.</p>
          )}
        </div>

        <h3 className="glow-text" style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.75rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>Disciplinary Merit List</h3>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Course Discipline</th>
                <th>Top Performer</th>
                <th>Standardized Score</th>
              </tr>
            </thead>
            <tbody className="animate-staggered">
              {subjectToppers &&
                Object.entries(subjectToppers).map(([subject, data]) => (
                  <tr key={subject}>
                    <td style={{ fontWeight: 700, color: 'var(--primary)' }}>{subject}</td>
                    <td>{data.studentName}</td>
                    <td>
                      <span className="glow-gold" style={{
                        background: 'var(--accent)',
                        padding: '0.4rem 1rem',
                        borderRadius: '8px',
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        border: '1px solid var(--glass-border)'
                      }}>
                        {data.score}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
