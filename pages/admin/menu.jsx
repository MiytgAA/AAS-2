// pages/admin/menu.jsx
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function AdminMenuPage() {
  const [menu, setMenu] = useState([]);
  const [form, setForm] = useState({
    id: null,
    name: '',
    price: '',
    category: '',
    image_url: '',
  });
  const [message, setMessage] = useState('');
  const router = useRouter();

  const loadMenu = async () => {
    try {
      const res = await fetch('/api/menu');
      const data = await res.json();
      setMenu(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadMenu();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const resetForm = () => {
    setForm({
      id: null,
      name: '',
      price: '',
      category: '',
      image_url: '',
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    const payload = {
      name: form.name,
      price: Number(form.price),
      category: form.category,
      image_url: form.image_url || null,
    };

    try {
      if (form.id) {
        // update
        const res = await fetch(`/api/menu/${form.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Gagal update');
        setMessage('Menu diperbarui');
      } else {
        // create
        const res = await fetch('/api/menu', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Gagal tambah');
        setMessage('Menu ditambahkan');
      }
      resetForm();
      loadMenu();
    } catch (err) {
      console.error(err);
      setMessage(err.message);
    }
  };

  const handleEdit = (item) => {
    setForm({
      id: item.id,
      name: item.name,
      price: item.price,
      category: item.category,
      image_url: item.image_url || '',
    });
  };

  const handleDelete = async (id) => {
    if (!confirm('Yakin hapus menu ini?')) return;
    try {
      const res = await fetch(`/api/menu/${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Gagal hapus');
      setMessage('Menu dihapus');
      loadMenu();
    } catch (err) {
      console.error(err);
      setMessage(err.message);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Admin - Kelola Menu</h1>
        <button style={styles.backButton} onClick={() => router.push('/')}>
          ⬅ Kembali ke Kiosk
        </button>
      </div>

      <div style={styles.layout}>
        <div style={styles.left}>
          <h2 style={styles.subtitle}>Daftar Menu</h2>
          <table style={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nama</th>
                <th>Kategori</th>
                <th>Harga</th>
                <th>Gambar</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {menu.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td>Rp {item.price.toLocaleString()}</td>
                  <td>{item.image_url ? '✓' : '-'}</td>
                  <td>
                    <button
                      style={styles.smallButton}
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                    <button
                      style={styles.smallButtonDanger}
                      onClick={() => handleDelete(item.id)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
              {menu.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '12px' }}>
                    Belum ada menu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div style={styles.right}>
          <h2 style={styles.subtitle}>
            {form.id ? 'Edit Menu' : 'Tambah Menu'}
          </h2>
          <form onSubmit={handleSubmit} style={styles.form}>
            <label style={styles.label}>
              Nama:
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </label>
            <label style={styles.label}>
              Harga:
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </label>
            <label style={styles.label}>
              Kategori:
              <input
                type="text"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </label>
            <label style={styles.label}>
              URL Gambar (opsional):
              <input
                type="text"
                name="image_url"
                value={form.image_url}
                onChange={handleChange}
                style={styles.input}
              />
            </label>
            <div style={styles.formButtons}>
              <button type="submit" style={styles.saveButton}>
                {form.id ? 'Simpan Perubahan' : 'Tambah Menu'}
              </button>
              {form.id && (
                <button
                  type="button"
                  style={styles.resetButton}
                  onClick={resetForm}
                >
                  Batal Edit
                </button>
              )}
            </div>
            {message && <div style={styles.message}>{message}</div>}
          </form>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    padding: '20px',
    backgroundColor: '#f2f2f2',
    fontFamily: 'sans-serif',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '16px',
  },
  title: {
    fontSize: '28px',
  },
  backButton: {
    padding: '8px 16px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '2fr 1.3fr',
    gap: '16px',
  },
  left: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '16px',
    boxShadow: '0 0 10px rgba(0,0,0,0.05)',
  },
  right: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '16px',
    boxShadow: '0 0 10px rgba(0,0,0,0.05)',
  },
  subtitle: {
    marginBottom: '12px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '14px',
  },
  smallButton: {
    padding: '4px 8px',
    marginRight: '4px',
    borderRadius: '4px',
    border: 'none',
    cursor: 'pointer',
  },
  smallButtonDanger: {
    padding: '4px 8px',
    borderRadius: '4px',
    border: 'none',
    cursor: 'pointer',
    backgroundColor: '#f44336',
    color: '#fff',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    display: 'flex',
    flexDirection: 'column',
    fontSize: '14px',
  },
  input: {
    marginTop: '4px',
    padding: '8px',
    borderRadius: '6px',
    border: '1px solid #ccc',
  },
  formButtons: {
    display: 'flex',
    gap: '8px',
    marginTop: '8px',
  },
  saveButton: {
    flex: 1,
    padding: '10px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#4caf50',
    color: '#fff',
    cursor: 'pointer',
  },
  resetButton: {
    padding: '10px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#ddd',
    cursor: 'pointer',
  },
  message: {
    marginTop: '8px',
    fontSize: '14px',
  },
};
