import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { getRole, logout } from './api';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import Stats from './pages/Stats';
import ProtectedRoute from './components/ProtectedRoute';

import AdminDashboard from './pages/AdminDashboard'; // Add import

function App() {
  const navigate = useNavigate();
  const role = getRole();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  const isLoggedIn = Boolean(role);

  return (
    <div>
      <header className="container header">
        <div>
          <h1>Student Portal</h1>
          <p className="small">A safe portal for teachers and students to manage marks.</p>
        </div>
        {isLoggedIn && (
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <button className="button secondary" onClick={() => navigate('/stats')}>
              View stats
            </button>
            {role === 'ADMIN' && (
              <button className="button secondary" onClick={() => navigate('/admin')}>
                Admin
              </button>
            )}
            <button className="button secondary" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </header>

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute allowedRoles={['STUDENT', 'TEACHER', 'ADMIN']}>
              {role === 'ADMIN' ? <Navigate to="/admin" replace /> :
               role === 'TEACHER' ? <TeacherDashboard /> : <StudentDashboard />}
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/stats"
          element={
            <ProtectedRoute allowedRoles={['STUDENT', 'TEACHER', 'ADMIN']}>
              <Stats />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to={isLoggedIn ? '/' : '/login'} replace />} />
      </Routes>

      <footer>
        Built for demo — teachers can add marks & students can view stats.
      </footer>
    </div>
  );
}

export default App;
