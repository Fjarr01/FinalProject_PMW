function HeroBanner() {
  return (
    <section id="home" className="position-relative overflow-hidden" style={{ minHeight: '85vh' }}>
      <div 
        className="position-absolute w-100 h-100"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1920&h=1080&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.6)'
        }}
      />
      <div className="position-relative h-100 d-flex align-items-center">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-7 text-white">
              <p className="text-uppercase tracking-widest mb-3 opacity-75" style={{ letterSpacing: '0.2em', fontSize: '0.85rem' }}>
                Kedai Kopi Lokal
              </p>
              <h1 className="display-2 fw-bold mb-4" style={{ lineHeight: 1.1, textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
                Kami Tidak Membuat Kopimu,<br />
                Kami Membuat Harimu
              </h1>
              <p className="lead mb-4 opacity-90" style={{ maxWidth: 500, textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>
                Nikmati setiap tegukan kopi lokal berkualitas dengan sentuhan modern. Dari petani lokal, untuk Indonesia.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <a href="#menu" className="btn-coffee text-decoration-none">Lihat Menu</a>
                <a href="#about" className="btn-outline-coffee text-decoration-none">Tentang Kami</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;