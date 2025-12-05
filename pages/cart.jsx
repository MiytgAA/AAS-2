// pages/cart.jsx
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('cart');
      if (saved) {
        setCart(JSON.parse(saved));
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  }, [cart]);

  const changeQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <button style={styles.backButton} onClick={() => router.push('/')}>
          ⬅ Kembali
        </button>
        <h1 style={styles.title}>Keranjang</h1>
      </div>

      <div style={styles.content}>
        <div style={styles.cartList}>
          {cart.length === 0 ? (
            <div style={styles.emptyCart}>Keranjang masih kosong</div>
          ) : (
            cart.map((item) => (
              <div key={item.id} style={styles.cartItem}>
                <div>
                  <div style={styles.cartItemName}>{item.name}</div>
                  <div style={styles.cartItemPrice}>
                    Rp {item.price.toLocaleString()}
                  </div>
                </div>
                <div style={styles.cartItemControls}>
                  <button
                    onClick={() => changeQuantity(item.id, -1)}
                    style={styles.qtyButton}
                  >
                    -
                  </button>
                  <span style={styles.qtyText}>{item.quantity}</span>
                  <button
                    onClick={() => changeQuantity(item.id, 1)}
                    style={styles.qtyButton}
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div style={styles.footer}>
          <div style={styles.totalRow}>
            <span>Total:</span>
            <span style={styles.totalPrice}>Rp {total.toLocaleString()}</span>
          </div>
          <button
            style={styles.nextButton}
            disabled={cart.length === 0}
            onClick={() => router.push('/payment')}
          >
            Lanjut ke Pembayaran
          </button>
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
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '16px',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    height: 'calc(100vh - 100px)',
  },
  cartList: {
    flex: 1,
    overflowY: 'auto',
  },
  emptyCart: {
    textAlign: 'center',
    color: '#888',
    marginTop: '40px',
  },
  cartItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 0',
    borderBottom: '1px solid #f0f0f0',
  },
  cartItemName: {
    fontWeight: '600',
  },
  cartItemPrice: {
    fontSize: '14px',
    color: '#777',
  },
  cartItemControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  qtyButton: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    border: 'none',
    backgroundColor: '#ffcc00',
    fontSize: '20px',
    cursor: 'pointer',
  },
  qtyText: {
    minWidth: '24px',
    textAlign: 'center',
  },
  footer: {
    borderTop: '1px solid #eee',
    paddingTop: '12px',
    marginTop: '12px',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '12px',
    fontSize: '18px',
  },
  totalPrice: {
    fontWeight: 'bold',
  },
  nextButton: {
    width: '100%',
    padding: '14px',
    borderRadius: '999px',
    border: 'none',
    backgroundColor: '#e91e63',
    color: '#fff',
    fontSize: '18px',
    cursor: 'pointer',
  },
};
