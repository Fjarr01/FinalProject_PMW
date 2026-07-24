import { FaTimes, FaPlus, FaMinus, FaTrash } from 'react-icons/fa';

function CartSidebar({ isOpen, onClose, cart, onRemove, onUpdateQty, total }) {
  if (!isOpen) return null;

  return (
    <div className="position-fixed top-0 end-0 h-100 bg-white shadow-lg" style={{ width: '380px', maxWidth: '100%', zIndex: 1050 }}>
      <div className="d-flex flex-column h-100">
        <div className="d-flex align-items-center justify-content-between p-4 border-bottom">
          <h5 className="fw-bold text-coffee-900 m-0">Keranjang Belanja</h5>
          <button onClick={onClose} className="btn btn-link text-coffee-700 p-0">
            <FaTimes size={20} />
          </button>
        </div>

        <div className="flex-grow-1 overflow-auto p-4">
          {cart.length === 0 ? (
            <div className="text-center text-muted py-5">
              <p>Keranjang masih kosong</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="d-flex gap-3 mb-4 pb-3 border-bottom">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="rounded-3"
                  style={{ width: 80, height: 80, objectFit: 'cover' }}
                />
                <div className="flex-grow-1">
                  <h6 className="fw-bold text-coffee-900 mb-1">{item.title}</h6>
                  <p className="small text-coffee-600 mb-2">Rp {item.price.toLocaleString('id-ID')}</p>
                  <div className="d-flex align-items-center gap-2">
                    <button 
                      onClick={() => onUpdateQty(item.id, item.qty - 1)}
                      className="btn btn-sm btn-outline-secondary rounded-circle p-1"
                      style={{ width: 28, height: 28 }}
                    >
                      <FaMinus size={10} />
                    </button>
                    <span className="fw-medium text-coffee-900">{item.qty}</span>
                    <button 
                      onClick={() => onUpdateQty(item.id, item.qty + 1)}
                      className="btn btn-sm btn-outline-secondary rounded-circle p-1"
                      style={{ width: 28, height: 28 }}
                    >
                      <FaPlus size={10} />
                    </button>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="btn btn-sm btn-link text-danger ms-auto p-0"
                    >
                      <FaTrash size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-4 border-top bg-cream-50">
          <div className="d-flex justify-content-between mb-3">
            <span className="fw-medium text-coffee-700">Total</span>
            <span className="fw-bold text-coffee-900 fs-5">Rp {total.toLocaleString('id-ID')}</span>
          </div>
          <button 
            className="btn-coffee w-100"
            disabled={cart.length === 0}
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartSidebar;