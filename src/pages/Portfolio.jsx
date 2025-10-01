import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const Portfolio = () => {
  const portfolios = [
    {
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
      title: "Tailwind CSS Landing Page",
      description: "Landing page modern menggunakan Tailwind CSS dengan desain responsive dan animasi yang smooth.",
      technologies: ["HTML", "Tailwind CSS", "JavaScript"],
      github: "https://github.com/RAFAELSITOMPUL/tailwindcss-landing-page",
      demo: "https://tailwindcss-landing-page-gilt.vercel.app"
    },
    {
      image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=500&h=300&fit=crop",
      title: "Katalog Produk Indonesia",
      description: "Website katalog produk lokal Indonesia dengan fitur pencarian, filter kategori, dan detail produk yang lengkap.",
      technologies: ["React", "Node.js", "MongoDB"],
      github: "https://github.com/RAFAELSITOMPUL/katalog_produk_indonesia.git",
      demo: "#"
    },
    {
      image: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=500&h=300&fit=crop",
      title: "Aplikasi Kasir Makanan",
      description: "Sistem Point of Sale (POS) untuk restoran dan warung makan dengan fitur manajemen menu, transaksi, dan laporan penjualan.",
      technologies: ["PHP", "Laravel", "MySQL", "Bootstrap"],
      github: "https://github.com/RAFAELSITOMPUL/aplikasi_kasir_makanan.git",
      demo: "#"
    },
    {
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop",
      title: "Website Company Profile",
      description: "Website company profile profesional untuk perusahaan teknologi dengan tampilan modern dan informasi lengkap.",
      technologies: ["React", "Tailwind CSS", "Vite"],
      github: "#",
      demo: "#"
    },
    {
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&h=300&fit=crop",
      title: "E-Commerce Fashion",
      description: "Platform belanja online untuk produk fashion dengan sistem keranjang, wishlist, dan checkout yang user-friendly.",
      technologies: ["React", "Redux", "Node.js", "Stripe"],
      github: "#",
      demo: "#"
    },
    {
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&h=300&fit=crop",
      title: "Sistem Informasi Akademik",
      description: "Aplikasi manajemen data siswa, nilai, jadwal, dan absensi untuk sekolah dengan dashboard yang informatif.",
      technologies: ["Laravel", "MySQL", "Bootstrap", "Chart.js"],
      github: "https://github.com/RAFAELSITOMPUL/Sma-Bintang-timur.git",
      demo: "#"
    }
  ];

  return (
    <section className="section">
      <div className="section-header">
        <h2>Portfolio Kami</h2>
        <p>Lihat berbagai proyek yang telah kami kerjakan dengan hasil yang memuaskan</p>
      </div>

      <div className="portfolio-grid">
        {portfolios.map((portfolio, index) => (
          <div className="portfolio-card" key={index}>
            <img 
              src={portfolio.image} 
              alt={portfolio.title}
              className="portfolio-image"
            />
            <div className="portfolio-content">
              <h3>{portfolio.title}</h3>
              <p>{portfolio.description}</p>
              
              <div className="portfolio-tech">
                {portfolio.technologies.map((tech, i) => (
                  <span className="tech-badge" key={i}>{tech}</span>
                ))}
              </div>

              <div className="portfolio-links">
                <a 
                  href={portfolio.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="portfolio-link"
                >
                  <Github size={16} />
                  GitHub
                </a>
                {portfolio.demo !== "#" && (
                  <a 
                    href={portfolio.demo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="portfolio-link"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '60px' }}>
        <h3 style={{ fontSize: '28px', marginBottom: '20px' }}>Tertarik untuk memulai proyek dengan kami?</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '18px' }}>
          Hubungi kami sekarang dan wujudkan website atau aplikasi impian Anda!
        </p>
        <a href="/order" className="hero-cta-primary">
          Mulai Proyek Sekarang
        </a>
      </div>
    </section>
  );
};

export default Portfolio;