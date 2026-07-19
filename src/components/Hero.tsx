import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';

const HOTSPOTS = [
  { x: '32%', y: '58%', label: 'Nordic Divan', price: "9 800 000 so'm" },
  { x: '68%', y: '42%', label: 'Aalto Kreslo', price: "3 200 000 so'm" },
  { x: '52%', y: '78%', label: 'Forma Stoli', price: "6 900 000 so'm" },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 will-change-transform">
        <img
          src="https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=1800"
          alt="Premium zamonaviy mebel"
          className="h-[115%] w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-white/20" />
      </motion.div>

      <motion.div
        style={{ y: yText, opacity }}
        className="relative z-10 h-full mx-auto max-w-8xl px-5 sm:px-8 flex flex-col justify-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 self-start rounded-full bg-ink/5 backdrop-blur px-4 py-1.5 text-xs font-medium text-ink/70"
        >
          <Sparkles size={14} className="text-accent" />
          Premium zamonaviy mebel kolleksiyasi
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-3xl font-display text-5xl sm:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tightest text-balance"
        >
          SOF MEBEL
          <span className="block text-ink/80">Uyingizga</span>
          <span className="block">
            'Soflik' <span className="text-accent">Olib Kiring!</span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-7 max-w-md text-base sm:text-lg text-ink/70 leading-relaxed"
        >
          Skandinav estetikasi va sharqona qulaylik. Muddatli toʻlov, tezkor yetkazib berish va
          individual oʻlchamlar — barchasi bir joyda.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <a
            href="#katalog"
            className="inline-flex items-center h-13 px-7 py-3.5 rounded-full bg-accent text-white text-sm font-semibold hover:bg-accent-dark transition-colors active:scale-95"
          >
            Katalogni koʻrish
          </a>
          <a
            href="#xizmatlar"
            className="inline-flex items-center h-13 px-7 py-3.5 rounded-full bg-white/70 backdrop-blur text-ink text-sm font-semibold border border-ink/10 hover:bg-white transition-colors"
          >
            Xizmatlar
          </a>
        </motion.div>
      </motion.div>

      {HOTSPOTS.map((h, i) => (
        <motion.div
          key={h.label}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1 + i * 0.2 }}
          style={{ left: h.x, top: h.y }}
          className="absolute z-20 hidden md:block group"
        >
          <span className="relative grid place-items-center">
            <span className="h-3 w-3 rounded-full bg-accent ring-4 ring-accent/20 animate-pulse" />
            <span className="absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-ink/90 backdrop-blur px-3 py-2 text-white opacity-0 translate-x-2 pointer-events-none transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
              <span className="block text-[11px] font-semibold">{h.label}</span>
              <span className="block text-[10px] text-white/70">{h.price}</span>
            </span>
          </span>
        </motion.div>
      ))}

      <motion.div
        style={{ opacity }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-ink/50"
      >
        <span className="text-[11px] uppercase tracking-widest">Aylantiring</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ArrowDown size={16} />
        </motion.span>
      </motion.div>
    </section>
  );
}
