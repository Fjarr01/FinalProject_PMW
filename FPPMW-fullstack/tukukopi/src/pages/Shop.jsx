import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';
import { useAuth } from '../hooks/useAuth';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import AboutSection from '../components/AboutSection';
import MenuSection from '../components/MenuSection';
import MotoSection from '../components/MotoSection';
import Footer from '../components/Footer';
import CartSidebar from '../components/CartSidebar';

function Shop() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem('tukukopi-cart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem('tukukopi-cart', JSON.stringify(cart));
  }, [cart]);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get('/api/v1/products');
      console.log('Data products:', response.data);

      const menuData = response.data.map((item) => ({
        id: item.id,
        title: item.name,
        desc: item.description,
        category: item.category,
        price: Number(item.price),
        image: item.image,
        stock: item.stock,
        isAvailable: item.isAvailable,
        rating: (4.2 + Math.random() * 0.8).toFixed(1),
      }));

      setProducts(menuData);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError(err.response?.data?.message || 'Gagal mengambil data menu dari server');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQty = (id, qty) => {
    if (qty < 1) {
      removeFromCart(id);
      return;
    }
    setCart(prev => prev.map(item =>
      item.id === id ? { ...item, qty } : item
    ));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const categories = ['Semua', ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(product => {
    const matchSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = activeCategory === 'Semua' || product.category === activeCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div className="min-vh-100 bg-cream-50">
      <Header
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
        user={user}
        onLogout={handleLogout}
      />

      <main style={{ marginRight: isCartOpen ? '380px' : '0', transition: 'margin-right 0.3s ease' }}>
        <HeroBanner />
        <AboutSection />
        <MenuSection
          products={filteredProducts}
          loading={loading}
          error={error}
          onRetry={fetchProducts}
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onAddToCart={addToCart}
        />
        <MotoSection />
      </main>

      <Footer />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemove={removeFromCart}
        onUpdateQty={updateQty}
        total={cartTotal}
      />
    </div>
  );
}

export default Shop;