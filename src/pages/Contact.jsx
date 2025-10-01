import React from 'react';
import { MessageCircle, Instagram, Mail, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <section className="section">
      <div className="section-header">
        <h2>Hubungi Kami</h2>
        <p>Kami siap membantu mewujudkan proyek digital Anda</p>
      </div>

      <div className="contact-grid">
        <div className="contact-card">
          <div className="contact-icon">
            <MessageCircle size={32} color="white" />
          </div>
          <h3>WhatsApp</h3>
          <p>Hubungi kami langsung via WhatsApp untuk respon cepat</p>
          <a 
            href="https://api.whatsapp.com/send/?phone=6289509789282&text=Halo%20TeknikInformatikaID,%20saya%20ingin%20konsultasi&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat Sekarang →
          </a>
        </div>

        <div className="contact-card">
          <div className="contact-icon">
            <Instagram size={32} color="white" />
          </div>
          <h3>Instagram</h3>
          <p>Follow Instagram kami untuk update terbaru dan portfolio</p>
          <a 
            href="https://www.instagram.com/teknikinformatikaid?utm_source=ig_web_button_share_sheet&igsh=d2E5ajhub3BqcDdy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Follow Instagram →
          </a>
        </div>

        <div className="contact-card">
          <div className="contact-icon">
            <Mail size={32} color="white" />
          </div>
          <h3>Email</h3>
          <p>Kirim email untuk pertanyaan detail atau kerjasama</p>
          <a href="mailto:jasampembuatanwebsite@gmail.com">
            Kirim Email →
          </a>
        </div>

        <div className="contact-card">
          <div className="contact-icon">
            <MapPin size={32} color="white" />
          </div>
          <h3>Lokasi</h3>
          <p>PematangSiantar, Sumatera Utara, Indonesia</p>
          <a 
            href="https://maps.app.goo.gl/XLJgdYXngJJpF8Kc7"
            target="_blank"
            rel="noopener noreferrer"
          >
            Lihat di Maps →
          </a>
        </div>
      </div>

      <div className="section-header" style={{ marginTop: '80px' }}>
        <h2>Lokasi Kami</h2>
        <p>Temukan kami di peta untuk kunjungan langsung</p>
      </div>

      <div className="map-container">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3986.2686845962373!2d99.05891731475394!3d2.9642668977163947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30315b85e7bb13e9%3A0x7b5e4c8d8e6f4c5a!2sJl.%20Tarutung%2C%20Pematangsiantar%2C%20Sumatera%20Utara!5e0!3m2!1sid!2sid!4v1234567890"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Lokasi TeknikInformatikaID di Medan"
        ></iframe>
      </div>

      <div style={{ textAlign: 'center', marginTop: '60px', padding: '40px', background: 'var(--light-bg)', borderRadius: '20px' }}>
        <h3 style={{ fontSize: '32px', marginBottom: '20px' }}>Siap Memulai Proyek?</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '18px', maxWidth: '700px', margin: '0 auto 30px' }}>
          Jangan ragu untuk menghubungi kami. Tim kami siap memberikan konsultasi gratis dan solusi terbaik untuk kebutuhan digital Anda.
        </p>
        <a href="/order" className="hero-cta-primary">
          Order Sekarang
        </a>
      </div>
    </section>
  );
};

export default Contact;