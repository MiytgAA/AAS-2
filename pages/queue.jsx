// pages/queue.jsx
import { useRouter } from 'next/router';

export default function QueuePage() {
  const router = useRouter();
  const { orderId, queue, success } = router.query;

  const goHome = () => {
    router.push('/');
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {success === '1' && (
          <div style={styles.successBanner}>
            ✅ Pesanan berhasil dibuat!
          </div>
        )}
        <h1 style={styles.title}>Nomor Antrean Anda</h1>
        <div style={styles.queueNumber}>{queue || '...'}</div>
        {orderId && (
          <div style={styles.orderInfo}>ID Pesanan: {orderId}</div>
        )}
        <p style={styles.text}>
          Silakan tunggu hingga nomor Anda dipanggil.
        </p>
        <button style={styles.homeButton} onClick={goHome}>
          Pesan Lagi
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    backgroundColor: '#f2f2f2',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'sans-serif',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '24px',
    padding: '32px',
    width: '400px',
    textAlign: 'center',
    boxShadow: '0 0 20px rgba(0,0,0,0.1)',
  },
  successBanner: {
    backgroundColor: '#c8e6c9',
    color: '#2e7d32',
    padding: '8px 12px',
    borderRadius: '999px',
    marginBottom: '12px',
    fontSize: '14px',
  },
  title: {
    fontSize: '24px',
    marginBottom: '16px',
  },
  queueNumber: {
    fontSize: '72px',
    fontWeight: 'bold',
    color: '#e91e63',
    marginBottom: '8px',
  },
  orderInfo: {
    fontSize: '14px',
    color: '#777',
    marginBottom: '12px',
  },
  text: {
    fontSize: '16px',
    marginBottom: '20px',
  },
  homeButton: {
    padding: '12px 24px',
    borderRadius: '999px',
    border: 'none',
    backgroundColor: '#e91e63',
    color: '#fff',
    fontSize: '16px',
    cursor: 'pointer',
  },
};
