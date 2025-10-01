import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "Berapa lama waktu pengerjaan website?",
      answer: "Waktu pengerjaan bervariasi tergantung kompleksitas proyek. Website sederhana (company profile) biasanya 7-14 hari, sedangkan website e-commerce atau aplikasi kompleks bisa memakan waktu 3-8 minggu. Kami akan memberikan estimasi waktu yang jelas setelah memahami kebutuhan Anda."
    },
    {
      question: "Apakah bisa custom desain sesuai keinginan?",
      answer: "Tentu saja! Kami sangat terbuka dengan custom desain. Anda bisa memberikan referensi desain, color palette, atau konsep yang Anda inginkan. Tim designer kami akan membantu mewujudkan visi Anda menjadi kenyataan dengan desain yang menarik dan profesional."
    },
    {
      question: "Apakah bisa request fitur tambahan diluar paket yang ditawarkan?",
      answer: "Ya, kami menerima request fitur custom. Setelah Anda menyampaikan kebutuhan fitur tambahan, kami akan melakukan analisis dan memberikan estimasi biaya serta waktu pengerjaan tambahan. Fleksibilitas adalah prioritas kami untuk memenuhi kebutuhan klien."
    },
    {
      question: "Apakah harga bisa dinegosiasikan?",
      answer: "Harga yang kami tawarkan sudah sangat kompetitif dan sesuai dengan kualitas yang diberikan. Namun, kami tetap terbuka untuk diskusi mengenai budget, terutama untuk proyek dengan skala besar atau kerjasama jangka panjang. Hubungi kami untuk konsultasi lebih lanjut."
    },
    {
      question: "Apakah sudah termasuk domain dan hosting?",
      answer: "Untuk paket standar, domain dan hosting biasanya tidak termasuk dalam harga. Namun, kami dapat membantu Anda dalam proses pembelian dan konfigurasi domain serta hosting dengan harga yang terjangkau. Kami juga bisa memberikan rekomendasi provider hosting terbaik."
    },
    {
      question: "Apakah bisa dibuatkan aplikasi Android dari website yang sudah ada?",
      answer: "Ya, kami bisa mengkonversi website Anda menjadi aplikasi Android menggunakan teknologi WebView atau Progressive Web App (PWA). Untuk pengalaman yang lebih native, kami juga bisa membuat aplikasi Android native dengan integrasi API dari website Anda."
    },
    {
      question: "Bagaimana sistem pembayarannya?",
      answer: "Kami menerapkan sistem pembayaran bertahap untuk kenyamanan kedua belah pihak: 1) DP 50% di awal setelah deal, 2) Pelunasan 50% setelah proyek selesai dan Anda puas dengan hasilnya. Pembayaran bisa melalui transfer bank, e-wallet, atau metode lain yang disepakati."
    },
    {
      question: "Apakah ada garansi perbaikan jika ada bug atau error?",
      answer: "Ya, kami memberikan garansi perbaikan bug dan error selama 30 hari setelah proyek selesai tanpa biaya tambahan. Untuk garansi lebih lama atau maintenance rutin, kami juga menyediakan paket maintenance bulanan dengan harga spesial."
    },
    {
      question: "Apakah bisa maintenance atau update website secara berkala?",
      answer: "Tentu! Kami menyediakan layanan maintenance dan update berkala untuk memastikan website Anda selalu up-to-date, aman, dan berjalan optimal. Paket maintenance meliputi update konten, security patch, backup rutin, dan monitoring performa website."
    },
    {
      question: "Bagaimana cara order dengan cepat?",
      answer: "Sangat mudah! Anda bisa mengisi form order di halaman Order, atau langsung hubungi kami melalui WhatsApp untuk konsultasi gratis. Tim kami siap merespons dengan cepat dan memberikan solusi terbaik untuk kebutuhan digital Anda."
    },
    {
      question: "Apakah website yang dibuat sudah SEO friendly?",
      answer: "Ya, semua website yang kami buat sudah menerapkan best practice SEO on-page seperti struktur HTML yang semantik, meta tags, optimasi gambar, responsive design, dan loading speed yang cepat untuk meningkatkan ranking di mesin pencari."
    },
    {
      question: "Apakah saya mendapatkan source code dari proyek yang dikerjakan?",
      answer: "Ya, setelah pelunasan penuh, Anda akan mendapatkan full source code dan dokumentasi proyek. Anda memiliki hak penuh atas source code tersebut untuk pengembangan lebih lanjut atau modifikasi sesuai kebutuhan bisnis Anda."
    },
    {
      question: "Apakah bisa integrasi dengan sistem yang sudah ada?",
      answer: "Tentu bisa! Kami berpengalaman dalam melakukan integrasi dengan berbagai sistem existing seperti API payment gateway, sistem ERP, CRM, atau database yang sudah berjalan. Tim kami akan melakukan analisis terlebih dahulu untuk memastikan integrasi berjalan lancar."
    },
    {
      question: "Teknologi apa saja yang digunakan dalam development?",
      answer: "Kami menggunakan teknologi modern dan terkini seperti React.js, Vue.js, Node.js, Laravel, PHP, MySQL, MongoDB, dan framework lainnya sesuai kebutuhan proyek. Pemilihan teknologi disesuaikan dengan skalabilitas, performa, dan budget proyek Anda."
    },
    {
      question: "Apakah ada training atau dokumentasi penggunaan website/aplikasi?",
      answer: "Ya, kami menyediakan dokumentasi lengkap dan training penggunaan sistem untuk admin. Training bisa dilakukan secara online atau offline sesuai kesepakatan. Kami memastikan Anda bisa mengoperasikan website/aplikasi dengan mudah dan mandiri."
    }
  ];

  return (
    <section className="section">
      <div className="section-header">
        <h2>Frequently Asked Questions</h2>
        <p>Temukan jawaban atas pertanyaan yang sering diajukan seputar layanan kami</p>
      </div>

      <div className="faq-container">
        {faqs.map((faq, index) => (
          <div 
            className={`faq-item ${activeIndex === index ? 'active' : ''}`} 
            key={index}
          >
            <button 
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              <span>{faq.question}</span>
              <ChevronDown className="faq-icon" size={24} />
            </button>
            <div className="faq-answer">
              <p>{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '60px' }}>
        <h3 style={{ fontSize: '28px', marginBottom: '20px' }}>Masih punya pertanyaan lain?</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '18px' }}>
          Jangan ragu untuk menghubungi kami. Tim kami siap membantu menjawab semua pertanyaan Anda.
        </p>
        <a href="/contact" className="hero-cta-primary">
          Hubungi Kami
        </a>
      </div>
    </section>
  );
};

export default FAQ;