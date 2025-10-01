import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Code, Smartphone } from 'lucide-react';

const Home = () => {
  return (
    <div>
      {/* Marquee */}
      <div className="marquee-container">
        <div className="marquee-content">
          <span className="marquee-text">🚀 Selamat datang di TeknikInformatikaID | Jasa Pembuatan Website, Aplikasi, dan Android Terpercaya!</span>
          <span className="marquee-text">🚀 Selamat datang di TeknikInformatikaID | Jasa Pembuatan Website, Aplikasi, dan Android Terpercaya!</span>
          <span className="marquee-text">🚀 Selamat datang di TeknikInformatikaID | Jasa Pembuatan Website, Aplikasi, dan Android Terpercaya!</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Wujudkan Website & Aplikasi Impian Anda</h1>
          <p className="subtitle">Solusi Digital Profesional untuk Bisnis Modern</p>
          <p>
            Kami adalah tim developer profesional yang siap membantu Anda membangun website, 
            aplikasi web, dan aplikasi Android dengan teknologi terkini dan desain yang menarik.
          </p>
          <div className="hero-buttons">
            <Link to="/order" className="hero-cta-primary">
              <Rocket size={20} />
              Mulai Proyek Sekarang
            </Link>
            <Link to="/portfolio" className="hero-cta-secondary">
              <Code size={20} />
              Lihat Portfolio Kami
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section">
        <div className="section-header">
          <h2>Kenapa Memilih Kami?</h2>
          <p>Layanan terbaik dengan harga yang kompetitif dan hasil yang memuaskan</p>
        </div>

        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">
              <Code size={32} color="white" />
            </div>
            <h3>Kualitas Terjamin</h3>
            <p>Setiap proyek dikerjakan dengan standar kualitas tinggi menggunakan teknologi terkini dan best practices dalam pengembangan software.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <Rocket size={32} color="white" />
            </div>
            <h3>Pengerjaan Cepat</h3>
            <p>Tim kami berpengalaman dan efisien dalam mengerjakan proyek, sehingga website atau aplikasi Anda dapat segera diluncurkan.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <Smartphone size={32} color="white" />
            </div>
            <h3>Responsive Design</h3>
            <p>Semua website yang kami buat dijamin tampil sempurna di berbagai perangkat, mulai dari desktop, tablet, hingga smartphone.</p>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <Link to="/services" className="hero-cta-primary">
            Lihat Semua Layanan
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;