import { FaPlus, FaStar } from 'react-icons/fa';

function ProductCard({ product, onAddToCart }) {
  if (!product) return null;

  return (
    <div className="card-modern h-100 d-flex flex-column">
      <div className="card-img-wrapper">
        <img 
          src={product.image} 
          alt={product.title}
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.parentElement.style.background = '#F5E6D3';
            e.target.parentElement.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#8B5E3C;font-weight:600;font-size:0.9rem;padding:1rem;text-align:center;">${product.title}</div>`;
          }}
        />
      </div>
      <div className="card-body flex-grow-1 d-flex flex-column">
        <div className="d-flex align-items-center gap-1 mb-2">
          <FaStar className="text-warning" size={14} />
          <span className="fw-bold text-coffee-900 small">{product.rating}</span>
          <span className="text-coffee-600 small">/ 5</span>
        </div>
        
        <h5 className="fw-bold text-coffee-900 mb-1" style={{ fontSize: '1.05rem' }}>
          {product.title}
        </h5>
        <p className="text-coffee-600 small mb-3" style={{ fontSize: '0.85rem' }}>
          {product.desc}
        </p>
        
        <div className="mt-auto d-flex align-items-center justify-content-between">
          <div>
            <span className="text-coffee-600 small">Rp</span>
            <span className="fw-bold text-coffee-900 fs-5 ms-1">
              {product.price.toLocaleString('id-ID')}
            </span>
          </div>
          <button 
            onClick={() => onAddToCart(product)}
            className="btn-coffee p-0 d-flex align-items-center justify-content-center" 
            style={{ width: 40, height: 40, borderRadius: 12 }}
          >
            <FaPlus size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;