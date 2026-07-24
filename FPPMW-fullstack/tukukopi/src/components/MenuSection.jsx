import { FaSearch, FaSpinner, FaMugHot, FaExclamationTriangle } from 'react-icons/fa';
import ProductCard from './ProductCard';

function MenuSection({ products, loading, error, onRetry, categories, activeCategory, onSelectCategory, searchTerm, setSearchTerm, onAddToCart }) {
  return (
    <section id="menu" className="py-5 py-lg-6 bg-cream-50">
      <div className="container">
        <div className="text-center mb-5">
          <span className="text-coffee-700 fw-semibold text-uppercase small" style={{ letterSpacing: '0.15em' }}>Menu Kami</span>
          <h2 className="display-5 fw-bold text-coffee-900 mt-2">Pilihan Kopi Terbaik</h2>
          <p className="text-coffee-600 mt-3 mx-auto" style={{ maxWidth: 500 }}>
            Setiap varian dibuat dengan biji kopi pilihan dan teknik seduh yang sempurna
          </p>
        </div>

        <div className="d-flex justify-content-center gap-2 mb-4 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`pill ${activeCategory === cat ? 'pill-active' : 'pill-inactive'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="mb-5">
          <div className="row justify-content-center">
            <div className="col-md-6">
              <div className="position-relative">
                <span className="position-absolute top-50 start-0 translate-middle-y ms-3 text-coffee-600">
                  <FaSearch size={18} />
                </span>
                <input
                  type="text"
                  className="form-control-modern w-100 ps-5"
                  placeholder="Cari menu favoritmu..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
        </form>

        {loading ? (
          <div className="d-flex flex-column align-items-center justify-content-center py-5">
            <div className="spinner-coffee mb-3"></div>
            <p className="text-coffee-600 fw-medium">Memuat menu...</p>
          </div>
        ) : error ? (
          <div className="text-center py-5">
            <FaExclamationTriangle size={40} className="text-warning mb-3" />
            <h4 className="text-coffee-900 fw-bold">Gagal memuat menu</h4>
            <p className="text-coffee-600 mb-3">{error}</p>
            <button onClick={onRetry} className="btn-coffee">🔄 Coba Lagi</button>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-5">
            <FaMugHot size={48} className="text-cream-300 mb-3" />
            <h4 className="text-coffee-900 fw-bold">Menu tidak ditemukan</h4>
            <p className="text-coffee-600">Coba kata kunci atau kategori lain</p>
          </div>
        ) : (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4">
            {products.map((product, index) => (
              <div className="col" key={product.id} style={{ animationDelay: `${index * 0.05}s` }}>
                <ProductCard product={product} onAddToCart={onAddToCart} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default MenuSection;