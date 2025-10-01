import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

const Order = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    serviceType: '',
    budget: '',
    notes: '',
    file: null
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      file: e.target.files[0]
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Validasi form
    if (!formData.name || !formData.email || !formData.whatsapp || !formData.serviceType) {
      alert('Mohon lengkapi semua field yang wajib diisi!');
      setIsLoading(false);
      return;
    }

    // Validasi email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Format email tidak valid!');
      setIsLoading(false);
      return;
    }

    // Simulasi pengiriman (dalam production, ini akan mengirim ke backend)
    setTimeout(() => {
      // Kirim ke WhatsApp
      const message = `*ORDER BARU - TeknikInformatikaID*%0A%0A` +
        `Nama: ${formData.name}%0A` +
        `Email: ${formData.email}%0A` +
        `WhatsApp: ${formData.whatsapp}%0A` +
        `Jenis Layanan: ${formData.serviceType}%0A` +
        `Budget: ${formData.budget}%0A` +
        `Catatan: ${formData.notes || 'Tidak ada'}`;

      const whatsappURL = `https://api.whatsapp.com/send/?phone=6289509789282&text=${message}&type=phone_number&app_absent=0`;
      
      // Buka WhatsApp di tab baru
      window.open(whatsappURL, '_blank');

      setIsLoading(false);
      setIsSubmitted(true);

      // Reset form setelah 3 detik
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          whatsapp: '',
          serviceType: '',
          budget: '',
          notes: '',
          file: null
        });
        setIsSubmitted(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section className="section">
      <div className="section-header">
        <h2>Order Sekarang</h2>
        <p>Isi form di bawah ini untuk memulai proyek Anda bersama kami</p>
      </div>

      <div className="order-form-container">
        {isSubmitted && (
          <div className="alert alert-success">
            <CheckCircle size={24} />
            <span>
              Terima kasih! Pesanan Anda telah dikirim. Tim kami akan segera menghubungi Anda melalui WhatsApp.
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Nama Lengkap *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Masukkan nama lengkap Anda"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="contoh@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="whatsapp">Nomor WhatsApp *</label>
            <input
              type="tel"
              id="whatsapp"
              name="whatsapp"
              value={formData.whatsapp}
              onChange={handleChange}
              placeholder="08xxxxxxxxxx"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="serviceType">Jenis Website/Aplikasi *</label>
            <select
              id="serviceType"
              name="serviceType"
              value={formData.serviceType}
              onChange={handleChange}
              required
            >
              <option value="">-- Pilih Jenis Layanan --</option>
              <option value="Website Company Profile">Website Company Profile</option>
              <option value="Website Toko Online (E-Commerce)">Website Toko Online (E-Commerce)</option>
              <option value="Website Portfolio Personal">Website Portfolio Personal</option>
              <option value="Website Sekolah / Kampus">Website Sekolah / Kampus</option>
              <option value="Aplikasi Web Dashboard (CRUD, ERP, POS)">Aplikasi Web Dashboard (CRUD, ERP, POS)</option>
              <option value="Aplikasi Android Sederhana">Aplikasi Android Sederhana</option>
              <option value="Blog / Berita Online">Blog / Berita Online</option>
              <option value="Marketplace Sederhana">Marketplace Sederhana</option>
              <option value="Landing Page Event / Produk">Landing Page Event / Produk</option>
              <option value="Sistem Informasi (Keuangan, Gaji, Karyawan)">Sistem Informasi (Keuangan, Gaji, Karyawan)</option>
              <option value="Custom / Lainnya">Custom / Lainnya</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="budget">Budget (Opsional)</label>
            <select
              id="budget"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
            >
              <option value="">-- Pilih Range Budget --</option>
              <option value="< Rp 1.000.000">{"< Rp 1.000.000"}</option>
              <option value="Rp 1.000.000 - Rp 3.000.000">Rp 1.000.000 - Rp 3.000.000</option>
              <option value="Rp 3.000.000 - Rp 5.000.000">Rp 3.000.000 - Rp 5.000.000</option>
              <option value="Rp 5.000.000 - Rp 10.000.000">Rp 5.000.000 - Rp 10.000.000</option>
              <option value="> Rp 10.000.000">{"> Rp 10.000.000"}</option>
              <option value="Negosiasi">Negosiasi</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="notes">Catatan Tambahan</label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Jelaskan detail proyek, fitur yang diinginkan, referensi website, atau informasi lain yang perlu kami ketahui..."
              rows="6"
            ></textarea>
          </div>

          <div className="form-group">
            <label htmlFor="file">Upload File (Opsional)</label>
            <input
              type="file"
              id="file"
              name="file"
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.zip"
            />
            <small style={{ color: 'var(--text-secondary)', fontSize: '13px', display: 'block', marginTop: '8px' }}>
              Format yang diterima: PDF, DOC, DOCX, JPG, PNG, ZIP (Max 10MB)
            </small>
          </div>

          <button type="submit" className="submit-btn" disabled={isLoading}>
            {isLoading ? (
              <>
                <span className="loading"></span>
                Mengirim...
              </>
            ) : (
              <>
                <Send size={20} />
                Kirim Pesanan
              </>
            )}
          </button>
        </form>

        <div style={{ marginTop: '40px', textAlign: 'center', padding: '30px', background: 'var(--dark-bg)', borderRadius: '15px' }}>
          <h3 style={{ fontSize: '22px', marginBottom: '15px', color: 'var(--primary-color)' }}>
            Atau Hubungi Langsung Via WhatsApp
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
            Untuk konsultasi lebih cepat, Anda bisa langsung chat dengan tim kami
          </p>
          <a 
            href="https://api.whatsapp.com/send/?phone=6289509789282&text=Halo%20TeknikInformatikaID,%20saya%20ingin%20konsultasi%20tentang%20pembuatan%20website/aplikasi&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-cta-primary"
          >
            Chat WhatsApp Sekarang
          </a>
        </div>
      </div>
    </section>
  );
};

export default Order;