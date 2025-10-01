import React from 'react';
import { Target, Eye, Award, Users, Clock, Shield } from 'lucide-react';

const About = () => {
  return (
    <section className="section">
      <div className="about-content">
        <div className="about-hero">
          <h2>Tentang TeknikInformatikaID</h2>
          <p>
            TeknikInformatikaID adalah penyedia jasa pembuatan website, aplikasi web, dan aplikasi Android 
            yang berpengalaman dan terpercaya. Kami berkomitmen untuk memberikan solusi digital terbaik 
            dengan mengutamakan kualitas, inovasi, dan kepuasan klien.
          </p>
          <p style={{ marginTop: '20px' }}>
            Dengan tim developer profesional dan berpengalaman, kami telah menangani berbagai proyek 
            dari berbagai industri, mulai dari startup hingga perusahaan besar. Kami selalu mengikuti 
            perkembangan teknologi terkini untuk memastikan solusi yang kami berikan selalu up-to-date 
            dan berkualitas tinggi.
          </p>
        </div>

        <div className="section-header" style={{ marginTop: '80px' }}>
          <h2>Visi & Misi</h2>
        </div>

        <div className="about-values">
          <div className="value-card">
            <div className="value-icon">
              <Eye size={32} color="white" />
            </div>
            <h3>Visi Kami</h3>
            <p>
              Menjadi penyedia solusi digital terdepan di Indonesia yang dikenal dengan kualitas, 
              inovasi, dan profesionalisme dalam setiap proyek yang kami kerjakan.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">
              <Target size={32} color="white" />
            </div>
            <h3>Misi Kami</h3>
            <p>
              Memberikan solusi digital berkualitas tinggi yang membantu bisnis klien berkembang 
              dan mencapai tujuan mereka melalui teknologi yang tepat guna.
            </p>
          </div>
        </div>

        <div className="section-header" style={{ marginTop: '80px' }}>
          <h2>Keunggulan Kami</h2>
          <p>Mengapa ribuan klien mempercayai kami untuk proyek digital mereka</p>
        </div>

        <div className="about-values">
          <div className="value-card">
            <div className="value-icon">
              <Award size={32} color="white" />
            </div>
            <h3>Kualitas Terjamin</h3>
            <p>
              Setiap proyek dikerjakan dengan standar kualitas tinggi menggunakan best practices 
              dan teknologi terkini untuk hasil yang optimal dan profesional.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">
              <Users size={32} color="white" />
            </div>
            <h3>Tim Profesional</h3>
            <p>
              Didukung oleh tim developer, designer, dan project manager berpengalaman yang 
              siap membantu mewujudkan visi digital Anda dengan sempurna.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">
              <Clock size={32} color="white" />
            </div>
            <h3>Pengerjaan Cepat</h3>
            <p>
              Kami memahami pentingnya waktu dalam bisnis. Tim kami bekerja efisien untuk 
              menyelesaikan proyek tepat waktu tanpa mengorbankan kualitas.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">
              <Shield size={32} color="white" />
            </div>
            <h3>Garansi & Support</h3>
            <p>
              Kami memberikan garansi perbaikan bug dan support teknis untuk memastikan 
              website/aplikasi Anda selalu berjalan lancar dan optimal.
            </p>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '80px', padding: '50px', background: 'var(--light-bg)', borderRadius: '25px' }}>
          <h2 style={{ fontSize: '36px', marginBottom: '20px', background: 'var(--gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Mari Bersama Wujudkan Proyek Digital Anda
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '18px', marginBottom: '35px', maxWidth: '800px', margin: '0 auto 35px', lineHeight: '1.8' }}>
            Dengan pengalaman bertahun-tahun dan ratusan proyek yang telah diselesaikan dengan sukses, 
            kami siap menjadi partner terpercaya untuk mengembangkan bisnis digital Anda. Hubungi kami 
            sekarang dan dapatkan konsultasi gratis!
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/order" className="hero-cta-primary">
              Mulai Proyek Sekarang
            </a>
            <a href="/contact" className="hero-cta-secondary">
              Konsultasi Gratis
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;