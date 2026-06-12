function Contact() {
  const whatsappNumber = "62895365237842";
  const whatsappMessage = "Halo Ahmad Arga, saya tertarik dengan profil Anda dan ingin berdiskusi lebih lanjut.";

  const handleWhatsApp = () => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="contact" className="section" style={{ position: 'relative' }}>
      <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
        <h2 className="section-title text-gradient" style={{ marginBottom: '1.5rem' }}>Mari Bekerja Sama</h2>
        <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', marginBottom: '3rem' }}>
          Saya selalu terbuka untuk peluang baru dan diskusi menarik seputar teknologi, analisis data, atau proyek pengembangan web. Jangan ragu untuk menyapa!
        </p>
        
        <div className="glass" style={{ padding: '3rem', borderRadius: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>
            👋
          </div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Mulai Percakapan</h3>
          <button 
            onClick={handleWhatsApp}
            className="btn-primary"
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 2.5rem', fontSize: '1.1rem' }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
            Hubungi via WhatsApp
          </button>
          
          <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem' }}>
            <a href="mailto:hello@example.com" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s', fontWeight: 500 }} onMouseOver={e => e.target.style.color = 'var(--accent-color)'} onMouseOut={e => e.target.style.color = 'var(--text-secondary)'}>Email</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s', fontWeight: 500 }} onMouseOver={e => e.target.style.color = 'var(--accent-color)'} onMouseOut={e => e.target.style.color = 'var(--text-secondary)'}>LinkedIn</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s', fontWeight: 500 }} onMouseOver={e => e.target.style.color = 'var(--accent-color)'} onMouseOut={e => e.target.style.color = 'var(--text-secondary)'}>GitHub</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
