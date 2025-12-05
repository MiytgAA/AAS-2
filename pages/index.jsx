// pages/index.jsx
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function Home() {
  const [menu, setMenu] = useState([]);
  const [filteredCategory, setFilteredCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const router = useRouter();

  // load menu
  useEffect(() => {
    async function fetchMenu() {
      try {
        const res = await fetch('/api/menu');
        const data = await res.json();
        setMenu(data);
      } catch (err) {
        console.error(err);
      }
    }
    fetchMenu();
  }, []);

  // load cart dari localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('cart');
      if (saved) {
        setCart(JSON.parse(saved));
      }
    }
  }, []);

  // simpan cart ke localStorage saat berubah
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  }, [cart]);

  const categories = ['All', ...Array.from(new Set(menu.map((m) => m.category)))];

  const visibleMenu =
    filteredCategory === 'All'
      ? menu
      : menu.filter((m) => m.category === filteredCategory);

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Kantin StarLayy</h1>
        <button style={styles.cartButton} onClick={() => router.push('/cart')}>
          Keranjang ({cartCount})
        </button>
      </div>

      <div style={styles.categoryBar}>
        {categories.map((cat) => (
          <button
            key={cat}
            style={{
              ...styles.categoryButton,
              backgroundColor: filteredCategory === cat ? '#ffcc00' : '#ffffff',
            }}
            onClick={() => setFilteredCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={styles.menuGrid}>
        {visibleMenu.map((item) => (
          <button
            key={item.id}
            style={styles.menuCard}
            onClick={() => addToCart(item)}
          >
            <div style={styles.menuImagePlaceholder}>
              {item.image_url ? (
                <img
                  src={item.image_url}
                  alt={item.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <span>No Image</span>
              )}
            </div>
            <div style={styles.menuInfo}>
              <div style={styles.menuName}>{item.name}</div>
              <div style={styles.menuPrice}>Rp {item.price.toLocaleString()}</div>
            </div>
          </button>
        ))}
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
    alignItems: 'center',
    marginBottom: '16px',
  },
  title: {
    fontSize: '32px',
  },
  cartButton: {
    padding: '12px 20px',
    borderRadius: '999px',
    border: 'none',
    backgroundColor: '#e91e63',
    color: '#fff',
    fontSize: '16px',
    cursor: 'pointer',
  },
  categoryBar: {
    display: 'flex',
    gap: '8px',
    marginBottom: '16px',
    overflowX: 'auto',
  },
  categoryButton: {
    padding: '10px 16px',
    borderRadius: '999px',
    border: '1px solid #ddd',
    fontSize: '16px',
    cursor: 'pointer',
  },
  menuGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
    gap: '12px',
  },
  menuCard: {
    borderRadius: '16px',
    border: '1px solid #ddd',
    backgroundColor: '#ffffff',
    display: 'flex',
    flexDirection: 'column',
    cursor: 'pointer',
    padding: '8px',
  },
  menuImagePlaceholder: {
    height: '120px',
    borderRadius: '12px',
    backgroundColor: '#eee',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '8px',
    overflow: 'hidden',
  },
  menuInfo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  menuName: {
    fontWeight: '600',
    marginBottom: '4px',
  },
  menuPrice: {
    color: '#e91e63',
    fontWeight: 'bold',
  },
};
