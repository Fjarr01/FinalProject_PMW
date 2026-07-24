import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaCoffee } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      setError('Semua field wajib diisi');
      return;
    }
    if (password.length < 6) {
      setError('Password minimal 6 karakter');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      console.error('Register error:', err);
      setError(
        err.response?.data?.message || 'Registrasi gagal. Silakan coba lagi.'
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
          <h1 className="fw-bold text-coffee-900 fs-3 mb-1">Daftar Akun Baru</h1>
          <p className="text-coffee-700 small mb-0">
            Buat akun untuk mulai memesan di TukuKopi
          </p>
        </div>

        {error && (
          <div className="alert alert-danger py-2 small" role="alert">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold text-coffee-900 small">Nama</label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama lengkap"
              disabled={loading}
              required
            />
          </div>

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
              placeholder="Minimal 6 karakter"
              disabled={loading}
              minLength={6}
              required
            />
          </div>

          <button type="submit" className="btn-coffee w-100" disabled={loading}>
            {loading ? 'Memproses...' : 'Daftar'}
          </button>
        </form>

        <p className="text-center text-coffee-700 small mt-4 mb-0">
          Sudah punya akun?{' '}
          <Link to="/login" className="text-coffee-900 fw-semibold">
            Login di sini
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
