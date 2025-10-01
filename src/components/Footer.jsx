import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MessageCircle, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Terima kasih! Email ${email} telah terdaftar untuk newsletter kami.`);
      setEmail('');
    }
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Company Info */}
        <div className="footer-section">
          <h3>TeknikInformatikaID</h3>
          <p>Jasa pembuatan website, aplikasi, dan Android profesional dengan kualitas terbaik dan harga terjangkau.</p>
          <div className="social-links">
            <a 
              href="https://api.whatsapp.com/send/?phone=6289509789282&text&type=phone_number&app_absent=0" 
              className="social-icon"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={22} />
            </a>
            <a 
              href="https://www.instagram.com/teknikinformatikaid?utm_source=ig_web_button_share_sheet&igsh=d2E5ajhub3BqcDdy" 
              className="social-icon"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={22} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/order">Order</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/about">About</Link>
        </div>

        {/* Technologies */}
        <div className="footer-section">
          <h3>Technologies</h3>
          <div className="tech-icons">
            <span className="tech-badge-footer">React.js</span>
            <span className="tech-badge-footer">Node.js</span>
            <span className="tech-badge-footer">Laravel</span>
            <span className="tech-badge-footer">Bootstrap</span>
            <span className="tech-badge-footer">Tailwind CSS</span>
            <span className="tech-badge-footer">MySQL</span>
            <span className="tech-badge-footer">MongoDB</span>
            <span className="tech-badge-footer">Android</span>
          </div>
        </div>

        {/* Newsletter */}
        <div className="footer-section">
          <h3>Newsletter</h3>
          <p>Dapatkan update terbaru dan penawaran spesial langsung ke email Anda.</p>
          <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
            <input 
              type="email" 
              placeholder="Email Anda" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>

        {/* Address & Map */}
        <div className="footer-section">
          <h3>Alamat Kami</h3>
          <p><MapPin size={18} style={{display: 'inline', marginRight: '8px'}} />Jalan Tarutung No. 49, Pematangsiantar, Sumatera Utara</p>
          <div className="footer-map">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3986.2686845962373!2d99.05891731475394!3d2.9642668977163947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30315b85e7bb13e9%3A0x7b5e4c8d8e6f4c5a!2sJl.%20Tarutung%2C%20Pematangsiantar%2C%20Sumatera%20Utara!5e0!3m2!1sid!2sid!4v1234567890"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi TeknikInformatikaID - Jalan Tarutung No. 49, Pematangsiantar"
            ></iframe>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 TeknikInformatikaID. All Rights Reserved.</p>
        <p>Dibuat dengan <span style={{color: '#ef4444'}}>❤️</span> menggunakan <a href="https://vitejs.dev/" target="_blank" rel="noopener noreferrer">Vite</a> + <a href="https://react.dev/" target="_blank" rel="noopener noreferrer">React</a></p>
      </div>
    </footer>
  );
};

export default Footer;