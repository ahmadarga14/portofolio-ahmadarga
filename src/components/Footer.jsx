function Footer() {
  return (
    <footer style={{ 
      padding: '2rem 0', 
      borderTop: '1px solid var(--glass-border)', 
      textAlign: 'center',
      marginTop: 'auto'
    }}>
      <div className="container">
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          &copy; {new Date().getFullYear()} Ahmad Aulia Dhaksina Arga. All rights reserved. Built with React & Custom CSS.
        </p>
      </div>
    </footer>
  )
}

export default Footer
