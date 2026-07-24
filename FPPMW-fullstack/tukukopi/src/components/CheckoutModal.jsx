import { useState } from 'react';
import { FaTimes, FaCheckCircle } from 'react-icons/fa';

function CheckoutModal({ isOpen, onClose, cart, total, onClearCart }) {
  const [formData, setFormData] = useState({
    nama: '',
    telepon: '',
    tipePesanan: 'dine-in',
    catatan: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.nama.trim()) newErrors.nama = 'Nama wajib diisi';
    if (!formData.telepon.trim()) newErrors.telepon = 'Telepon wajib diisi';
    if (formData.telepon.length < 10) newErrors.telepon = 'Nomor tidak valid';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      onClearCart();
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ nama: '', telepon: '', tipePesanan: 'dine-in', catatan: '' });
        onClose();
      }, 3000);
    }
  };

  return (
    <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 rounded-4 overflow-hidden">
          
          {submitted ? (
            <div className="modal-body text-center py-5">
              <FaCheckCircle size={60} className="text-success mb-3" />
              <h4 className="fw-bold text-coffee-900">Pesanan Berhasil!</h4>
              <p className="text-coffee-600">Terima kasih {formData.nama}, pesananmu sedang diproses.</p>
            </div>
          ) : (
            <>
              <div className="modal-header border-0">
                <h5 className="modal-title fw-bold text-coffee-900">Form Pemesanan</h5>
                <button onClick={onClose} className="btn-close"></button>
              </div>
              
              <div className="modal-body">
                <form onSubmit={handleSubmit} id="checkoutForm">
                  {/* Input Nama */}
                  <div className="mb-3">
                    <label className="form-label small fw-medium text-coffee-700">Nama Lengkap</label>
                    <input
                      type="text"
                      className={`form-control-modern w-100 ${errors.nama ? 'is-invalid' : ''}`}
                      placeholder="Masukkan nama..."
                      value={formData.nama}
                      onChange={(e) => setFormData({...formData, nama: e.target.value})}
                    />
                    {errors.nama && <div className="invalid-feedback">{errors.nama}</div>}
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-medium text-coffee-700">Nomor Telepon</label>
                    <input
                      type="tel"
                      className={`form-control-modern w-100 ${errors.telepon ? 'is-invalid' : ''}`}
                      placeholder="08xxxxxxxxxx"
                      value={formData.telepon}
                      onChange={(e) => setFormData({...formData, telepon: e.target.value})}
                    />
                    {errors.telepon && <div className="invalid-feedback">{errors.telepon}</div>}
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-medium text-coffee-700">Tipe Pesanan</label>
                    <div className="d-flex gap-3">
                      <label className="d-flex align-items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="tipe"
                          value="dine-in"
                          checked={formData.tipePesanan === 'dine-in'}
                          onChange={(e) => setFormData({...formData, tipePesanan: e.target.value})}
                        />
                        <span className="small">Dine In</span>
                      </label>
                      <label className="d-flex align-items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="tipe"
                          value="takeaway"
                          checked={formData.tipePesanan === 'takeaway'}
                          onChange={(e) => setFormData({...formData, tipePesanan: e.target.value})}
                        />
                        <span className="small">Take Away</span>
                      </label>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-medium text-coffee-700">Catatan (Opsional)</label>
                    <textarea
                      className="form-control-modern w-100"
                      rows="2"
                      placeholder="Contoh: Less sugar, no ice..."
                      value={formData.catatan}
                      onChange={(e) => setFormData({...formData, catatan: e.target.value})}
                    ></textarea>
                  </div>

                  <div className="bg-cream-100 rounded-3 p-3 mb-3">
                    <div className="d-flex justify-content-between mb-2">
                      <span className="small text-coffee-600">Total Item</span>
                      <span className="small fw-bold text-coffee-900">{cart.length}</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="small text-coffee-600">Total Harga</span>
                      <span className="fw-bold text-coffee-900">Rp {total.toLocaleString('id-ID')}</span>
                    </div>
                  </div>
                </form>
              </div>
              
              <div className="modal-footer border-0">
                <button onClick={onClose} className="btn-outline-coffee">Batal</button>
                <button type="submit" form="checkoutForm" className="btn-coffee">Konfirmasi Pesanan</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default CheckoutModal;