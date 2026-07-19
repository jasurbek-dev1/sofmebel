import { motion } from 'framer-motion';
import { Truck, CreditCard, Ruler, ShieldCheck } from 'lucide-react';

const SERVICES = [
  {
    icon: Truck,
    title: 'Tezkor yetkazib berish',
    desc: 'Toshkent boʻylab 24 soat, viloyatlarga 2-4 kun. Bepurkun montaj.',
  },
  {
    icon: CreditCard,
    title: 'Muddatli toʻlov',
    desc: '12 oygacha foizsiz. Oyiga 1 200 000 soʻmdan boshlab.',
  },
  {
    icon: Ruler,
    title: 'Individual oʻlcham',
    desc: 'Sizning oʻlchamingiz boʻyicha ishlab chiqarish.',
  },
  {
    icon: ShieldCheck,
    title: 'Kafolat 5 yil',
    desc: 'Har bir mebelga rasmiy kafolat va sifat nazorati.',
  },
];

export default function Services() {
  return (
    <section id="xizmatlar" className="py-24 sm:py-32 bg-neutral-50">
      <div className="mx-auto max-w-8xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Xizmatlar</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tightest">
            Siz uchun gʻamxoʻrlik
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group rounded-3xl bg-white p-7 border border-black/5 hover:border-accent/20 hover:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.15)] transition-all duration-500"
            >
              <div className="grid place-items-center h-12 w-12 rounded-2xl bg-ink text-white group-hover:bg-accent transition-colors duration-300">
                <s.icon size={22} strokeWidth={1.6} />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-sm text-ink/55 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
