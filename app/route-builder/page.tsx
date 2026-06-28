"use client";

import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowLeft, MapPin, Clock, Star, Home, X } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

// Japanese color palette
const colors = {
  ricePaper: "#F5EDE2",
  moss: "#8F9E8B",
  indigo: "#2B3C4A",
  ashGray: "#6C706C",
  sakura: "#F4E6E1",
  toriiRed: "#C8102E",
};

// Background gradients
const backgroundGradients = [
  "from-[#F4E6E1] via-[#F5EDE2] to-[#8F9E8B]/20",
  "from-[#8F9E8B]/30 via-[#F5EDE2] to-[#F4E6E1]",
  "from-[#F5EDE2] via-[#F4E6E1] to-[#8F9E8B]/30",
  "from-[#F4E6E1] via-[#F5EDE2] to-[#F4E6E1]",
];

// Route stops
const routeStops = [
  {
    id: 1,
    title: "Токио — Сибуя",
    subtitle: "Самый оживлённый перекрёсток мира",
    description: "Перекрёсток Сибуя — это символ современного Токио. Здесь одновременно пересекают дорогу до 3000 человек!",
    highlights: ["Перекрёсток Сибуя", "Статуя Хатико", "Shibuya Sky", "Торговые центры"],
    time: "2-3 часа",
    rating: 4.9,
    position: { x: 10, y: 75 },
    image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=1200",
  },
  {
    id: 2,
    title: "Гора Фудзи",
    subtitle: "Священная гора Японии",
    description: "Фудзи — самая высокая гора Японии (3776 м) и объект Всемирного наследия ЮНЕСКО.",
    highlights: ["Пятое озеро Фудзи", "Храм Фудзи-сэнгэн", "Тропа Ёсида", "Традиционные онсэны"],
    time: "Полный день",
    rating: 5.0,
    position: { x: 35, y: 30 },
    image: "https://images.unsplash.com/photo-1683713552787-eb7843b46df8?q=80&w=1200",
  },
  {
    id: 3,
    title: "Киото — Фусими Инари",
    subtitle: "Тысячи красных ворот тории",
    description: "Святилище Фусими Инари известно своими тысячами красных ворот тории.",
    highlights: ["10 000 ворот тории", "Храм Инари", "Тропа на вершину", "Чайные домики"],
    time: "3-4 часа",
    rating: 4.9,
    position: { x: 60, y: 55 },
    image: "https://images.unsplash.com/photo-1717266455233-2d8d7e19cd76?q=80&w=1200",
  },
  {
    id: 4,
    title: "Осака — Дотонбори",
    subtitle: "Гастрономическая столица",
    description: "Дотонбори — это сердце ночной Осаки! Яркие неоновые вывески и уличная еда.",
    highlights: ["Уличная еда", "Неоновые вывески", "Река Дотонбори", "Торговые улицы"],
    time: "2-3 часа",
    rating: 4.8,
    position: { x: 90, y: 75 },
    image: "https://images.unsplash.com/photo-1702564492981-838bf0d0c328?q=80&w=1200",
  },
];

// FALLING SAKURA
const FallingSakura = () => {
  const petals = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    startX: Math.random() * 100,
    delay: Math.random() * 10,
    duration: 8 + Math.random() * 6,
    size: 12 + Math.random() * 8,
    drift: Math.random() * 100 - 50,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{
            left: `${petal.startX}%`,
            top: "-20px",
            width: `${petal.size}px`,
            height: `${petal.size}px`,
          }}
          initial={{ y: -20, opacity: 0, rotate: 0 }}
          animate={{
            y: "100vh",
            x: [0, petal.drift, petal.drift / 2, 0],
            opacity: [0, 1, 1, 0],
            rotate: [0, 180, 360, 540],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <svg viewBox="0 0 24 24" fill={colors.sakura} opacity="0.8">
            <path d="M12,2 C12,2 14,6 18,6 C22,6 22,10 22,10 C22,10 18,12 18,16 C18,20 14,20 14,20 C14,20 12,16 12,16 C12,16 10,20 6,20 C2,20 2,16 2,16 C2,16 6,12 6,8 C6,4 10,4 10,4 C10,4 12,6 12,6 L12,2 Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

// PULSATING RED SUN
const PulsatingSun = () => (
  <motion.div
    className="fixed top-20 right-32 z-5"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 2, type: "spring" }}
  >
    <motion.div
      className="absolute rounded-full"
      style={{ 
        backgroundColor: colors.toriiRed,
        width: "120px",
        height: "120px",
        marginLeft: "-20px",
        marginTop: "-20px"
      }}
      animate={{
        scale: [1, 1.3, 1],
        opacity: [0.3, 0.1, 0.3],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
    <motion.div
      className="absolute rounded-full"
      style={{ 
        backgroundColor: colors.toriiRed,
        width: "100px",
        height: "100px",
        marginLeft: "-10px",
        marginTop: "-10px"
      }}
      animate={{
        scale: [1, 1.15, 1],
        opacity: [0.6, 0.4, 0.6],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
    <div
      className="rounded-full relative"
      style={{
        width: "80px",
        height: "80px",
        backgroundColor: colors.toriiRed,
        boxShadow: "0 0 60px rgba(200, 16, 46, 0.6)",
      }}
    />
  </motion.div>
);

// PARALLAX MOUNTAINS
const ParallaxMountains = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <div className="fixed bottom-0 left-0 right-0 h-96 pointer-events-none z-0 overflow-hidden">
      <motion.div style={{ y: y1 }} className="absolute bottom-0 w-full">
        <svg viewBox="0 0 1200 400" preserveAspectRatio="none" className="w-full h-80 opacity-30">
          <path
            d="M0,400 L0,200 Q200,100 400,180 T800,150 T1200,200 L1200,400 Z"
            fill={colors.moss}
          />
        </svg>
      </motion.div>

      <motion.div style={{ y: y2 }} className="absolute bottom-0 w-full">
        <svg viewBox="0 0 1200 400" preserveAspectRatio="none" className="w-full h-64 opacity-40">
          <path
            d="M0,400 L0,250 Q300,150 600,220 T1200,180 L1200,400 Z"
            fill={colors.indigo}
          />
        </svg>
      </motion.div>
    </div>
  );
};

// FLOATING CLOUDS
const FloatingClouds = () => (
  <div className="fixed inset-0 pointer-events-none z-5 overflow-hidden">
    {[...Array(4)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute"
        style={{
          top: `${10 + i * 15}%`,
          left: "-200px",
          width: "200px",
          height: "60px",
          background: "rgba(255, 255, 255, 0.3)",
          borderRadius: "100px",
          filter: "blur(20px)",
        }}
        animate={{
          x: ["-200px", "1400px"],
        }}
        transition={{
          duration: 30 + i * 10,
          repeat: Infinity,
          delay: i * 5,
          ease: "linear",
        }}
      />
    ))}
  </div>
);

// Route Path
const RoutePath = ({ currentStop }: { currentStop: number }) => {
  const pathPoints = [
    { x: 10, y: 75 },
    { x: 18, y: 68 },
    { x: 26, y: 55 },
    { x: 35, y: 30 },
    { x: 45, y: 35 },
    { x: 53, y: 45 },
    { x: 60, y: 55 },
    { x: 72, y: 62 },
    { x: 82, y: 70 },
    { x: 90, y: 75 },
  ];

  const currentProgress = Math.min((currentStop + 1) / routeStops.length, 1);

  const pathString = pathPoints.reduce((acc, point, i) => {
    if (i === 0) return `M ${point.x} ${point.y}`;
    const prevPoint = pathPoints[i - 1];
    const cx = (prevPoint.x + point.x) / 2;
    const cy = (prevPoint.y + point.y) / 2;
    return `${acc} Q ${cx} ${cy} ${point.x} ${point.y}`;
  }, "");

  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={colors.moss} />
          <stop offset="50%" stopColor={colors.indigo} />
          <stop offset="100%" stopColor={colors.toriiRed} />
        </linearGradient>
      </defs>

      <path d={pathString} fill="none" stroke="#E5E7EB" strokeWidth="1" strokeOpacity="0.4" strokeLinecap="round" />

      <motion.path
        d={pathString}
        fill="none"
        stroke="url(#routeGradient)"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: currentProgress }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />

      {routeStops.map((stop, index) => (
        <motion.g key={stop.id}>
          {index === currentStop && (
            <motion.circle
              cx={stop.position.x}
              cy={stop.position.y}
              r="4"
              fill="none"
              stroke={colors.toriiRed}
              strokeWidth="0.4"
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ scale: 2.5, opacity: 0 }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
          
          <motion.circle
            cx={stop.position.x}
            cy={stop.position.y}
            r={index <= currentStop ? 2 : 1.2}
            fill={index <= currentStop ? colors.toriiRed : colors.ashGray}
            stroke="white"
            strokeWidth="1"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.2, duration: 0.5, type: "spring" }}
          />
          
          <text
            x={stop.position.x}
            y={stop.position.y - 5}
            textAnchor="middle"
            fontSize="3.5"
            fill={colors.indigo}
            fontWeight="bold"
            style={{ textShadow: "0 2px 4px rgba(255,255,255,0.9)" }}
          >
            {stop.title.split(" — ")[0]}
          </text>
        </motion.g>
      ))}
    </svg>
  );
};

// Left Panel - Progress
const LeftProgressPanel = ({ currentStop }: { currentStop: number }) => {
  const stats = [
    { label: "Пройдено", value: `${((currentStop + 1) / routeStops.length * 100).toFixed(0)}%` },
    { label: "Остановок", value: `${currentStop + 1}/${routeStops.length}` },
    { label: "Расстояние", value: `${(currentStop + 1) * 85} км` },
  ];

  return (
    <motion.div
      key={currentStop}
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.5 }}
      className="w-96 bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-[#8F9E8B]/20 relative z-20"
    >
      <h3 className="text-base font-bold text-[#2B3C4A] mb-6 flex items-center gap-2">
        <MapPin size={20} className="text-[#8F9E8B]" />
        Прогресс путешествия
      </h3>
      <div className="space-y-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex justify-between items-center"
          >
            <span className="text-sm text-[#6C706C]">{stat.label}</span>
            <span className="text-base font-bold text-[#2B3C4A]">{stat.value}</span>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-6 h-3 bg-[#F4E6E1] rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-[#8F9E8B] to-[#2B3C4A]"
          initial={{ width: 0 }}
          animate={{ width: `${((currentStop + 1) / routeStops.length) * 100}%` }}
          transition={{ duration: 0.8 }}
        />
      </div>
    </motion.div>
  );
};

// Right Panel - Stop Card
const RightStopCard = ({ stop, onNext, onPrev, isFirst, isLast }: {
  stop: typeof routeStops[0];
  onNext: () => void;
  onPrev: () => void;
  isFirst: boolean;
  isLast: boolean;
}) => {
  return (
    <motion.div
      key={stop.id}
      initial={{ opacity: 0, x: 30, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 30, scale: 0.95 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="w-96 bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl border border-[#8F9E8B]/20 overflow-hidden relative z-20"
    >
      <div className="relative h-56 overflow-hidden">
        <motion.img
          src={stop.image}
          alt={stop.title}
          className="w-full h-full object-cover"
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2B3C4A]/90 via-[#2B3C4A]/50 to-transparent"></div>
        <div className="absolute bottom-4 left-5">
          <div className="flex items-center gap-2 text-white/95">
            <MapPin size={14} />
            <span className="text-sm font-semibold">Остановка {stop.id} из {routeStops.length}</span>
          </div>
        </div>
      </div>

      <div className="p-7">
        <h3 className="text-2xl font-bold text-[#2B3C4A] mb-2">{stop.title}</h3>
        <p className="text-sm text-[#6C706C] mb-4 italic font-medium">{stop.subtitle}</p>
        <p className="text-[#2B3C4A] leading-relaxed mb-6 font-light text-sm">{stop.description}</p>

        <div className="mb-6">
          <h4 className="text-sm font-bold text-[#2B3C4A] mb-3 flex items-center gap-2">
            <Star size={16} className="text-[#C8102E]" fill="#C8102E" />
            Что посмотреть:
          </h4>
          <ul className="space-y-2">
            {stop.highlights.map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-2.5 text-sm text-[#2B3C4A]"
              >
                <span className="w-2 h-2 bg-[#8F9E8B] rounded-full"></span>
                {item}
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-6 mb-6 pb-5 border-b border-[#F4E6E1]">
          <div className="flex items-center gap-2 text-[#2B3C4A]">
            <Clock size={18} className="text-[#8F9E8B]" />
            <span className="text-sm font-semibold">{stop.time}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Star size={18} className="text-[#C8102E]" fill="#C8102E" />
            <span className="text-sm font-bold text-[#2B3C4A]">{stop.rating}</span>
          </div>
        </div>

        <div className="flex gap-3">
          {!isFirst && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onPrev}
              className="flex-1 px-4 py-3.5 bg-[#F5EDE2] text-[#2B3C4A] font-bold rounded-xl hover:bg-[#F4E6E1] transition-colors flex items-center justify-center gap-2 text-sm"
            >
              <ArrowLeft size={16} />
              Назад
            </motion.button>
          )}
          {!isLast ? (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onNext}
              className="flex-1 px-4 py-3.5 bg-gradient-to-r from-[#8F9E8B] to-[#2B3C4A] text-white font-bold rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
            >
              Далее
              <ArrowRight size={16} />
            </motion.button>
          ) : (
            <Link
              href="/"
              className="flex-1 px-4 py-3.5 bg-gradient-to-r from-[#C8102E] to-[#8F9E8B] text-white font-bold rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 text-center text-sm"
            >
              <Home size={16} />
              Завершить
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// Main Component
export default function RouteBuilderPage() {
  const [currentStop, setCurrentStop] = useState(0);

  const handleNext = () => {
    if (currentStop < routeStops.length - 1) {
      setCurrentStop(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStop > 0) {
      setCurrentStop(prev => prev - 1);
    }
  };

  return (
    <motion.main
      className="min-h-screen overflow-hidden relative bg-[#F5EDE2]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStop}
          className={`absolute inset-0 bg-gradient-to-br ${backgroundGradients[currentStop]} transition-all duration-1000`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        />
      </AnimatePresence>

      {/* ALL ANIMATIONS NOW WORKING */}
      <FallingSakura />
      <PulsatingSun />
      <ParallaxMountains />
      <FloatingClouds />

      {/* Header */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-[#8F9E8B]/20 shadow-lg"
      >
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#C8102E] to-[#8F9E8B] rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg font-jp">日</span>
            </div>
            <span className="font-bold text-xl text-[#2B3C4A]">NIHON GUIDE</span>
          </Link>
          <div className="px-4 py-2 bg-[#F4E6E1] text-[#2B3C4A] rounded-full text-xs font-bold">
            {currentStop + 1} из {routeStops.length} остановок
          </div>
        </div>
      </motion.nav>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-28 pb-6 text-center z-10 relative"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-[#2B3C4A] mb-2">Ваше путешествие</h1>
        <p className="text-base text-[#6C706C] font-light">Следуйте по маршруту и открывайте лучшие места Японии</p>
      </motion.div>

      {/* Main Layout - Mobile Responsive */}
      <div className="relative px-4 md:px-6 pb-8 flex flex-col lg:flex-row items-center justify-center gap-6 md:gap-8 max-w-[1800px] mx-auto">
        
        {/* LEFT - Progress Panel */}
        <div className="relative flex-shrink-0 w-full lg:w-auto order-2 lg:order-1">
          <AnimatePresence mode="wait">
            <LeftProgressPanel currentStop={currentStop} />
          </AnimatePresence>
        </div>

        {/* CENTER - Map */}
        <div className="flex-1 w-full max-w-none lg:max-w-4xl aspect-[4/3] bg-white/80 backdrop-blur-2xl rounded-2xl md:rounded-[2.5rem] shadow-2xl border border-[#8F9E8B]/20 overflow-hidden relative order-1 lg:order-2">
          <RoutePath currentStop={currentStop} />
          
          <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 flex gap-2 md:gap-2.5 bg-white/90 backdrop-blur px-4 md:px-6 py-2 md:py-3 rounded-full shadow-xl border border-[#8F9E8B]/20">
            {routeStops.map((_, index) => (
              <motion.div
                key={index}
                className={`w-2.5 md:w-3.5 h-2.5 md:h-3.5 rounded-full ${index <= currentStop ? "bg-[#C8102E]" : "bg-[#6C706C]"}`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.15 }}
              />
            ))}
          </div>
        </div>

        {/* RIGHT - Stop Card - Hidden on mobile */}
        <div className="relative flex-shrink-0 w-full lg:w-auto order-3 hidden lg:block">
          <AnimatePresence mode="wait">
            <RightStopCard
              stop={routeStops[currentStop]}
              onNext={handleNext}
              onPrev={handlePrev}
              isFirst={currentStop === 0}
              isLast={currentStop === routeStops.length - 1}
            />
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Card - shown only on mobile */}
      <div className="lg:hidden px-4 pb-8 order-4 w-full max-w-md mx-auto">
        <AnimatePresence mode="wait">
          <RightStopCard
            stop={routeStops[currentStop]}
            onNext={handleNext}
            onPrev={handlePrev}
            isFirst={currentStop === 0}
            isLast={currentStop === routeStops.length - 1}
          />
        </AnimatePresence>
      </div>
    </motion.main>
  );
}