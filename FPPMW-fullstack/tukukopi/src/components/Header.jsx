import { FaCoffee, FaShoppingBag } from 'react-icons/fa';

function Header({ cartCount, onCartClick }) {
  return (
    <header className="header-glass sticky-top py-3">
      <div className="container">
        <div className="d-flex align-items-center justify-content-between">
          <a href="#" className="text-decoration-none d-flex align-items-center gap-2">
            <div className="bg-coffee-900 text-white rounded-2 p-2 d-flex align-items-center justify-content-center" style={{ width: 40, height: 40 }}>
              <FaCoffee size={20} />
            </div>
            <span className="fw-bold text-coffee-900 fs-5">TukuKopi</span>
          </a>
          
          <nav className="d-none d-md-flex gap-4">
            <a href="#home" className="text-decoration-none text-coffee-700 fw-medium hover-underline">Beranda</a>
            <a href="#about" className="text-decoration-none text-coffee-700 fw-medium hover-underline">Tentang</a>
            <a href="#menu" className="text-decoration-none text-coffee-700 fw-medium hover-underline">Menu</a>
            <a href="#moto" className="text-decoration-none text-coffee-700 fw-medium hover-underline">Moto</a>
          </nav>

          <button 
            onClick={onCartClick}
            className="btn-coffee btn-sm rounded-pill px-3 d-flex align-items-center gap-2 position-relative"
          >
            <FaShoppingBag size={14} />
            <span className="d-none d-sm-inline small">Pesan</span>
            {cartCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;