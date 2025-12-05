// pages/auth/register.jsx
import { useState } from 'react';
import { useRouter } from 'next/router';

export default function RegisterPage() {
  const [form, setForm] = useState({
    username: 'Mang teten',
    password: '123',
    role: 'ADMIN',
  });
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Register gagal');

      // simpan token di localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('authUser', JSON.stringify(data.user));
      }

      // arahkan sesuai role
      if (data.user.role === 'ADMIN') {
        router.push('/admin/menu');
      } else {
        router.push('/seller/orders');
      }
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Register Admin / Penjual</h1>
        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>
            Username
            <input
              style={styles.input}
              name="username"
              value={form.username}
              onChange={handleChange}
              required
            />
          </label>
          <label style={styles.label}>
            Password
            <input
              style={styles.input}
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </label>
          <label style={styles.label}>
            Role
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              style={styles.input}
            >
              <option value="ADMIN">Admin</option>
              <option value="SELLER">Penjual</option>
            </select>
          </label>
          <button type="submit" style={styles.button}>
            Register
          </button>
          {message && <div style={styles.message}>{message}</div>}
        </form>
        <button
          style={styles.linkButton}
          onClick={() => router.push('/auth/login')}
        >
          Sudah punya akun? Login
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    fontFamily: 'sans-serif',
  },
  card: {
    backgroundColor: '#fff',
    padding: '24px',
    borderRadius: '16px',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)',
    width: '320px',
  },
  title: {
    fontSize: '20px',
    marginBottom: '16px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '14px',
    display: 'flex',
    flexDirection: 'column',
  },
  input: {
    marginTop: '4px',
    padding: '8px',
    borderRadius: '8px',
    border: '1px solid #ccc',
  },
  button: {
    marginTop: '12px',
    padding: '10px',
    borderRadius: '999px',
    border: 'none',
    backgroundColor: '#e91e63',
    color: '#fff',
    cursor: 'pointer',
  },
  message: {
    marginTop: '8px',
    fontSize: '14px',
  },
  linkButton: {
    marginTop: '8px',
    border: 'none',
    background: 'none',
    color: '#0070f3',
    cursor: 'pointer',
    fontSize: '14px',
    padding: 0,
  },
};
