import { useEffect, useState } from 'react';
import { fetchSelf, fetchStudents, postMark } from '../api';

export default function TeacherDashboard() {
  const [self, setSelf] = useState(null);
  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState({}); // studentId -> score
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Path to the elegant dashboard accent image serving from public assets
  const accentImage = '/assets/accent.png';

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const me = await fetchSelf();
        setSelf(me);
        const all = await fetchStudents();
        const stds = all.filter((s) => s.role === 'STUDENT');
        setStudents(stds);

        // Initialize marks state from fetched students
        const initialMarks = {};
        stds.forEach(s => {
          initialMarks[s.id] = s.marks[me.subject] || '';
        });
        setMarks(initialMarks);
      } catch (err) {
        setMessage({ type: 'error', text: 'Unable to load teacher dashboard. Please refresh.' });
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleMarkChange = (studentId, value) => {
    setMarks(prev => ({ ...prev, [studentId]: value }));
  };

  const handleSaveAll = async () => {
    setSaving(true);
    setMessage(null);
    let successCount = 0;
    let failCount = 0;

    try {
      for (const student of students) {
        const score = marks[student.id];
        if (score === '' || score === undefined) continue;

        const parsedScore = Number(score);
        if (parsedScore >= 0 && parsedScore <= 100) {
          try {
            await postMark(student.id, parsedScore);
            successCount++;
          } catch (e) {
            failCount++;
          }
        }
      }

      if (failCount === 0) {
        setMessage({ type: 'success', text: `Successfully updated marks for ${successCount} students.` });
      } else {
        setMessage({ type: 'error', text: `Updated ${successCount} students, but ${failCount} failed.` });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'An unexpected error occurred while saving.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container center">
        <div className="glass-card">
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ position: 'relative' }}>
      <header className="header animate-fade-in" style={{ borderBottom: '2px solid var(--secondary)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '3rem' }}>Faculty Portal</h1>
          <div style={{
            background: 'var(--accent)',
            padding: '0.5rem 1.5rem',
            borderRadius: '50px',
            border: '1px solid var(--secondary)',
            fontSize: '0.875rem',
            fontWeight: 600,
            color: 'var(--primary)'
          }}>
            {self?.subject || 'Academics'}
          </div>
        </div>
        <button onClick={() => { localStorage.clear(); window.location.reload(); }} className="button secondary">Sign Out</button>
      </header>

      {message && (
        <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-error'} animate-fade-in`}>
          {message.type === 'success' ? '✓' : '⚠'} {message.text}
        </div>
      )}

      <div className="glass-card animate-fade-in" style={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: '400px'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '400px',
          height: '100%',
          backgroundImage: `url(${accentImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'right center',
          opacity: 0.08,
          zIndex: 0,
          pointerEvents: 'none'
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
            <div>
              <h2 className="glow-text" style={{ fontSize: '2.5rem', margin: 0, fontFamily: "'Playfair Display', serif" }}>Performance Management</h2>
              <p className="text-muted">Official grading portal for Faculty Representative: <strong>{self?.displayName}</strong></p>
            </div>
            <button
              className="button gold glow-gold animate-glow-pulse"
              onClick={handleSaveAll}
              disabled={saving}
              style={{ padding: '1.25rem 3rem' }}
            >
              {saving ? 'Commingling Data...' : 'Commit All Grades'}
            </button>
          </div>

          <div className="table-container">
            <table className="table marks-entry-table">
              <thead>
                <tr>
                  <th style={{ width: '20%' }}>Identifier</th>
                  <th style={{ width: '40%' }}>Scholastic Delegate</th>
                  <th style={{ width: '20%' }}>Prev. {self?.subject} Grade</th>
                  <th style={{ width: '20%' }}>New Input</th>
                </tr>
              </thead>
              <tbody className="animate-staggered">
                {students.map((student) => (
                  <tr key={student.id}>
                    <td style={{ fontWeight: 700, color: 'var(--primary)' }}>{student.rollNo}</td>
                    <td>{student.displayName}</td>
                    <td>
                      <span className="glow-gold" style={{
                        background: 'var(--accent)',
                        padding: '0.4rem 1rem',
                        borderRadius: '8px',
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        border: '1px solid var(--glass-border)'
                      }}>
                        {student.marks[self?.subject] || 0}
                      </span>
                    </td>
                    <td>
                      <input
                        type="number"
                        className="input"
                        style={{ padding: '0.6rem', width: '100px', textAlign: 'center' }}
                        value={marks[student.id] || ''}
                        onChange={(e) => handleMarkChange(student.id, e.target.value)}
                        placeholder="--"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
