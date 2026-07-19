import { motion } from 'framer-motion';

const STATS = [
  { value: '12+', label: 'Yillik tajriba' },
  { value: '50k+', label: 'Mamnun mijoz' },
  { value: '200+', label: 'Mebel modeli' },
  { value: '5 yil', label: 'Kafolat' },
];

export default function About() {
  return (
    <section id="biz-haqimizda" className="py-24 sm:py-32">
      <div className="mx-auto max-w-8xl px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="relative aspect-[4/5] rounded-3xl overflow-hidden"
        >
          <img
            src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="SOF MEBEL ustaxonasi"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            Biz haqimizda
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tightest text-balance">
            Mebel — bu sanʻat. Biz uni yaratamiz.
          </h2>
          <p className="mt-6 text-ink/60 leading-relaxed max-w-lg">
            SOF MEBEL 2012-yildan beri Oʻzbekiston bozorida premium zamonaviy mebel ishlab
            chiqaradi. Skandinav estetikasi, tabiiy materiallar va sharqona qulaylikni birlashtirib,
            har bir mahsulotni sizning uyingizga munosib tarzda yaratamiz.
          </p>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-bold tracking-tight">{s.value}</p>
                <p className="mt-1 text-xs text-ink/50">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
