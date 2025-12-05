// pages/admin/orders.jsx
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const router = useRouter();

  const loadOrders = async () => {
    try {
      const res = await fetch('/api/orders'); // semua pesanan
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Admin - Semua Pesanan</h1>
        <button style={styles.backButton} onClick={() => router.push('/')}>
          ⬅ Kembali ke Kiosk
        </button>
      </div>

      <div style={styles.box}>
        <button style={styles.refreshButton} onClick={loadOrders}>
          Refresh
        </button>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Antrean</th>
              <th>Pelanggan</th>
              <th>Total</th>
              <th>Metode</th>
              <th>Bayar</th>
              <th>Status</th>
              <th>Waktu</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.queue_number}</td>
                <td>{o.customer_name}</td>
                <td>Rp {o.total.toLocaleString()}</td>
                <td>{o.payment_method}</td>
                <td>{o.payment_status}</td>
                <td>{o.order_status}</td>
                <td>{new Date(o.created_at).toLocaleString()}</td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '12px' }}>
                  Belum ada pesanan
                </td>
              </tr>
            )}
          </tbody>
        </table>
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
  box: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '16px',
    boxShadow: '0 0 10px rgba(0,0,0,0.05)',
  },
  refreshButton: {
    marginBottom: '8px',
    padding: '8px 12px',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '14px',
  },
};
