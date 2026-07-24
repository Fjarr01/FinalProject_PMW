import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaCoffee } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError('Email dan password wajib diisi');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await login(email, password);
      navigate('/');
    } catch (err) {
      console.error('Login error:', err);
      setError(
        err.response?.data?.message || 'Login gagal. Periksa email dan password Anda.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center bg-cream-50"
      style={{ padding: '20px' }}
    >
      <div
        className="bg-white rounded-4 p-4 p-md-5 w-100"
        style={{ maxWidth: 420, boxShadow: 'var(--shadow-soft)' }}
      >
        <div className="text-center mb-4">
          <div
            className="bg-coffee-900 text-white rounded-3 d-inline-flex align-items-center justify-content-center mb-3"
            style={{ width: 48, height: 48 }}
          >
            <FaCoffee size={22} />
          </div>
          <h1 className="fw-bold text-coffee-900 fs-3 mb-1">Masuk ke TukuKopi</h1>
          <p className="text-coffee-700 small mb-0">
            Login untuk menjelajahi menu dan memesan
          </p>
        </div>

        {error && (
          <div className="alert alert-danger py-2 small" role="alert">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold text-coffee-900 small">Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="contoh@email.com"
              disabled={loading}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold text-coffee-900 small">Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
              disabled={loading}
              minLength={6}
              required
            />
          </div>

          <button type="submit" className="btn-coffee w-100" disabled={loading}>
            {loading ? 'Memproses...' : 'Login'}
          </button>
        </form>

        <p className="text-center text-coffee-700 small mt-4 mb-0">
          Belum punya akun?{' '}
          <Link to="/register" className="text-coffee-900 fw-semibold">
            Daftar di sini
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
