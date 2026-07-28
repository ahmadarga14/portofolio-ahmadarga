import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import Contact from "../components/Contact"
import { useEffect, useState } from "react"
import magang1 from "../foto/magang.png"
import magang2 from "../foto/magang2.png"
import magang3 from "../foto/magang3.png"
import hrd1 from "../foto/hrd.png"
import hrd2 from "../foto/hrd1.png"
import hrd3 from "../foto/hrd2.png"
import kkp1 from "../foto/kkp1.jpg"
import kkp2 from "../foto/kkp2.jpg"
import kkp3 from "../foto/kkp3.jpg"
import kkp4 from "../foto/kkp4.jpg"
import "./Home.css"

const programmerDocs = [
  { src: hrd1, title: "Dokumentasi Magang Programmer 1", desc: "Pengembangan dan diskusi fitur sistem HRIS di PT Nurutama Prima Solusi" },
  { src: hrd2, title: "Dokumentasi Magang Programmer 2", desc: "Implementasi serta pengujian modul manajemen HRD dan database SQL" },
  { src: hrd3, title: "Dokumentasi Magang Programmer 3", desc: "Sesi koordinasi dan rekapitulasi pekerjaan bersama tim HRD" },
];

const titikBarDocs = [
  { src: kkp1, title: "Dokumentasi KKP 1", desc: "Observasi awal dan analisis kebutuhan sistem Smart Trash Bin di Titik Bar Coffee" },
  { src: kkp2, title: "Dokumentasi KKP 2", desc: "Perancangan hardware dan pengujian sensor IoT untuk tempat sampah pintar" },
  { src: kkp3, title: "Dokumentasi KKP 3", desc: "Implementasi perangkat lunak dan integrasi sistem IoT di area kafe" },
  { src: kkp4, title: "Dokumentasi KKP 4", desc: "Evaluasi dan serah terima hasil proyek Smart Trash Bin bersama manajemen kafe" },
];

const dataAnalystDocs = [
  { src: magang1, title: "Dokumentasi Magang Data Analyst 1", desc: "Dokumentasi kegiatan Data Analyst (Intern) di PT BANGGAL SENTRAL SULAWESI" },
  { src: magang2, title: "Dokumentasi Magang Data Analyst 2", desc: "Pengolahan dan analisis dataset dari BPS untuk kajian akademis" },
  { src: magang3, title: "Dokumentasi Magang Data Analyst 3", desc: "Presentasi dan verifikasi hasil analisis data bersama tim" },
];

function Home() {
  const [galleryData, setGalleryData] = useState(null);

  const openGallery = (docs, index = 0, title = "") => setGalleryData({ docs, index, title });
  const closeGallery = () => setGalleryData(null);
  const prevPhoto = () => {
    if (!galleryData) return;
    setGalleryData((prev) => ({
      ...prev,
      index: prev.index === 0 ? prev.docs.length - 1 : prev.index - 1,
    }));
  };
  const nextPhoto = () => {
    if (!galleryData) return;
    setGalleryData((prev) => ({
      ...prev,
      index: prev.index === prev.docs.length - 1 ? 0 : prev.index + 1,
    }));
  };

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

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!galleryData) return;
      if (e.key === "Escape") closeGallery();
      if (e.key === "ArrowLeft") prevPhoto();
      if (e.key === "ArrowRight") nextPhoto();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [galleryData]);

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="section hero-section">
        <div className="container hero-container">

          <div className="animate-fade-in hero-text">
            <h2 className="hero-subtitle">
              Data & System Analyst | Operations Support | Business Process Improvement
            </h2>
            <h1 className="hero-title">
              Hi, I'm <br />
              <span className="text-gradient">Ahmad Aulia Dhaksina Arga</span>
            </h1>
            <p className="hero-description">
              Profesional IT yang terbiasa mengolah data dan membangun web development. Saya bersemangat memecahkan masalah kompleks melalui teknologi dan analisis data yang akurat.
            </p>
            <div className="hero-buttons">
              <a href="#experience" className="btn-primary">Lihat Pengalaman</a>
              <a href="#contact" className="btn-secondary">Hubungi Saya</a>
            </div>
          </div>

          <div className="animate-fade-in hero-image-wrapper">
            <div className="profile-container">
              {/* Glow effect behind image */}
              <div className="profile-glow"></div>
              {/* Profile Image */}
              <img
                src="/profile.png"
                alt="Ahmad Arga Profil"
                className="profile-img"
              />
            </div>
          </div>

        </div>
      </section>

      {/* About & Education Section */}
      <section id="about" className="section about-section">
        <div className="container">
          <h2 className="section-title text-gradient">Tentang Saya & Pendidikan</h2>
          <div className="glass about-card">
            <div>
              <h3 className="about-subtitle">Problem Solver & Tech Enthusiast</h3>
              <p className="about-text">
                Saya adalah lulusan Teknik Informatika dengan minat kuat pada Data Analytics dan Software Development. Saya menikmati proses menganalisis masalah bisnis dan menerjemahkannya ke dalam solusi teknis yang efisien.
              </p>
              <div className="edu-box">
                <h4 className="edu-univ">Universitas Budi Luhur</h4>
                <p className="edu-degree">S1 Teknik Informatika (2021 - 2025)</p>
                <div className="edu-thesis-wrapper">
                  <p className="edu-thesis-label">Skripsi:</p>
                  <p className="edu-thesis-title">"Analisis Sentimen Komentar Platform X Menggunakan Algoritma Support Vector Machine (SVM)"</p>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="flex flex-col gap-6">
              <div className="glass skills-card">
                <h4 className="skills-title">
                  Hard Skills
                </h4>
                <div className="skills-badges">
                  {['Excel', 'SQL', 'Node.js', 'React.js', 'Python', 'Data Analysis'].map(skill => (
                    <span key={skill} className="badge">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="glass skills-card">
                <h4 className="skills-title">
                  Soft Skills
                </h4>
                <div className="skills-badges">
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
        <div className="container experience-container">
          <h2 className="section-title text-gradient">Pengalaman Kerja</h2>

          <div className="timeline-wrapper">

            {/* Exp 1 - Programmer Intern with HRD Documentation Gallery */}
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div
                className="glass experience-card"
                onClick={() => openGallery(programmerDocs, 0, "Programmer (Intern)")}
              >
                <span className="experience-date">Jan 2026 - Present</span>
                <h3 className="experience-role">Programmer (Intern)</h3>
                <h4 className="experience-company">PT Nurutama Prima Solusi</h4>
                <p className="experience-desc">Mengembangkan dan memelihara sistem HRIS berbasis web menggunakan Node.js dan SQL. Berkolaborasi dengan tim untuk meningkatkan performa sistem dan memperbaiki bug.</p>

                <button
                  className="doc-badge-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    openGallery(programmerDocs, 0, "Programmer (Intern)");
                  }}
                >
                  Lihat Dokumentasi ({programmerDocs.length} Foto)
                </button>
              </div>
            </div>

            {/* Exp 2 - Data Analyst Intern with Documentation Gallery */}
            <div className="timeline-item">
              <div className="timeline-dot-outline"></div>
              <div
                className="glass experience-card"
                onClick={() => openGallery(dataAnalystDocs, 0, "Data Analyst (Intern)")}
              >
                <span className="experience-date secondary">Sep 2025 - Jun 2026</span>
                <h3 className="experience-role">Data Analyst (Intern)</h3>
                <h4 className="experience-company">PT BANGGAL SENTRAL SULAWESI</h4>
                <p className="experience-desc">Menganalisis dataset dari BPS untuk berbagai kajian akademis. Membersihkan, memproses, dan memvisualisasikan data menggunakan Python dan tools analitik lainnya.</p>

                <button
                  className="doc-badge-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    openGallery(dataAnalystDocs, 0, "Data Analyst (Intern)");
                  }}
                >
                  Lihat Dokumentasi ({dataAnalystDocs.length} Foto)
                </button>
              </div>
            </div>

            {/* Exp 3 - Programmer Intern (Titik Bar Coffee) with Documentation Gallery */}
            <div className="timeline-item">
              <div className="timeline-dot-outline"></div>
              <div
                className="glass experience-card"
                onClick={() => openGallery(titikBarDocs, 0, "Programmer (Intern) - Titik Bar Coffee")}
              >
                <span className="experience-date secondary">Mar 2024 - Apr 2024</span>
                <h3 className="experience-role">Programmer (Intern)</h3>
                <h4 className="experience-company">Titik Bar Coffee</h4>
                <p className="experience-desc">Merancang dan mengimplementasikan prototipe Smart Trash Bin berbasis IoT untuk meningkatkan efisiensi manajemen limbah di area kafe.</p>

                <button
                  className="doc-badge-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    openGallery(titikBarDocs, 0, "Programmer (Intern) - Titik Bar Coffee");
                  }}
                >
                  Lihat Dokumentasi ({titikBarDocs.length} Foto)
                </button>
              </div>
            </div>

            {/* Exp 4 */}
            <div className="timeline-item timeline-item-last">
              <div className="timeline-dot-outline"></div>
              <div className="glass experience-card no-click">
                <span className="experience-date secondary">Mar 2018 - Mei 2018</span>
                <h3 className="experience-role">Data Entry (Intern)</h3>
                <h4 className="experience-company">PT Plaskita Indonesia</h4>
                <p className="experience-desc">Bertanggung jawab atas input data produksi dan inventaris ke dalam sistem perusahaan dengan tingkat akurasi tinggi dan ketepatan waktu.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Contact />
      <Footer />

      {/* Lightbox / Modal Dokumentasi */}
      {galleryData && (
        <div className="modal-overlay" onClick={closeGallery}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">
                Dokumentasi - {galleryData.title} ({galleryData.index + 1}/{galleryData.docs.length})
              </div>
              <button className="modal-close-btn" onClick={closeGallery} aria-label="Close modal">
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-viewer">
                <button className="modal-nav-btn prev" onClick={prevPhoto} aria-label="Previous photo">
                  ‹
                </button>
                <img
                  src={galleryData.docs[galleryData.index].src}
                  alt={galleryData.docs[galleryData.index].title}
                  className="modal-main-img"
                />
                <button className="modal-nav-btn next" onClick={nextPhoto} aria-label="Next photo">
                  ›
                </button>
              </div>

              <p className="modal-caption">
                {galleryData.docs[galleryData.index].desc}
              </p>

              <div className="modal-thumbnails">
                {galleryData.docs.map((doc, idx) => (
                  <img
                    key={idx}
                    src={doc.src}
                    alt={`Thumbnail ${idx + 1}`}
                    className={`modal-thumb ${idx === galleryData.index ? 'active' : ''}`}
                    onClick={() => setGalleryData((prev) => ({ ...prev, index: idx }))}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Home
