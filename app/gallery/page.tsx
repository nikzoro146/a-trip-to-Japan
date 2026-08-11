"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, MapPin, Camera } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

// Japanese color palette
const colors = {
  ricePaper: "#F5EDE2",
  moss: "#8F9E8B",
  indigo: "#2B3C4A",
  ashGray: "#6C706C",
  sakura: "#F4E6E1",
  toriiRed: "#C8102E",
};

// Gallery Data with YOUR photos
const galleryItems = [
  // Architecture
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1580355275559-10c832e123f1?q=80&w=1470",
    title: "Японский храм ⛩️",
    location: "Традиционная архитектура",
    category: "Архитектура",
    height: "h-[500px]",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1760737187824-51361b64d10e?q=80&w=1470",
    title: "Ворота Torii",
    location: "Священное святилище",
    category: "Архитектура",
    height: "h-[450px]",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1778411207824-51361b64d10e?q=80&w=1470",
    title: "Японский сад камней",
    location: "Дзен сад",
    category: "Архитектура",
    height: "h-[400px]",
  },
  
  // Nature
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1713346641342-dfb698c555a9?q=80&w=828",
    title: "Гора Фудзи",
    location: "Хонсю",
    category: "Природа",
    height: "h-[550px]",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1531021713651-fdd4ac075ac1?q=80&w=774",
    title: "Бамбуковая роща",
    location: "Киото, Арасияма",
    category: "Природа",
    height: "h-[500px]",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1557409518-691ebcd96038?q=80&w=1470",
    title: "Цветущая сакура",
    location: "Весенняя Япония",
    category: "Природа",
    height: "h-[450px]",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1639373967270-87b2e101f37b?q=80&w=1740",
    title: "Японские водопады",
    location: "Природные ландшафты",
    category: "Природа",
    height: "h-[480px]",
  },
  
  // Streets
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1732667221861-603916e9ae3b?q=80&w=774",
    title: "Токио",
    location: "Столица Японии",
    category: "Улицы",
    height: "h-[420px]",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1728200696352-55b2307b41bc?q=80&w=1469",
    title: "Киото",
    location: "Древняя столица",
    category: "Улицы",
    height: "h-[400px]",
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1760016146223-1d722b32e785?q=80&w=774",
    title: "Осака",
    location: "Гастрономическая столица",
    category: "Улицы",
    height: "h-[450px]",
  },
  
  // Transport
  {
    id: 11,
    src: "https://images.unsplash.com/photo-1619082707981-6c8fafea2e8e?q=80&w=1473",
    title: "Shinkansen",
    location: "Скоростной поезд",
    category: "Транспорт",
    height: "h-[380px]",
  },
  {
    id: 12,
    src: "https://images.unsplash.com/photo-1713710693927-d9b8603ce16f?q=80&w=870",
    title: "Японское метро",
    location: "Общественный транспорт",
    category: "Транспорт",
    height: "h-[400px]",
  },
  
  // Culture (Food & Traditions)
  {
    id: 13,
    src: "https://images.unsplash.com/photo-1764057145833-8baa3efbe58f?q=80&w=1740",
    title: "Традиционные онсэны",
    location: "Горячие источники",
    category: "Культура",
    height: "h-[480px]",
  },
  {
    id: 14,
    src: "https://images.unsplash.com/photo-1553944384-ffdc4fd8f2fa?q=80&w=1742",
    title: "Японская кухня",
    location: "Суши и рамен",
    category: "Культура",
    height: "h-[420px]",
  },
  {
    id: 15,
    src: "https://images.unsplash.com/photo-1722479462188-62244544a31e?q=80&w=774",
    title: "Традиционные церемонии",
    location: "Кимоно и культура",
    category: "Культура",
    height: "h-[500px]",
  },
];

const categories = ["Все", "Природа", "Архитектура", "Улицы", "Культура", "Транспорт"];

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

// Gallery Content Component (with search params)
function GalleryContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "Все";
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  const filteredItems = activeCategory === "Все" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <>
      <GalleryHeader activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

      {/* Masonry Grid */}
      <div className="px-6 max-w-7xl mx-auto pb-32">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <GalleryItem key={item.id} item={item} index={index} />
            ))}
          </AnimatePresence>
        </div>
        
        {filteredItems.length === 0 && (
          <div className="text-center py-20 text-[#6C706C]">
            В этой категории пока нет фотографий.
          </div>
        )}
      </div>
    </>
  );
}

const GalleryHeader = ({ activeCategory, setActiveCategory }: { activeCategory: string; setActiveCategory: (cat: string) => void }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="pt-28 md:pt-32 pb-12 md:pb-16 px-4 md:px-6 max-w-7xl mx-auto text-center"
  >
    <div className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 rounded-full bg-[#F4E6E1] text-[#2B3C4A] text-xs font-bold tracking-widest uppercase mb-4 md:mb-6">
      <Camera size={12} />
      Визуальная история
    </div>
    <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold text-[#2B3C4A] tracking-tighter leading-[0.9] mb-4 md:mb-6">
      Япония в объективе
    </h1>
    <p className="text-sm md:text-lg text-[#6C706C] font-light max-w-2xl mx-auto mb-8 md:mb-12 px-2">
      Коллекция моментов, передающих дух страны восходящего солнца.
    </p>

    {/* Animated Filters - Scrollable on mobile */}
    <div className="flex flex-wrap justify-center gap-2 md:gap-3 px-2">
      {categories.map((cat) => (
        <motion.button
          key={cat}
          onClick={() => setActiveCategory(cat)}
          className={`relative px-4 md:px-6 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-medium transition-colors whitespace-nowrap ${
            activeCategory === cat ? "text-white" : "text-[#2B3C4A] bg-white/50 hover:bg-white"
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {activeCategory === cat && (
            <motion.div
              layoutId="activeFilter"
              className="absolute inset-0 bg-[#2B3C4A] rounded-full"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
          <span className="relative z-10">{cat}</span>
        </motion.button>
      ))}
    </div>
  </motion.div>
);

const GalleryItem = ({ item, index }: { item: typeof galleryItems[0]; index: number }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.9 }}
    transition={{ duration: 0.6, delay: index * 0.05 }}
    className={`break-inside-avoid mb-4 md:mb-6 group relative overflow-hidden rounded-2xl md:rounded-3xl ${item.height} cursor-pointer`}
  >
    <motion.img
      src={item.src}
      alt={item.title}
      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      loading="lazy"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-[#2B3C4A]/90 via-[#2B3C4A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
      <div className="flex items-center gap-2 text-[#F4E6E1] text-xs font-bold uppercase tracking-wider mb-2">
        <MapPin size={12} />
        {item.location}
      </div>
      <h3 className="text-lg md:text-2xl font-bold text-white leading-tight">{item.title}</h3>
      <div className="mt-2 md:mt-3 w-8 md:w-12 h-1 bg-[#8F9E8B] rounded-full" />
    </div>
  </motion.div>
);

// --- MAIN PAGE ---
export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-[#F5EDE2] selection:bg-[#8F9E8B] selection:text-white">
      <Navbar />
      <Suspense fallback={<div className="pt-32 text-center">Загрузка...</div>}>
        <GalleryContent />
      </Suspense>
    </main>
  );
}