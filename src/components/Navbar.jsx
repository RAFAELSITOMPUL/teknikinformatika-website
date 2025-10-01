import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo + Brand */}
        <Link to="/" className="navbar-brand-wrapper">
          <img src="/Teknik_informatika.jpg" alt="TeknikInformatikaID" className="navbar-logo-img" />
          <span className="navbar-brand-text">TeknikInformatikaID</span>
        </Link>

        {/* Menu Navigation */}
        <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <li><Link to="/" className={isActive('/')} onClick={() => setIsMenuOpen(false)}>Home</Link></li>
          <li><Link to="/services" className={isActive('/services')} onClick={() => setIsMenuOpen(false)}>Services</Link></li>
          <li><Link to="/portfolio" className={isActive('/portfolio')} onClick={() => setIsMenuOpen(false)}>Portfolio</Link></li>
          <li><Link to="/faq" className={isActive('/faq')} onClick={() => setIsMenuOpen(false)}>FAQ</Link></li>
          <li><Link to="/order" className={isActive('/order')} onClick={() => setIsMenuOpen(false)}>Order</Link></li>
          <li><Link to="/contact" className={isActive('/contact')} onClick={() => setIsMenuOpen(false)}>Contact</Link></li>
          <li><Link to="/about" className={isActive('/about')} onClick={() => setIsMenuOpen(false)}>About</Link></li>
        </ul>

        {/* Right Side: Search + CTA */}
        <div className="navbar-right">
          <button className="navbar-search-btn" onClick={toggleSearch} aria-label="Search">
            <Search size={20} />
          </button>
          
          <Link to="/order" className="navbar-cta">Pesan Sekarang</Link>

          <button className="navbar-toggle" onClick={toggleMenu} aria-label="Toggle Menu">
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Search Popup */}
      {isSearchOpen && (
        <div className="search-popup">
          <div className="search-popup-content">
            <input 
              type="text" 
              placeholder="Cari layanan, portfolio, atau informasi..." 
              className="search-input"
              autoFocus
            />
            <button className="search-close-btn" onClick={toggleSearch}>
              <X size={24} />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;