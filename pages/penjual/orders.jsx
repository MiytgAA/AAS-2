// pages/seller/orders.jsx
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

const STATUS_ORDER = ['NEW', 'PREPARING', 'DONE'];

export default function SellerOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState('');
  const router = useRouter();

  const loadOrders = async () => {
    try {
      const res = await fetch('/api/orders?today=1'); // hanya hari ini
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadOrders();
    // opsional: auto refresh tiap 10 detik
    const id = setInterval(loadOrders, 10000);
    return () => clearInterval(id);
  }, []);

  const nextStatus = (current) => {
    const idx = STATUS_ORDER.indexOf(current);
    if (idx === -1 || idx === STATUS_ORDER.length - 1) return current;
    return STATUS_ORDER[idx + 1];
  };

  const updateStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_status: newStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Gagal update');
      setMessage(`Order #${orderId} -> ${newStatus}`);
      loadOrders();
    } catch (err) {
      console.error(err);
      setMessage(err.message);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Penjual - Pesanan Hari Ini</h1>
        <button style={styles.backButton} onClick={() => router.push('/')}>
          ⬅ Kiosk
        </button>
      </div>

      <div style={styles.box}>
        <button style={styles.refreshButton} onClick={loadOrders}>
          Refresh
        </button>
        {message && <div style={styles.message}>{message}</div>}

        <div style={styles.list}>
          {orders.map((o) => (
            <div key={o.id} style={styles.orderCard}>
              <div style={styles.queueNumber}>#{o.queue_number}</div>
              <div style={styles.orderInfo}>
                <div>ID: {o.id}</div>
                <div>Total: Rp {o.total.toLocaleString()}</div>
                <div>Metode: {o.payment_method}</div>
                <div>Status: {o.order_status}</div>
                <div style={styles.time}>
                  {new Date(o.created_at).toLocaleTimeString()}
                </div>
              </div>
              <div style={styles.actions}>
                {o.order_status !== 'DONE' && (
                  <button
                    style={styles.actionButton}
                    onClick={() => updateStatus(o.id, nextStatus(o.order_status))}
                  >
                    Berikutnya: {nextStatus(o.order_status)}
                  </button>
                )}
              </div>
            </div>
          ))}
          {orders.length === 0 && (
            <div style={styles.empty}>Belum ada pesanan hari ini</div>
          )}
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
  box: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '16px',
    boxShadow: '0 0 10px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    height: 'calc(100vh - 100px)',
  },
  refreshButton: {
    marginBottom: '8px',
    padding: '8px 12px',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
  },
  message: {
    marginBottom: '8px',
    fontSize: '14px',
  },
  list: {
    flex: 1,
    overflowY: 'auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
    gap: '12px',
  },
  orderCard: {
    borderRadius: '12px',
    border: '1px solid #eee',
    padding: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  queueNumber: {
    fontSize: '32px',
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#e91e63',
  },
  orderInfo: {
    fontSize: '14px',
  },
  time: {
    fontSize: '12px',
    color: '#777',
    marginTop: '4px',
  },
  actions: {
    marginTop: '4px',
  },
  actionButton: {
    width: '100%',
    padding: '8px 10px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    backgroundColor: '#ffcc00',
    fontWeight: '600',
  },
  empty: {
    textAlign: 'center',
    marginTop: '40px',
    color: '#888',
  },
};
