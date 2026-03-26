const projects = [
  {
    title: 'Sistem Otomasi PLC',
    description:
      'Implementasi logika kontrol adaptif untuk lini produksi manufaktur otomotif dan peningkatan OEE.',
    href: 'https://scada-plc.vercel.app/',
    tags: ['PLC', 'Industry 4.0', 'Automation'],
  },
  {
    title: 'Dashboard Monitoring',
    description:
      'Visualisasi data sensor industri real-time berbasis web dengan notifikasi prediktif untuk tim maintenance.',
    href: 'https://scada-plc.vercel.app/',
    tags: ['SCADA', 'IoT', 'Data Viz'],
  },
  {
    title: 'Smart Panel Design',
    description:
      'Perancangan panel kontrol elektrikal modular dengan standar keselamatan tinggi serta kemudahan troubleshooting.',
    href: '#projects',
    tags: ['Electrical', 'Safety', 'Design'],
  },
]

export default function App() {
  return (
    <div className="site-shell">
      <div className="ambient ambient-a" aria-hidden="true" />
      <div className="ambient ambient-b" aria-hidden="true" />

      <header className="header">
        <div className="container nav-wrap">
          <a className="brand" href="#home">
            Portfolio.
          </a>
          <nav aria-label="Navigasi utama">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main className="container">
        <section className="hero" id="home">
          <div className="hero-text">
            <p className="badge">Electrical Engineer • Automation Specialist</p>
            <h1>
              Halo, Saya <span>Ahmil Muhyidin</span>
            </h1>
            <p>
              Engineer elektrikal & otomasi yang berfokus pada efisiensi sistem
              kontrol, reliability, dan inovasi manufaktur masa depan.
            </p>
            <div className="hero-cta">
              <a className="btn" href="#contact">
                Diskusi Proyek
              </a>
              <a className="btn btn-secondary" href="#projects">
                Lihat Portofolio
              </a>
            </div>
          </div>
          <div className="hero-img-container">
            <img
              src="https://siaranpers.co.id/wp-content/uploads/2023/11/Raffi-Ahmad.jpg"
              alt="Foto profil Ahmil Muhyidin"
            />
          </div>
        </section>

        <section id="about">
          <div className="about">
            <h2 className="section-title">Tentang Saya</h2>
            <p>
              Sebagai profesional di bidang sistem kontrol, saya menggabungkan
              keahlian teknik elektro dengan pemahaman pengalaman pengguna agar
              teknologi industri tidak hanya canggih, tetapi juga intuitif untuk
              operator dan tim bisnis.
            </p>
          </div>
        </section>

        <section id="projects">
          <div className="projects-head">
            <h2 className="section-title">Project Unggulan</h2>
            <p>
              Pilihan proyek yang berfokus pada efisiensi proses, visibilitas
              data real-time, dan keamanan sistem.
            </p>
          </div>
          <div className="grid">
            {projects.map((project) => (
              <a
                key={project.title}
                href={project.href}
                className="card"
                target={project.href.startsWith('http') ? '_blank' : undefined}
                rel={project.href.startsWith('http') ? 'noreferrer' : undefined}
              >
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <h2 className="section-title">Mari Berdiskusi</h2>
          <div className="contact-wrapper">
            <form>
              <input type="text" placeholder="Nama Lengkap" required />
              <input type="email" placeholder="Email Aktif" required />
              <textarea
                rows="5"
                placeholder="Tuliskan pesan atau tawaran kerja sama Anda..."
              />
              <button type="submit" className="btn full">
                Kirim Pesan
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Ahmil Muhyidin. Dibuat dengan semangat & kopi.</p>
      </footer>
    </div>
  )
}
