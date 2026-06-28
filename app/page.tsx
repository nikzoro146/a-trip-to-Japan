"use client";

import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin, Mountain, Train, Utensils, Landmark, Camera } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react"; useState

// --- DATA & ASSETS ---
const images = {
  hero: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?q=80&w=1471&auto=format&fit=crop", // Japanese Temple/Pagoda
  fuji: "https://images.unsplash.com/photo-1683713552787-eb7843b46df8?q=80&w=1200",
  kyoto: "https://images.unsplash.com/photo-1717266455233-2d8d7e19cd76?q=80&w=1200",
  osaka: "https://images.unsplash.com/photo-1702564492981-838bf0d0c328?q=80&w=1200",
  tokyo: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=1200",
};

// --- COMPONENTS ---

// 1. Premium Navbar
// 1. Premium Navbar with Mobile Menu
const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 px-8 py-6 max-w-7xl mx-auto w-full"
    >
      <div className="flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-[#8F9E8B]/30 shadow-lg">
          <div className="w-6 h-6 bg-[#2B3C4A] rounded-full flex items-center justify-center text-[10px] text-white font-bold">日</div>
          <span className="font-bold text-sm tracking-tight text-[#2B3C4A]">NIHON</span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-3">
          <Link href="/traditions" className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-full text-sm font-medium text-[#2B3C4A] hover:bg-white transition-colors shadow-lg border border-[#8F9E8B]/30">
            Традиции
          </Link>
          <Link href="/gallery" className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-full text-sm font-medium text-[#2B3C4A] hover:bg-white transition-colors shadow-lg border border-[#8F9E8B]/30">
            Галерея
          </Link>
          <Link href="/route-builder" className="group flex items-center gap-2 bg-[#2B3C4A] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#2B3C4A]/90 transition-colors shadow-lg">
            <span>Начать путешествие</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden bg-white/90 backdrop-blur-md p-3 rounded-full border border-[#8F9E8B]/30 shadow-lg"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <div className="w-5 h-0.5 bg-[#2B3C4A] mb-1 transition-all" style={{ transform: isMobileMenuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none' }} />
          <div className="w-5 h-0.5 bg-[#2B3C4A] mb-1 transition-all" style={{ opacity: isMobileMenuOpen ? 0 : 1 }} />
          <div className="w-5 h-0.5 bg-[#2B3C4A] transition-all" style={{ transform: isMobileMenuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none' }} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-4 bg-white/95 backdrop-blur-xl rounded-3xl border border-[#8F9E8B]/30 shadow-xl overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              <Link 
                href="/traditions" 
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#F5EDE2] text-[#2B3C4A] font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Landmark size={20} />
                Традиции
              </Link>
              <Link 
                href="/gallery" 
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#F5EDE2] text-[#2B3C4A] font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Camera size={20} />
                Галерея
              </Link>
              <Link 
                href="/route-builder" 
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#2B3C4A] text-white font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <MapPin size={20} />
                Начать путешествие
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

// 2. Cinematic Hero with Japanese Temple Background
const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen flex flex-col justify-center items-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        {/* Subtle overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/20 to-slate-900/60 z-10" />
        
        {/* Japanese Temple/Pagoda Photo */}
          <img 
          src={images.hero} 
          alt="Japanese Temple" 
          className="w-full h-full object-cover scale-110"
            
        />
      </motion.div>

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-7xl md:text-9xl font-bold text-white tracking-tighter leading-[0.9] mb-6 drop-shadow-2xl"
        >
          Открой <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-300 to-amber-300 drop-shadow-lg">
            Японию
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-xl md:text-2xl text-white/95 font-light max-w-2xl mx-auto mb-10 leading-relaxed drop-shadow-lg"
        >
          Персональные маршруты, скрытые локации и культурный код страны восходящего солнца.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/route-builder" className="px-10 py-5 bg-white text-slate-900 rounded-full font-semibold hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-2xl">
            Создать маршрут <MapPin size={18} />
          </Link>
          <button className="px-10 py-5 bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full font-medium hover:bg-white/30 transition-colors shadow-xl">
            Узнать больше
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/80"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-white/80 to-transparent mx-auto mb-2" />
        <span className="text-[10px] uppercase tracking-widest font-medium">Scroll</span>
      </motion.div>
    </section>
  );
};

// 3. Bento Grid Features (Apple Style)
// 3. Bento Grid Features - Mobile Responsive
const BentoFeatures = () => {
  const features = [
    {
      title: "Инфраструктура",
      desc: "JR Pass, Shinkansen и метро. Мы объясним сложное просто.",
      icon: Train,
      className: "bg-slate-900 text-white",
      image: images.tokyo,
      href: "/gallery?category=Транспорт"
    },
    {
      title: "Традиции",
      desc: "Этикет, онсэны и храмы. Не попади в неловкую ситуацию.",
      icon: Landmark,
      className: "bg-[#F4E6E1] text-[#2B3C4A]",
      image: null,
      href: "/traditions"
    },
    {
      title: "Гастрономия",
      desc: "От рамена на улице до оматкасе за $300.",
      icon: Utensils,
      className: "bg-[#F5EDE2] text-[#2B3C4A]",
      image: null,
      href: "/gallery?category=Культура"
    },
    {
      title: "Природа",
      desc: "Фудзи, бамбуковые рощи и сакура в пик сезона.",
      icon: Mountain,
      className: "bg-[#8F9E8B]/20 text-[#2B3C4A]",
      image: images.fuji,
      href: "/gallery?category=Природа"
    },
  ];

  return (
    <section className="py-20 px-4 md:px-6 max-w-7xl mx-auto bg-[#F5EDE2]">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 md:mb-16"
      >
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-[#2B3C4A] tracking-tight mb-4">Всё для путешествия</h2>
        <p className="text-base md:text-xl text-[#6C706C] font-light">Мы продумали каждую деталь, чтобы ты наслаждался моментом.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {features.map((feature, i) => (
          <Link
            key={i}
            href={feature.href}
            className={`group relative overflow-hidden rounded-2xl md:rounded-3xl p-6 md:p-8 flex flex-col justify-between min-h-[280px] md:min-h-[320px] ${feature.className} ${i === 0 || i === 3 ? 'md:col-span-2' : ''}`}
          >
            {feature.image && (
              <img src={feature.image} alt={feature.title} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
            )}
            <div className="relative z-10">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 backdrop-blur-md rounded-xl md:rounded-2xl flex items-center justify-center mb-3 md:mb-4">
                <feature.icon size={20} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2">{feature.title}</h3>
              <p className="text-sm md:text-base opacity-80 font-light">{feature.desc}</p>
            </div>
            <div className="relative z-10 flex items-center gap-2 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
              Подробнее <ArrowRight size={14} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

// 4. Interactive Route Preview (Mini Map)
const RoutePreview = () => (
  <section className="py-32 bg-slate-50 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
      <div className="flex-1">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-red-600 font-bold tracking-widest uppercase text-sm mb-4 block">Интерактивный маршрут</span>
          <h2 className="text-5xl font-bold text-slate-900 tracking-tight mb-6">Путешествуй <br/>в реальном времени.</h2>
          <p className="text-lg text-slate-500 font-light mb-8 leading-relaxed">
            Наш генератор создает маршрут не как список, а как визуальную историю. Следи за поездом, открывай локации и получай контекст о каждом месте.
          </p>
          <Link href="/route-builder" className="inline-flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-all hover:gap-5">
            Создать маршрут <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
      
      <div className="flex-1 w-full">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
          whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[4/3] bg-white rounded-[2rem] shadow-2xl border border-slate-200 overflow-hidden p-8"
        >
          {/* Mock UI */}
          <div className="absolute top-6 left-6 bg-slate-100 rounded-full px-4 py-2 text-xs font-bold text-slate-600">LIVE PREVIEW</div>
          <div className="w-full h-full bg-slate-50 rounded-2xl flex items-center justify-center relative overflow-hidden">
            {/* Abstract Map Line */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
              <path d="M 50 250 Q 150 250 200 150 T 350 50" fill="none" stroke="#E2E8F0" strokeWidth="4" />
              <path d="M 50 250 Q 150 250 200 150 T 350 50" fill="none" stroke="#DC2626" strokeWidth="4" strokeDasharray="1000" strokeDashoffset="1000">
                <animate attributeName="stroke-dashoffset" from="1000" to="0" dur="3s" fill="freeze" />
              </path>
              <circle cx="50" cy="250" r="6" fill="#DC2626" />
              <circle cx="200" cy="150" r="6" fill="#DC2626" />
              <circle cx="350" cy="50" r="6" fill="#DC2626" />
            </svg>
            {/* Floating Card */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute bottom-8 left-8 bg-white p-4 rounded-xl shadow-lg border border-slate-100 w-48"
            >
              <div className="h-20 bg-slate-200 rounded-lg mb-3 overflow-hidden">
                <img src={images.kyoto} alt="Kyoto" className="w-full h-full object-cover" />
              </div>
              <div className="text-xs font-bold text-slate-800">Киото</div>
              <div className="text-[10px] text-slate-500">Fushimi Inari Shrine</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

// 5. Footer
const Footer = () => (
  <footer className="bg-slate-950 text-white py-20 px-6">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
      <div>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-xs font-bold">日</div>
          <span className="font-bold text-xl">NIHON GUIDE</span>
        </div>
        <p className="text-slate-400 font-light max-w-sm">
          Твой цифровой проводник в страну будущего, которая бережно хранит прошлое.
        </p>
      </div>
      <div className="flex gap-16 text-sm text-slate-400">
        <div className="flex flex-col gap-4">
          <span className="text-white font-semibold">Проект</span>
          <Link href="#" className="hover:text-white transition-colors">О нас</Link>
          <Link href="#" className="hover:text-white transition-colors">Контакты</Link>
        </div>
        <div className="flex flex-col gap-4">
          <span className="text-white font-semibold">Ресурсы</span>
          <Link href="#" className="hover:text-white transition-colors">Блог</Link>
          <Link href="#" className="hover:text-white transition-colors">Гайды</Link>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-800 text-center text-slate-600 text-xs">
      © 2026 Nihon Guide. Designed with precision.
    </div>
  </footer>
);

// --- MAIN PAGE ---
export default function Home() {
  return (
    <main className="bg-slate-50 min-h-screen selection:bg-red-200 selection:text-red-900">
      <Navbar />
      <Hero />
      <BentoFeatures />
      <RoutePreview />
      <Footer />
    </main>
  );
}