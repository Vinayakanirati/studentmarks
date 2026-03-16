import { useEffect, useMemo, useState } from 'react';
import { fetchSelf } from '../api';

export default function StudentDashboard() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const me = await fetchSelf();
        setProfile(me);
      } catch (err) {
        setError('Unable to load student details.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const total = useMemo(() => {
    if (!profile?.marks) return 0;
    return Object.values(profile.marks).reduce((sum, v) => sum + (v || 0), 0);
  }, [profile]);

  const average = useMemo(() => {
    if (!profile?.marks || Object.keys(profile.marks).length === 0) return 0;
    const vals = Object.values(profile.marks);
    return (vals.reduce((acc, v) => acc + (v || 0), 0) / vals.length).toFixed(2);
  }, [profile]);

  if (loading) {
    return (
      <div className="container">
        <div className="card center" style={{ padding: '2rem' }}>
          <p>Loading your dashboard…</p>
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '3rem' }}>Student Portal</h1>
          <div style={{
            background: 'var(--accent)',
            padding: '0.5rem 1.5rem',
            borderRadius: '50px',
            border: '1px solid var(--secondary)',
            fontSize: '0.875rem',
            fontWeight: 600,
            color: 'var(--primary)'
          }}>
            {profile?.rollNo || 'Candidate'}
          </div>
        </div>
      </header>

      <div className="glass-card animate-fade-in">
        <h2 className="glow-text" style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', marginBottom: '2rem' }}>
          Academic Achievement: {profile?.displayName || profile?.username}
        </h2>

        <div className="animate-staggered" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
          <div className="stats-card glow-gold">
            <div className="label">Total Scholastic Credits</div>
            <div className="value">{total}</div>
          </div>
          <div className="stats-card glow-gold">
            <div className="label">Performance Average</div>
            <div className="value">{average}</div>
          </div>
          <div className="stats-card glow-gold">
            <div className="label">Enrollment Identifier</div>
            <div className="value" style={{ fontSize: '2rem' }}>{profile.rollNo || '—'}</div>
          </div>
        </div>

        <h3 className="glow-text" style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.75rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>Detailed Curricular Scores</h3>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Course Description</th>
                <th>Standardized Score</th>
              </tr>
            </thead>
            <tbody className="animate-staggered">
              {Object.entries(profile.marks || {}).map(([subject, mark]) => (
                <tr key={subject}>
                  <td style={{ fontWeight: 600 }}>{subject}</td>
                  <td>
                    <span className="glow-gold" style={{
                      background: 'var(--accent)',
                      padding: '0.4rem 1rem',
                      borderRadius: '8px',
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      border: '1px solid var(--glass-border)'
                    }}>
                      {mark}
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
