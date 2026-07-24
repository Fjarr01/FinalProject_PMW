function Footer() {
  return (
    <footer className="bg-coffee-900 text-cream py-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-6">
            <h5 className="fw-bold mb-3">TukuKopi</h5>
            <p className="opacity-75 small" style={{ maxWidth: 400, lineHeight: 1.8 }}>
              Ngopi dulu, baru ngoding. Kopi lokal dengan sentuhan modern untuk menemani setiap momen harimu.
            </p>
          </div>
          <div className="col-md-3">
            <h6 className="fw-semibold mb-3">Menu</h6>
            <ul className="list-unstyled small opacity-75">
              <li className="mb-2"><a href="#" className="text-decoration-none text-cream">Kopi Susu</a></li>
              <li className="mb-2"><a href="#" className="text-decoration-none text-cream">Kopi Hitam</a></li>
              <li className="mb-2"><a href="#" className="text-decoration-none text-cream">Non Kopi</a></li>
            </ul>
          </div>
          <div className="col-md-3">
            <h6 className="fw-semibold mb-3">Kontak</h6>
            <ul className="list-unstyled small opacity-75">
              <li className="mb-2">Jl. Ring Road Utara</li>
              <li className="mb-2">Yogyakarta 55283</li>
              <li className="mb-2">@tukukopi</li>
            </ul>
          </div>
        </div>
        <hr className="my-4 opacity-25" />
        <div className="text-center small opacity-50">
          Kelompok UTS Pemrograman Web | AMIKOM Yogyakarta 2025/2026
        </div>
      </div>
    </footer>
  );
}

export default Footer;