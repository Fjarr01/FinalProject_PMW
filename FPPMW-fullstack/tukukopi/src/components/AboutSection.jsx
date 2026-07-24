function AboutSection() {
  return (
    <section id="about" className="py-5 py-lg-6 bg-white">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="position-relative">
              <img 
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=500&fit=crop" 
                alt="TukuKopi Interior"
                className="img-fluid rounded-4 shadow-lg"
              />
              <div className="position-absolute bg-coffee-900 text-white rounded-4 p-4 shadow-lg" style={{ bottom: -30, right: -20, maxWidth: 220 }}>
                <div className="h2 fw-bold mb-1">5+</div>
                <div className="small opacity-75">Tahun Melayani<br/>Pecinta Kopi</div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <span className="text-coffee-700 fw-semibold text-uppercase small" style={{ letterSpacing: '0.15em' }}>Tentang Kami</span>
            <h2 className="display-5 fw-bold text-coffee-900 mt-2 mb-4">Jika Kamu Mencintai Kopi, Kamu Berada di Tempat Terbaik</h2>
            <p className="text-coffee-600 mb-4" style={{ lineHeight: 1.8 }}>
              TukuKopi hadir dengan misi menyajikan kopi lokal berkualitas premium dengan harga terjangkau. 
              Setiap biji kopi kami pilih langsung dari petani di Gayo, Toraja, dan Kintamani.
            </p>
            <p className="text-coffee-600 mb-4" style={{ lineHeight: 1.8 }}>
              Dari espresso klasik hingga kreasi modern seperti Pandan Latte, setiap cangkir dibuat dengan passion 
              oleh barista berpengalaman kami.
            </p>
            <div className="d-flex gap-4 mt-4">
              <div className="text-center">
                <div className="h3 fw-bold text-coffee-900">12+</div>
                <div className="small text-coffee-600">Varian Menu</div>
              </div>
              <div className="text-center">
                <div className="h3 fw-bold text-coffee-900">4.9</div>
                <div className="small text-coffee-600">Rating Pelanggan</div>
              </div>
              <div className="text-center">
                <div className="h3 fw-bold text-coffee-900">3</div>
                <div className="small text-coffee-600">Outlet Aktif</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;