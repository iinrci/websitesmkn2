/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Menu, 
  X, 
  ChevronRight, 
  BookOpen, 
  Users, 
  Award, 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Instagram, 
  Twitter,
  Cpu,
  FlaskConical,
  Utensils,
  Scissors,
  Sparkles,
  ArrowRight,
  GraduationCap,
  Calendar,
  ExternalLink,
  History,
  Target,
  CheckCircle,
  Building2,
  Library,
  Coffee,
  Dribbble,
  Music
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const departments = [
  {
    id: 'tjkt',
    name: 'TJKT',
    fullName: 'Teknik Jaringan Komputer dan Telekomunikasi',
    description: 'Mempelajari instalasi jaringan, administrasi server, dan teknologi telekomunikasi modern.',
    icon: Cpu,
    color: 'bg-blue-500',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'kimia',
    name: 'Kimia',
    fullName: 'Kimia Industri & Analisis',
    description: 'Fokus pada proses kimia industri, analisis laboratorium, dan pengendalian mutu produk.',
    icon: FlaskConical,
    color: 'bg-emerald-500',
    image: 'https://images.unsplash.com/photo-1532187875605-1ef6c237ddc4?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'kuliner',
    name: 'Kuliner',
    fullName: 'Tata Boga / Kuliner',
    description: 'Mengembangkan keahlian memasak profesional, manajemen restoran, dan seni penyajian makanan.',
    icon: Utensils,
    color: 'bg-orange-500',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'busana',
    name: 'Busana',
    fullName: 'Desain dan Produksi Busana',
    description: 'Mempelajari desain fashion, pola pakaian, teknik menjahit, dan bisnis mode.',
    icon: Scissors,
    color: 'bg-purple-500',
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'kecantikan',
    name: 'Kecantikan',
    fullName: 'Tata Kecantikan Kulit dan Rambut',
    description: 'Keahlian dalam perawatan kecantikan, tata rias, dan manajemen salon profesional.',
    icon: Sparkles,
    color: 'bg-pink-500',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800'
  }
];

const news = [
  {
    title: 'Penerimaan Peserta Didik Baru (PPDB) 2026',
    date: '10 Maret 2026',
    category: 'Info Sekolah',
    image: 'https://images.unsplash.com/photo-1523050338692-7b835a07973f?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Juara 1 Lomba Kompetensi Siswa (LKS) Tingkat Provinsi',
    date: '05 Maret 2026',
    category: 'Prestasi',
    image: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Kunjungan Industri ke Perusahaan Teknologi Nasional',
    date: '01 Maret 2026',
    category: 'Kegiatan',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800'
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                B
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-slate-900 leading-none">SMKN 2</h1>
                <p className="text-xs font-medium text-blue-600 tracking-widest uppercase">Baleendah</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm font-medium hover:text-blue-600 transition-colors">Beranda</a>
              <a href="#profil" className="text-sm font-medium hover:text-blue-600 transition-colors">Profil</a>
              <a href="#jurusan" className="text-sm font-medium hover:text-blue-600 transition-colors">Jurusan</a>
              <a href="#berita" className="text-sm font-medium hover:text-blue-600 transition-colors">Berita</a>
              <a href="#kontak" className="px-5 py-2.5 bg-blue-600 text-white rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                Kontak Kami
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                <a href="#" className="block text-lg font-medium">Beranda</a>
                <a href="#profil" className="block text-lg font-medium">Profil</a>
                <a href="#jurusan" className="block text-lg font-medium">Jurusan</a>
                <a href="#berita" className="block text-lg font-medium">Berita</a>
                <a href="#kontak" className="block w-full py-3 bg-blue-600 text-white text-center rounded-xl font-bold">
                  Kontak Kami
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1523050338692-7b835a07973f?auto=format&fit=crop&q=80&w=1920" 
            alt="School Building"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 bg-blue-600/20 border border-blue-400/30 text-blue-400 rounded-full text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
              Selamat Datang di SMKN 2 Baleendah
            </span>
            <h2 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
              Membangun Masa Depan <span className="text-blue-500 italic">Cemerlang</span>
            </h2>
            <p className="text-lg text-slate-300 mb-10 leading-relaxed">
              Pusat pendidikan kejuruan unggulan yang mencetak generasi kompeten, berkarakter, dan siap bersaing di era global.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition-all flex items-center gap-2 group shadow-xl shadow-blue-900/20">
                Lihat Jurusan <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-bold hover:bg-white/20 transition-all">
                Tentang Kami
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-12 bg-white border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Siswa Aktif', value: '1500+', icon: Users },
              { label: 'Tenaga Pendidik', value: '80+', icon: BookOpen },
              { label: 'Prestasi Nasional', value: '25+', icon: Award },
              { label: 'Mitra Industri', value: '50+', icon: ExternalLink },
            ].map((stat, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-4">
                  <stat.icon size={24} />
                </div>
                <h3 className="text-3xl font-bold text-slate-900">{stat.value}</h3>
                <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Profil Sekolah Section */}
      <section id="profil" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-video rounded-[2rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=1200" 
                  alt="School History" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-blue-600 p-8 rounded-3xl text-white shadow-xl hidden md:block">
                <History size={32} className="mb-4 opacity-50" />
                <p className="text-2xl font-bold">Sejak 1995</p>
                <p className="text-xs font-medium opacity-80 uppercase tracking-wider">Membangun Negeri</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Sejarah Singkat</h2>
              <h3 className="text-4xl font-bold text-slate-900 mb-6">Dedikasi Pendidikan Selama Lebih dari 25 Tahun</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                SMKN 2 Baleendah didirikan pada tahun 1995 dengan semangat untuk menyediakan pendidikan kejuruan berkualitas bagi masyarakat Kabupaten Bandung. Berawal dari beberapa ruang kelas sederhana, kini kami telah berkembang menjadi salah satu sekolah rujukan nasional.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Kami terus bertransformasi mengikuti perkembangan teknologi dan kebutuhan industri, memastikan setiap lulusan kami memiliki daya saing tinggi di pasar kerja global maupun dalam berwirausaha.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-200"
            >
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-200">
                <Target size={28} />
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-4">Visi Kami</h4>
              <p className="text-slate-600 leading-relaxed italic">
                "Menjadi lembaga pendidikan kejuruan yang unggul, berkarakter, dan berwawasan lingkungan untuk menghasilkan lulusan yang kompeten di tingkat global pada tahun 2030."
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-slate-900 p-10 rounded-[2.5rem] text-white"
            >
              <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-500/20">
                <CheckCircle size={28} />
              </div>
              <h4 className="text-2xl font-bold mb-6">Misi Kami</h4>
              <ul className="space-y-4">
                {[
                  'Menyelenggarakan pendidikan berkualitas berbasis standar industri.',
                  'Membentuk karakter siswa yang religius, disiplin, dan berintegritas.',
                  'Menjalin kemitraan strategis dengan dunia usaha dan industri.',
                  'Menerapkan manajemen sekolah berbasis teknologi informasi.'
                ].map((misi, i) => (
                  <li key={i} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 shrink-0" />
                    {misi}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Fasilitas Sekolah</h2>
            <h3 className="text-4xl font-bold text-slate-900">Sarana Prasarana Modern</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Lab Komputer', icon: Cpu, desc: 'High-end PC & Fiber Optic' },
              { name: 'Lab Kimia', icon: FlaskConical, desc: 'Peralatan Standar Industri' },
              { name: 'Dapur Profesional', icon: Utensils, desc: 'Standar Hotel Bintang 5' },
              { name: 'Bengkel Busana', icon: Scissors, desc: 'Mesin Jahit Digital' },
              { name: 'Perpustakaan Digital', icon: Library, desc: 'Ribuan Koleksi E-Book' },
              { name: 'Kantin Sehat', icon: Coffee, desc: 'Area Bersih & Nyaman' },
              { name: 'Gedung Olahraga', icon: Dribbble, desc: 'Fasilitas Indoor Lengkap' },
              { name: 'Studio Seni', icon: Music, desc: 'Pengembangan Kreativitas' },
            ].map((fac, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="p-6 bg-white border border-slate-100 rounded-3xl text-center hover:shadow-xl transition-all group"
              >
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all mx-auto mb-4">
                  <fac.icon size={24} />
                </div>
                <h5 className="font-bold text-slate-900 text-sm mb-1">{fac.name}</h5>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">{fac.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Jurusan Section */}
      <section id="jurusan" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Program Keahlian</h2>
            <h3 className="text-4xl font-bold text-slate-900">Jurusan Unggulan Kami</h3>
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
              Kami menawarkan berbagai program keahlian yang relevan dengan kebutuhan industri saat ini, didukung oleh fasilitas modern dan pengajar profesional.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, idx) => (
              <motion.div 
                key={dept.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={dept.image} 
                    alt={dept.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className={`absolute top-4 left-4 p-3 rounded-2xl text-white ${dept.color} shadow-lg`}>
                    <dept.icon size={24} />
                  </div>
                </div>
                <div className="p-8">
                  <h4 className="text-2xl font-bold text-slate-900 mb-2">{dept.name}</h4>
                  <p className="text-sm font-medium text-blue-600 mb-4">{dept.fullName}</p>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {dept.description}
                  </p>
                  <button className="flex items-center gap-2 text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    Selengkapnya <ChevronRight size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="berita" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6"
          >
            <div>
              <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Update Terbaru</h2>
              <h3 className="text-4xl font-bold text-slate-900">Berita & Kegiatan</h3>
            </div>
            <button className="px-6 py-3 border border-slate-200 rounded-full text-sm font-bold hover:bg-slate-50 transition-all flex items-center gap-2">
              Lihat Semua Berita <ArrowRight size={18} />
            </button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((item, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[16/10] rounded-3xl overflow-hidden mb-6 relative">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase tracking-wider">
                    {item.category}
                  </div>
                </div>
                <div className="flex items-center gap-3 text-slate-400 text-xs font-medium mb-3">
                  <Calendar size={14} />
                  <span>{item.date}</span>
                </div>
                <h4 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                  {item.title}
                </h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-[3rem] bg-blue-600 overflow-hidden p-12 md:p-24 text-center"
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />
            </div>
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <GraduationCap size={64} className="text-white/30 mx-auto mb-8" />
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Siap Bergabung dengan Keluarga Besar SMKN 2 Baleendah?</h2>
              <p className="text-blue-100 text-lg mb-10">
                Daftarkan diri Anda sekarang dan mulailah perjalanan menuju karir impian Anda bersama kami.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button className="px-10 py-4 bg-white text-blue-600 rounded-full font-bold hover:bg-blue-50 transition-all shadow-xl">
                  Daftar Sekarang
                </button>
                <button className="px-10 py-4 bg-blue-700 text-white rounded-full font-bold hover:bg-blue-800 transition-all border border-blue-500">
                  Panduan PPDB
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer id="kontak" className="bg-slate-900 text-slate-300 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                  B
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-white leading-none">SMKN 2</h1>
                  <p className="text-xs font-medium text-blue-400 tracking-widest uppercase">Baleendah</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-400">
                Sekolah Menengah Kejuruan Negeri 2 Baleendah adalah lembaga pendidikan yang berfokus pada pengembangan skill praktis dan karakter siswa.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <Twitter size={18} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Tautan Cepat</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Beranda</a></li>
                <li><a href="#profil" className="hover:text-blue-400 transition-colors">Profil Sekolah</a></li>
                <li><a href="#jurusan" className="hover:text-blue-400 transition-colors">Program Keahlian</a></li>
                <li><a href="#berita" className="hover:text-blue-400 transition-colors">Berita & Artikel</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Alumni</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Jurusan</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition-colors">TJKT</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Kimia Industri</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Kuliner</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Tata Busana</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Tata Kecantikan</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Hubungi Kami</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex gap-3">
                  <MapPin size={18} className="text-blue-500 shrink-0" />
                  <span>Jl. Raya Baleendah No. 123, Kabupaten Bandung, Jawa Barat</span>
                </li>
                <li className="flex gap-3">
                  <Phone size={18} className="text-blue-500 shrink-0" />
                  <span>(022) 123-4567</span>
                </li>
                <li className="flex gap-3">
                  <Mail size={18} className="text-blue-500 shrink-0" />
                  <span>info@smkn2baleendah.sch.id</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>© 2026 SMKN 2 Baleendah. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a>
              <a href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
