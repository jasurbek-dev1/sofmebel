import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="kontakt" className="py-24 sm:py-32 bg-ink text-white">
      <div className="mx-auto max-w-8xl px-5 sm:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Kontakt</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tightest">
            Biz bilan bogʻlaning
          </h2>
          <p className="mt-4 text-white/60 max-w-md leading-relaxed">
            Savollaringiz bormi? Mutaxxislarimiz sizga eng yechim topishga yordam beradi.
          </p>

          <div className="mt-10 space-y-5">
            {[
              { icon: Phone, label: '+998 71 200 00 00' },
              { icon: Mail, label: 'info@sofmebel.uz' },
              { icon: MapPin, label: 'Toshkent sh., Mirzo Ulugʻbek t., Sayilgoh 12' },
            ].map((c) => (
              <div key={c.label} className="flex items-center gap-4">
                <div className="grid place-items-center h-11 w-11 rounded-full bg-white/10">
                  <c.icon size={18} strokeWidth={1.6} />
                </div>
                <span className="text-white/80">{c.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onSubmit={(e) => e.preventDefault()}
          className="rounded-3xl bg-white/5 backdrop-blur p-7 sm:p-8 border border-white/10"
        >
          <div className="grid grid-cols-1 gap-3">
            <input
              placeholder="Ismingiz"
              className="h-12 rounded-xl bg-white/10 border border-white/10 px-4 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-accent transition"
            />
            <input
              placeholder="Telefon"
              inputMode="tel"
              className="h-12 rounded-xl bg-white/10 border border-white/10 px-4 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-accent transition"
            />
            <textarea
              placeholder="Xabaringiz"
              rows={4}
              className="rounded-xl bg-white/10 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-accent transition resize-none"
            />
          </div>
          <button
            type="submit"
            className="mt-4 w-full inline-flex items-center justify-center gap-2 h-13 py-3.5 rounded-full bg-accent text-white text-sm font-semibold hover:bg-accent-dark transition-colors active:scale-[0.98]"
          >
            <Send size={16} />
            Yuborish
          </button>
        </motion.form>
      </div>
    </section>
  );
}
