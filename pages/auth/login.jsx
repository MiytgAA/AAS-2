// pages/auth/login.jsx
import { useState } from 'react';
import { useRouter } from 'next/router';

export default function LoginPage() {
  const [form, setForm] = useState({
    username: '',
    password: '',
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
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login gagal');

      if (typeof window !== 'undefined') {
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('authUser', JSON.stringify(data.user));
      }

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
        <h1 style={styles.title}>Login Admin / Penjual</h1>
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
          <button type="submit" style={styles.button}>
            Login
          </button>
          {message && <div style={styles.message}>{message}</div>}
        </form>
        <button
          style={styles.linkButton}
          onClick={() => router.push('/auth/register')}
        >
          Belum punya akun? Register
        </button>
      </div>
    </div>
  );
}

const styles = {
  .../* sama persis seperti di register.jsx */{},
};
