"use client";

import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Heart } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

// Japanese color palette
const colors = {
  ricePaper: "#F5EDE2",
  moss: "#8F9E8B",
  indigo: "#2B3C4A",
  ashGray: "#6C706C",
  sakura: "#F4E6E1",
  toriiRed: "#C8102E",
};

// Data for sections
const sections = [
  {
    id: "temples",
    title: "Храмы и святилища",
    subtitle: "Духовное наследие Японии",
    description: "Японские храмы — это не просто архитектурные сооружения, а место встречи с древней историей и духовностью. От величественных пагод до интимных святилищ — каждый храм рассказывает свою историю.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1593938637267-7d70420742a3?q=80&w=1469",
        title: "Традиционные храмы",
        location: "По всей Японии"
      },
      {
        src: "https://plus.unsplash.com/premium_photo-1678294240920-5deb1bb0df2a?q=80&w=774",
        title: "Ворота Torii",
        location: "Священные врата"
      },
      {
        src: "https://images.unsplash.com/photo-1669612803668-2b2a770f9890?q=80&w=774",
        title: "Внутреннее убранство",
        location: "Интерьеры храмов"
      }
    ]
  },
  {
    id: "onsens",
    title: "Онсэны",
    subtitle: "Горячие источники",
    description: "Онсэны — традиционные японские горячие источники, где можно расслабиться и восстановить силы. Это не просто купание, а целый ритуал единения с природой.",
    images: [
      {
        src: "https://plus.unsplash.com/premium_photo-1688417352550-ce845b2c47cc?q=80&w=1470",
        title: "Природа и источники",
        location: "Традиционные онсэны"
      },
      {
        src: "https://images.unsplash.com/photo-1736203478116-ee06a0ea36dc?q=80&w=1374",
        title: "Горячие источники",
        location: "Релаксация и гармония"
      }
    ]
  },
  {
    id: "tea",
    title: "Чайная церемония",
    subtitle: "Искусство чая",
    description: "Чайная церемония (тяною) — это не просто приготовление чая, а целая философия. Каждое движение продумано, каждая деталь имеет значение. Это медитация в действии.",
    images: [
      {
        src: "https://plus.unsplash.com/premium_photo-1764267708022-87be48033a77?q=80&w=774",
        title: "Традиционная церемония",
        location: "Искусство чая"
      },
      {
        src: "https://images.unsplash.com/photo-1605286138359-192def49fedf?q=80&w=928",
        title: "Чайный домик",
        location: "Место гармонии"
      }
    ]
  },
  {
    id: "kimono",
    title: "Кимоно",
    subtitle: "Традиционная одежда",
    description: "Кимоно — это не просто одежда, а произведение искусства. Каждый узор, каждый цвет имеет свое значение. Ношение кимоно — это умение передать красоту и гармонию.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1553947633-9021da48f410?q=80&w=870",
        title: "Улицы в кимоно",
        location: "Традиции в современном мире"
      }
    ]
  },
  {
    id: "gardens",
    title: "Сады дзен",
    subtitle: "Искусство созерцания",
    description: "Японские сады камней — это философия в камне. Простота и минимализм создают пространство для медитации и глубоких размышлений. Каждый камень на своем месте.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1672758688257-a110c93de407?q=80&w=1387",
        title: "Сады камней",
        location: "Дзен и гармония"
      },
      {
        src: "https://images.unsplash.com/photo-1761092409160-590d57eb0aaf?q=80&w=1470",
        title: "Медитативные сады",
        location: "Пространство покоя"
      }
    ]
  }
];

// --- COMPONENTS ---

const Navbar = () => (
  <motion.nav 
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto w-full"
  >
    <Link href="/" className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-[#8F9E8B]/30 shadow-lg">
      <div className="w-6 h-6 bg-[#2B3C4A] rounded-full flex items-center justify-center text-[10px] text-white font-bold">日</div>
      <span className="font-bold text-sm tracking-tight text-[#2B3C4A]">NIHON</span>
    </Link>
    <Link href="/" className="group flex items-center gap-2 bg-[#2B3C4A] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#2B3C4A]/90 transition-colors shadow-lg">
      <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
      <span>На главную</span>
    </Link>
  </motion.nav>
);

const Hero = () => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="pt-32 pb-20 px-6 max-w-5xl mx-auto text-center"
  >
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F4E6E1] text-[#2B3C4A] text-xs font-bold tracking-widest uppercase mb-6">
      <Heart size={12} className="text-[#C8102E]" fill="#C8102E" />
      Культурное наследие
    </div>
    <h1 className="text-5xl md:text-7xl font-bold text-[#2B3C4A] tracking-tighter leading-[0.9] mb-6">
      Традиции и культура
    </h1>
    <p className="text-xl text-[#6C706C] font-light max-w-3xl mx-auto leading-relaxed">
      Погрузитесь в тысячелетнюю историю Японии через её храмы, сады, чайные церемонии и искусство жизни в гармонии с природой.
    </p>
  </motion.div>
);

const ImageCard = ({ src, title, location, index }: { src: string; title: string; location: string; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    className="group relative overflow-hidden rounded-3xl aspect-[4/5] cursor-pointer"
  >
    <motion.img
      src={src}
      alt={title}
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-[#2B3C4A]/90 via-[#2B3C4A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
      <div className="flex items-center gap-2 text-[#F4E6E1] text-xs font-bold uppercase tracking-wider mb-2">
        <MapPin size={12} />
        {location}
      </div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
    </div>
  </motion.div>
);

const Section = ({ section }: { section: typeof sections[0] }) => (
  <motion.section 
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8 }}
    className="py-20 px-6"
  >
    <div className="max-w-7xl mx-auto">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-[#2B3C4A] mb-3">{section.title}</h2>
        <p className="text-lg text-[#8F9E8B] font-medium mb-4">{section.subtitle}</p>
        <p className="text-[#6C706C] font-light leading-relaxed max-w-3xl">{section.description}</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {section.images.map((img, index) => (
          <ImageCard 
            key={index}
            src={img.src}
            title={img.title}
            location={img.location}
            index={index}
          />
        ))}
      </div>
    </div>
  </motion.section>
);

// --- MAIN PAGE ---
export default function TraditionsPage() {
  const [activeSection, setActiveSection] = useState("temples");

  return (
    <main className="min-h-screen bg-[#F5EDE2] selection:bg-[#8F9E8B] selection:text-white">
      <Navbar />
      <Hero />
      
      {/* Navigation dots */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-3">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => {
              setActiveSection(section.id);
              document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              activeSection === section.id ? "bg-[#2B3C4A] scale-125" : "bg-[#8F9E8B]/40 hover:bg-[#8F9E8B]"
            }`}
          />
        ))}
      </div>

      {sections.map((section) => (
        <div key={section.id} id={section.id}>
          <Section section={section} />
        </div>
      ))}

      {/* Footer CTA */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-32 px-6 bg-gradient-to-br from-[#2B3C4A] to-[#8F9E8B] text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Готовы к путешествию?</h2>
        <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto font-light">
          Откройте для себя все традиции Японии в вашем персональном маршруте
        </p>
        <Link 
          href="/route-builder"
          className="inline-flex items-center gap-3 px-10 py-5 bg-white text-[#2B3C4A] rounded-full font-semibold hover:scale-105 transition-transform shadow-2xl"
        >
          Создать маршрут <ArrowLeft size={18} className="rotate-180" />
        </Link>
      </motion.div>
    </main>
  );
}