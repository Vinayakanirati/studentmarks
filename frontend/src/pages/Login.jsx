import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, saveAuth } from '../api';

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Path to the custom background image provided by user
  const bgImage = '/assets/dashboard-bg.png';

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!username.trim() || !password.trim()) {
      setError('Username and password are required');
      setLoading(false);
      return;
    }

    try {
      const response = await login(username.trim(), password);
      const payload = response.token?.split('.')?.[1];
      let role = null;
      if (payload) {
        try {
          role = JSON.parse(atob(payload)).role;
        } catch (ignored) {
        }
      }
      saveAuth({ token: response.token, role: role || 'STUDENT' });
      navigate('/');
    } catch (err) {
      setError(err.status === 401 ? 'Invalid credentials' : 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div
        className="login-image"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div style={{ position: 'absolute', bottom: '6rem', left: '6rem', color: 'white', zIndex: 1, maxWidth: '500px' }} className="animate-fade-in">
          <h1 className="glow-text" style={{ fontSize: '4.5rem', fontWeight: 700, margin: 0, lineHeight: 1, fontFamily: "'Playfair Display', serif" }}>Classic Excellence</h1>
          <p style={{ fontSize: '1.5rem', opacity: 0.8, marginTop: '1.5rem', fontWeight: 300 }}>The pinnacle of academic management. Elegant, secure, and professional.</p>
        </div>
      </div>

      <div className="login-content">
        <div className="login-form-container animate-fade-in">
          <h2 className="glow-text" style={{ fontFamily: "'Playfair Display', serif" }}>Welcome back</h2>
          <p>Please enter your credentials to proceed to your portal.</p>

          {error && (
            <div className="alert alert-error animate-fade-in">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="animate-staggered">
              <div className="form-group">
                <label>Username / Roll No</label>
                <input
                  className="input"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. 227Y1A6601"
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  className="input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>

              <button className="button gold glow-gold animate-glow-pulse" type="submit" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                {loading ? 'Authenticating...' : 'Sign in'}
              </button>
            </div>
          </form>

          <div style={{ marginTop: '4rem', padding: '2rem', background: '#fdfaf0', borderRadius: '24px', border: '1px solid var(--glass-border)', fontSize: '0.875rem' }} className="animate-fade-in">
            <span style={{ fontWeight: 700, color: 'var(--primary)', display: 'block', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Access Guidance:</span>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              <div>
                <strong style={{ display: 'block', color: '#1e293b' }}>Student</strong>
                <span className="text-muted">ID: 227Y1A6601</span>
                <span className="text-muted" style={{ display: 'block', fontSize: '0.75rem', opacity: 0.7 }}>Pwd: 227Y1A6601</span>
              </div>
              <div>
                <strong style={{ display: 'block', color: '#1e293b' }}>Faculty</strong>
                <span className="text-muted">teacher1 / teach123</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
