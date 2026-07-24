function TraditionSection() {
  return (
    <section id="moto" className="position-relative overflow-hidden" style={{ minHeight: '60vh' }}>
      <div 
        className="position-absolute w-100 h-100"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1498804103079-a6351b050096?w=1920&h=1080&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.5)'
        }}
      />
      <div className="position-relative h-100 d-flex align-items-center">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center text-white">
              <span className="text-uppercase tracking-widest mb-3 d-block opacity-75" style={{ letterSpacing: '0.2em', fontSize: '0.85rem' }}>
                Tradisi & Kualitas
              </span>
              <h2 className="display-4 fw-bold mb-4" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
                Rasakan Cita Rasa Tradisi di Kedai Kami
              </h2>
              <p className="lead mb-4 opacity-90 mx-auto" style={{ maxWidth: 600, textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>
                Setiap biji kopi yang kami sajikan membawa cerita dari petani lokal yang dengan telaten 
                merawat kebun kopi mereka. Kami menghormati tradisi dengan sentuhan modern.
              </p>
              <a href="#menu" className="btn-coffee text-decoration-none">Jelajahi Menu</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TraditionSection;