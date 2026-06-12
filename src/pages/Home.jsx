import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import Contact from "../components/Contact"
import { useEffect } from "react"

function Home() {
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          window.scrollTo({
            top: target.offsetTop,
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="section" style={{ minHeight: '100vh', paddingTop: '80px', background: 'radial-gradient(circle at 50% -20%, var(--accent-glow), transparent 60%)', alignItems: 'center' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap-reverse', alignItems: 'center', justifyContent: 'space-between', gap: '3rem' }}>

          <div className="animate-fade-in" style={{ flex: '1 1 500px' }}>
            <h2 style={{ fontSize: '1rem', color: 'var(--accent-color)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem', fontWeight: 600 }}>
              Data & System Analyst | Operations Support | Business Process Improvement
            </h2>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-1px' }}>
              Hi, I'm <br />
              <span className="text-gradient">Ahmad Aulia Dhaksina Arga</span>
            </h1>
            <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '650px' }}>
              Profesional IT yang terbiasa mengolah data dan membangun web development. Saya bersemangat memecahkan masalah kompleks melalui teknologi dan analisis data yang akurat.
            </p>
            <div className="flex gap-4" style={{ flexWrap: 'wrap' }}>
              <a href="#experience" className="btn-primary">Lihat Pengalaman</a>
              <a href="#contact" className="btn-secondary">Hubungi Saya</a>
            </div>
          </div>

          <div className="animate-fade-in" style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center', position: 'relative' }}>
            <div style={{ position: 'relative', width: '100%', maxWidth: '380px', aspectRatio: '3/4' }}>
              {/* Glow effect behind image */}
              <div style={{ position: 'absolute', inset: '-5%', background: 'var(--accent-glow)', filter: 'blur(50px)', borderRadius: '30%', zIndex: 0 }}></div>
              {/* Profile Image */}
              <img
                src="/profile.png"
                alt="Ahmad Arga Profil"
                style={{
                  position: 'relative',
                  zIndex: 1,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                  borderRadius: '32px',
                  border: '1px solid var(--glass-border)',
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                }}
              />
            </div>
          </div>

        </div>
      </section>

      {/* About & Education Section */}
      <section id="about" className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="section-title text-gradient">Tentang Saya & Pendidikan</h2>
          <div className="glass" style={{ padding: '3rem', borderRadius: '24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
            <div>
              <h3 style={{ fontSize: '1.75rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-primary)' }}>Problem Solver & Tech Enthusiast</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                Saya adalah lulusan Teknik Informatika dengan minat kuat pada Data Analytics dan Software Development. Saya menikmati proses menganalisis masalah bisnis dan menerjemahkannya ke dalam solusi teknis yang efisien.
              </p>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                <h4 style={{ color: 'var(--accent-color)', fontWeight: 600, fontSize: '1.125rem', marginBottom: '0.5rem' }}>Universitas Budi Luhur</h4>
                <p style={{ color: 'var(--text-primary)', fontWeight: 500, marginBottom: '0.25rem' }}>S1 Teknik Informatika (2021 - 2025)</p>
                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)' }}>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '0.25rem' }}>Skripsi:</p>
                  <p style={{ color: '#d1d5db', fontSize: '0.875rem' }}>"Analisis Sentimen Komentar Platform X Menggunakan Algoritma Support Vector Machine (SVM)"</p>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="flex flex-col gap-6">
              <div className="glass" style={{ padding: '1.5rem', borderRadius: '16px' }}>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--accent-color)' }}>⚡</span> Hard Skills
                </h4>
                <div className="flex gap-4" style={{ flexWrap: 'wrap' }}>
                  {['Excel', 'SQL', 'Node.js', 'React.js', 'Python', 'Data Analysis'].map(skill => (
                    <span key={skill} className="badge">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="glass" style={{ padding: '1.5rem', borderRadius: '16px' }}>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--accent-color)' }}>🤝</span> Soft Skills
                </h4>
                <div className="flex gap-4" style={{ flexWrap: 'wrap' }}>
                  {['Communication', 'Teamwork', 'Problem Solving', 'Adaptability'].map(skill => (
                    <span key={skill} className="badge">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 className="section-title text-gradient">Pengalaman Kerja</h2>

          <div style={{ paddingLeft: '1rem' }}>

            {/* Exp 1 */}
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="glass" style={{ padding: '2rem', borderRadius: '16px', transition: 'transform 0.3s' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <span style={{ color: 'var(--accent-color)', fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block', letterSpacing: '1px' }}>Jan 2026 - Present</span>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Programmer (Intern)</h3>
                <h4 style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>PT Nurutama Prima Solusi</h4>
                <p style={{ color: '#d1d5db', fontSize: '0.875rem' }}>Mengembangkan dan memelihara sistem HRIS berbasis web menggunakan Node.js dan SQL. Berkolaborasi dengan tim untuk meningkatkan performa sistem dan memperbaiki bug.</p>
              </div>
            </div>

            {/* Exp 2 */}
            <div className="timeline-item">
              <div className="timeline-dot-outline"></div>
              <div className="glass" style={{ padding: '2rem', borderRadius: '16px', transition: 'transform 0.3s' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block', letterSpacing: '1px' }}>Aug 2025 - Jan 2026</span>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Data Analyst (Intern)</h3>
                <h4 style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Tim Kajian Universitas Budi Luhur</h4>
                <p style={{ color: '#d1d5db', fontSize: '0.875rem' }}>Menganalisis dataset dari BPS untuk berbagai kajian akademis. Membersihkan, memproses, dan memvisualisasikan data menggunakan Python dan tools analitik lainnya.</p>
              </div>
            </div>

            {/* Exp 3 */}
            <div className="timeline-item">
              <div className="timeline-dot-outline"></div>
              <div className="glass" style={{ padding: '2rem', borderRadius: '16px', transition: 'transform 0.3s' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block', letterSpacing: '1px' }}>Mar 2024 - Apr 2024</span>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Programmer (Intern)</h3>
                <h4 style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Titik Bar Coffee</h4>
                <p style={{ color: '#d1d5db', fontSize: '0.875rem' }}>Merancang dan mengimplementasikan prototipe Smart Trash Bin berbasis IoT untuk meningkatkan efisiensi manajemen limbah di area kafe.</p>
              </div>
            </div>

            {/* Exp 4 */}
            <div className="timeline-item" style={{ borderLeftColor: 'transparent' }}>
              <div className="timeline-dot-outline"></div>
              <div className="glass" style={{ padding: '2rem', borderRadius: '16px', transition: 'transform 0.3s' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block', letterSpacing: '1px' }}>Mar 2018 - Mei 2018</span>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Data Entry (Intern)</h3>
                <h4 style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>PT Plaskita Indonesia</h4>
                <p style={{ color: '#d1d5db', fontSize: '0.875rem' }}>Bertanggung jawab atas input data produksi dan inventaris ke dalam sistem perusahaan dengan tingkat akurasi tinggi dan ketepatan waktu.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </>
  )
}

export default Home
