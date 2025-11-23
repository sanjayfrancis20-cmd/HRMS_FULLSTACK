import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const LoginPage = () => {
  const [email, setEmail] = useState('admin@demo.com');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('hrms_token', res.data.token);
      localStorage.setItem('hrms_user', JSON.stringify(res.data.user));
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <div
        className="card"
        style={{ width: '360px', animationDelay: '0.05s' }}
      >
        <h2 style={{ marginTop: 0, marginBottom: '0.5rem' }}>Welcome back</h2>
        <p style={{ marginTop: 0, fontSize: '0.85rem', color: '#9ca3af' }}>
          Sign in to manage your organisation’s HR data.
        </p>

        {error && (
          <div
            style={{
              background: 'rgba(239, 68, 68, 0.12)',
              border: '1px solid rgba(239, 68, 68, 0.5)',
              color: '#fecaca',
              padding: '0.5rem',
              borderRadius: '10px',
              fontSize: '0.8rem',
              marginBottom: '0.7rem'
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: 'grid', gap: '0.7rem' }}>
          <div>
            <label>Email</label>
            <input
              type="email"
              placeholder="admin@demo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button className="btn" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.8rem' }}>
          Example login uses seeded user (admin@demo.com / admin123).
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
