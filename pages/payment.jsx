// pages/payment.jsx
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function PaymentPage() {
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('QRIS');
  const [isPaying, setIsPaying] = useState(false);
  const [message, setMessage] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('cart');
      if (saved) {
        setCart(JSON.parse(saved));
      }
    }
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePay = async () => {
    if (cart.length === 0) {
      setMessage('Keranjang kosong');
      return;
    }
    setIsPaying(true);
    setMessage('');
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: 'KIOSK',
          payment_method: paymentMethod,
          items: cart.map((item) => ({
            id: item.id,
            quantity: item.quantity,
            price: item.price,
          })),
        }),
      });

      const data = await res.json();
      if (res.ok) {
        // bersihkan cart
        if (typeof window !== 'undefined') {
          localStorage.removeItem('cart');
        }
        // pindah ke halaman antrean
        router.push(`/queue?orderId=${data.orderId}&queue=${data.queueNumber}&success=1`);
      } else {
        setMessage(data.message || 'Gagal memproses pembayaran');
      }
    } catch (err) {
      console.error(err);
      setMessage('Terjadi kesalahan');
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <button style={styles.backButton} onClick={() => router.push('/cart')}>
          ⬅ Kembali
        </button>
        <h1 style={styles.title}>Pembayaran</h1>
      </div>

      <div style={styles.content}>
        <div style={styles.summary}>
          <h2 style={styles.sectionTitle}>Ringkasan Pesanan</h2>
          <ul style={styles.list}>
            {cart.map((item) => (
              <li key={item.id} style={styles.listItem}>
                <span>
                  {item.name} x {item.quantity}
                </span>
                <span>Rp {(item.price * item.quantity).toLocaleString()}</span>
              </li>
            ))}
          </ul>
          <div style={styles.totalRow}>
            <span>Total:</span>
            <span style={styles.totalPrice}>Rp {total.toLocaleString()}</span>
          </div>
        </div>

        <div style={styles.paymentBox}>
          <h2 style={styles.sectionTitle}>Metode Pembayaran</h2>
          <div style={styles.paymentOptions}>
            <button
              style={{
                ...styles.payOption,
                borderColor: paymentMethod === 'QRIS' ? '#e91e63' : '#ddd',
              }}
              onClick={() => setPaymentMethod('QRIS')}
            >
              QRIS
            </button>
            <button
              style={{
                ...styles.payOption,
                borderColor: paymentMethod === 'CASH' ? '#e91e63' : '#ddd',
              }}
              onClick={() => setPaymentMethod('CASH')}
            >
              Tunai
            </button>
          </div>

          {paymentMethod === 'QRIS' && (
            <div style={styles.qrisBox}>
              {/* Ganti src dengan QRIS kamu sendiri */}
              <div style={styles.qrisPlaceholder}>
                <span>QRIS Code<br /> (contoh)</span>
              </div>
              <p style={styles.qrisText}>
                Silakan scan QRIS di atas untuk menyelesaikan pembayaran.
              </p>
            </div>
          )}

          {paymentMethod === 'CASH' && (
            <p style={styles.cashText}>
              Silakan lakukan pembayaran tunai di kasir. Tekan tombol
              &quot;Bayar&quot; untuk membuat pesanan dan nomor antrean.
            </p>
          )}

          <button
            style={styles.payButton}
            disabled={cart.length === 0 || isPaying}
            onClick={handlePay}
          >
            {isPaying ? 'Memproses...' : 'Bayar'}
          </button>
          {message && <div style={styles.message}>{message}</div>}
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
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px',
  },
  backButton: {
    padding: '8px 12px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
  },
  title: {
    fontSize: '28px',
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '2fr 1.5fr',
    gap: '16px',
  },
  summary: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '16px',
    boxShadow: '0 0 10px rgba(0,0,0,0.05)',
  },
  sectionTitle: {
    marginBottom: '12px',
    fontSize: '20px',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    maxHeight: '300px',
    overflowY: 'auto',
  },
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '6px 0',
    borderBottom: '1px solid #f0f0f0',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '12px',
    fontSize: '18px',
  },
  totalPrice: {
    fontWeight: 'bold',
  },
  paymentBox: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '16px',
    boxShadow: '0 0 10px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  paymentOptions: {
    display: 'flex',
    gap: '12px',
  },
  payOption: {
    flex: 1,
    padding: '12px',
    borderRadius: '12px',
    border: '2px solid #ddd',
    backgroundColor: '#fff',
    cursor: 'pointer',
    fontSize: '16px',
  },
  qrisBox: {
    marginTop: '8px',
  },
  qrisPlaceholder: {
    width: '200px',
    height: '200px',
    borderRadius: '16px',
    border: '2px dashed #ccc',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '8px',
  },
  qrisText: {
    fontSize: '14px',
    color: '#555',
  },
  cashText: {
    fontSize: '14px',
    color: '#555',
  },
  payButton: {
    marginTop: '8px',
    width: '100%',
    padding: '14px',
    borderRadius: '999px',
    border: 'none',
    backgroundColor: '#e91e63',
    color: '#fff',
    fontSize: '18px',
    cursor: 'pointer',
  },
  message: {
    marginTop: '8px',
    fontSize: '14px',
  },
};
