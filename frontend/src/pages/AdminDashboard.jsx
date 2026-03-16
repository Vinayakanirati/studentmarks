import { useEffect, useState } from 'react';
import { fetchStudents, fetchTeachers, createStudent, updateStudent, deleteStudent, createTeacher, updateTeacher, deleteTeacher } from '../api';

export default function AdminDashboard() {
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('STUDENT'); // 'STUDENT' or 'TEACHER'
  const [modalMode, setModalMode] = useState('CREATE'); // 'CREATE' or 'EDIT'
  const [formData, setFormData] = useState({ id: null, username: '', password: '', displayName: '', subject: '', rollNo: '' });

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [studentsData, teachersData] = await Promise.all([
        fetchStudents(),
        fetchTeachers()
      ]);
      setStudents(studentsData);
      setTeachers(teachersData);
    } catch (err) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  }

  function openModal(type, mode, item = null) {
    setModalType(type);
    setModalMode(mode);
    if (item) {
      setFormData({
        id: item.id,
        username: item.username || item.rollNo, // For older students where username holds rollNo
        password: '', // Blank for security, only updated if filled
        displayName: item.displayName,
        subject: item.subject || '',
        rollNo: item.rollNo || ''
      });
    } else {
      setFormData({ id: null, username: '', password: '', displayName: '', subject: '', rollNo: '' });
    }
    setError(null);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    try {
      if (modalType === 'STUDENT') {
        const payload = {
          username: formData.username,
          password: formData.password || undefined, // Send only if changed
          displayName: formData.displayName,
          rollNo: formData.rollNo || formData.username // Default rollNo to username if blank
        };
        if (modalMode === 'CREATE') {
          if (!payload.password) throw new Error("Password is required for new accounts");
          await createStudent(payload);
        } else {
          await updateStudent(formData.id, payload);
        }
      } else {
        const payload = {
          username: formData.username,
          password: formData.password || undefined,
          displayName: formData.displayName,
          subject: formData.subject
        };
        if (modalMode === 'CREATE') {
          if (!payload.password) throw new Error("Password is required for new accounts");
          await createTeacher(payload);
        } else {
          await updateTeacher(formData.id, payload);
        }
      }
      closeModal();
      loadData();
    } catch (err) {
      setError(err.message || 'Operation failed');
    }
  }

  async function handleDelete(type, id) {
    if (!window.confirm(`Are you sure you want to delete this ${type.toLowerCase()}?`)) return;
    try {
      if (type === 'STUDENT') {
        await deleteStudent(id);
      } else {
        await deleteTeacher(id);
      }
      loadData();
    } catch (err) {
      alert('Failed to delete: ' + err.message);
    }
  }

  if (loading) return <div className="container" style={{ padding: '2rem', textAlign: 'center' }}>Loading dashboard...</div>;

  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', marginBottom: '2rem', color: 'var(--primary)' }}>Admin Dashboard</h2>

      <div style={{ display: 'grid', gap: '3rem' }}>
        {/* Teachers Section */}
        <div className="card animate-fade-in" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ margin: 0, color: 'var(--primary)' }}>Teachers Directory</h3>
            <button className="button gold" onClick={() => openModal('TEACHER', 'CREATE')}>+ Add Teacher</button>
          </div>
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Display Name</th>
                  <th>Username</th>
                  <th>Subject</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map(teacher => (
                  <tr key={teacher.id}>
                    <td>{teacher.id}</td>
                    <td><strong style={{ color: 'var(--primary)' }}>{teacher.displayName}</strong></td>
                    <td className="text-muted">{teacher.username}</td>
                    <td><span className="badge">{teacher.subject}</span></td>
                    <td style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="button secondary small" onClick={() => openModal('TEACHER', 'EDIT', teacher)}>Edit</button>
                      <button className="button small" style={{ background: '#ef4444', color: 'white' }} onClick={() => handleDelete('TEACHER', teacher.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {teachers.length === 0 && (
                  <tr><td colSpan="5" className="text-muted">No teachers found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Students Section */}
        <div className="card animate-fade-in" style={{ padding: '2rem', animationDelay: '0.1s' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ margin: 0, color: 'var(--primary)' }}>Students Directory</h3>
            <button className="button gold" onClick={() => openModal('STUDENT', 'CREATE')}>+ Add Student</button>
          </div>
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Display Name</th>
                  <th>Username / Roll No</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td><strong style={{ color: 'var(--primary)' }}>{student.displayName}</strong></td>
                    <td className="text-muted">{student.username}</td>
                    <td style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="button secondary small" onClick={() => openModal('STUDENT', 'EDIT', student)}>Edit</button>
                      <button className="button small" style={{ background: '#ef4444', color: 'white' }} onClick={() => handleDelete('STUDENT', student.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {students.length === 0 && (
                  <tr><td colSpan="4" className="text-muted">No students found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
          backdropFilter: 'blur(4px)'
        }}>
          <div className="card animate-scale-in" style={{ width: '100%', maxWidth: '500px', padding: '2rem', margin: '1rem', position: 'relative' }}>
            <button 
              onClick={closeModal}
              style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-light)' }}
            >×</button>
            <h3 style={{ marginTop: 0, marginBottom: '1.5rem', fontFamily: "'Playfair Display', serif", color: 'var(--primary)' }}>
              {modalMode === 'CREATE' ? 'Add New' : 'Edit'} {modalType === 'STUDENT' ? 'Student' : 'Teacher'}
            </h3>

            {error && <div className="alert alert-error" style={{ marginBottom: '1rem' }}>{error}</div>}

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
              <div className="form-group">
                <label>Username (used for login)</label>
                <input required className="input" value={formData.username} onChange={e => setFormData({ ...formData, username: e.target.value })} disabled={modalMode === 'EDIT'} />
              </div>
              
              <div className="form-group">
                <label>Password {modalMode === 'EDIT' && <span className="text-muted" style={{ fontWeight: 'normal', fontSize: '0.8em' }}>(leave blank to keep current)</span>}</label>
                <input type="password" required={modalMode === 'CREATE'} className="input" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} />
              </div>

              <div className="form-group">
                <label>Display Name</label>
                <input required className="input" value={formData.displayName} onChange={e => setFormData({ ...formData, displayName: e.target.value })} />
              </div>

              {modalType === 'STUDENT' && (
                <div className="form-group">
                  <label>Roll Number</label>
                  <input required className="input" value={formData.rollNo} onChange={e => setFormData({ ...formData, rollNo: e.target.value })} />
                </div>
              )}

              {modalType === 'TEACHER' && (
                <div className="form-group">
                  <label>Subject</label>
                  <input required className="input" value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })} />
                </div>
              )}

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" className="button gold" style={{ flex: 1 }}>Save</button>
                <button type="button" className="button secondary" style={{ flex: 1 }} onClick={closeModal}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
