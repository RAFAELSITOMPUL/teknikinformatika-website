import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Globe, 
  ShoppingCart, 
  User, 
  GraduationCap, 
  LayoutDashboard,
  Smartphone,
  FileText,
  Store,
  Megaphone,
  DollarSign,
  ArrowRight
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Globe size={32} color="white" />,
      title: "Website Company Profile",
      description: "Website profesional untuk menampilkan profil perusahaan, visi misi, layanan, dan portfolio bisnis Anda dengan desain modern dan elegan.",
    },
    {
      icon: <ShoppingCart size={32} color="white" />,
      title: "Website Toko Online (E-Commerce)",
      description: "Platform e-commerce lengkap dengan sistem pembayaran, manajemen produk, keranjang belanja, dan dashboard admin yang powerful.",
    },
    {
      icon: <User size={32} color="white" />,
      title: "Website Portfolio Personal",
      description: "Showcase karya dan prestasi Anda dengan website portfolio yang menarik dan profesional untuk meningkatkan personal branding.",
    },
    {
      icon: <GraduationCap size={32} color="white" />,
      title: "Website Sekolah / Kampus",
      description: "Sistem informasi akademik lengkap dengan fitur berita, galeri, profil guru/dosen, jadwal, dan sistem manajemen data siswa/mahasiswa.",
    },
    {
      icon: <LayoutDashboard size={32} color="white" />,
      title: "Aplikasi Web Dashboard (CRUD, ERP, POS)",
      description: "Aplikasi web untuk manajemen data bisnis seperti CRUD, sistem ERP, Point of Sale (POS), inventory, dan sistem informasi lainnya.",
    },
    {
      icon: <Smartphone size={32} color="white" />,
      title: "Aplikasi Android Sederhana",
      description: "Aplikasi mobile Android native dengan UI/UX yang user-friendly untuk berbagai kebutuhan bisnis dan personal Anda.",
    },
    {
      icon: <FileText size={32} color="white" />,
      title: "Blog / Berita Online",
      description: "Platform blog atau portal berita dengan CMS yang mudah digunakan, sistem kategori, komentar, dan optimasi SEO untuk konten Anda.",
    },
    {
      icon: <Store size={32} color="white" />,
      title: "Marketplace Sederhana",
      description: "Platform marketplace multi-vendor dengan fitur registrasi penjual, manajemen produk, sistem rating, dan transaksi yang aman.",
    },
    {
      icon: <Megaphone size={32} color="white" />,
      title: "Landing Page Event / Produk",
      description: "Landing page yang menarik dan konversi tinggi untuk promosi event, peluncuran produk, atau campaign marketing Anda.",
    },
    {
      icon: <DollarSign size={32} color="white" />,
      title: "Sistem Informasi (Keuangan, Gaji, Karyawan)",
      description: "Aplikasi sistem informasi untuk mengelola data keuangan, penggajian, absensi karyawan, dan manajemen SDM perusahaan Anda.",
    },
  ];

  return (
    <section className="section">
      <div className="section-header">
        <h2>Layanan Kami</h2>
        <p>Berbagai solusi digital profesional untuk kebutuhan bisnis dan personal Anda</p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">
              {service.icon}
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <Link to="/order" className="order-btn">
              Order Sekarang <ArrowRight size={16} />
            </Link>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '60px' }}>
        <h3 style={{ fontSize: '28px', marginBottom: '20px' }}>Tidak menemukan layanan yang Anda cari?</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '18px' }}>
          Konsultasikan kebutuhan Anda dengan tim kami. Kami siap memberikan solusi custom sesuai dengan kebutuhan bisnis Anda.
        </p>
        <Link to="/contact" className="hero-cta-primary">
          Hubungi Kami Sekarang
        </Link>
      </div>
    </section>
  );
};

export default Services;