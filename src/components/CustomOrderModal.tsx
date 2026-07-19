import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Ruler, Calculator, CheckCircle2, Loader2 } from 'lucide-react';
import type { Product } from '../types';
import { formatSoM, installmentPerMonth, buildTelegramOrderUrl } from '../lib/format';
import { supabase } from '../lib/supabase';

type Props = {
  product: Product | null;
  onClose: () => void;
};

const MATERIAL_RATE = 45000;

export default function CustomOrderModal({ product, onClose }: Props) {
  const [width, setWidth] = useState(200);
  const [height, setHeight] = useState(90);
  const [depth, setDepth] = useState(90);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (product) {
      setWidth(200);
      setHeight(90);
      setDepth(90);
      setDone(false);
      setError(null);
    }
  }, [product]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const volume = (width * height * depth) / 1_000_000;
  const base = product?.base_price ?? 0;
  const customPrice = Math.round(base + volume * MATERIAL_RATE);
  const installment = installmentPerMonth(customPrice);

  const submit = async () => {
    if (!product || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const dims = { width, height, depth, custom_price: customPrice };
      const { data: inserted, error: dbError } = await supabase
        .from('orders')
        .insert({
          customer_name: 'Maxsus buyurtma',
          customer_phone: '—',
          customer_address: '—',
          items: [{ product_id: product.id, name: product.name, color_name: 'Maxsus', unit_price: customPrice, qty: 1, image_url: product.image_url }],
          total: customPrice,
          custom_dimensions: dims,
        })
        .select()
        .single();
      if (dbError) throw dbError;

      const fnUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/notify-telegram`;
      fetch(fnUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}` },
        body: JSON.stringify({ order_id: inserted.id }),
      }).catch(() => {});

      const tgUrl = buildTelegramOrderUrl({
        customer_name: 'Maxsus buyurtma',
        customer_phone: '—',
        customer_address: '—',
        items: [{ name: `${product.name} (Maxsus)`, color_name: `${width}×${height}×${depth} sm`, unit_price: customPrice, qty: 1 }],
        total: customPrice,
      });
      window.open(tgUrl, '_blank', 'noopener,noreferrer');
      setDone(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Buyurtma saqlanmadi');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] grid place-items-center p-4"
        >
          <div
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 grid place-items-center h-10 w-10 rounded-full hover:bg-black/5"
              aria-label="Yopish"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-2 text-accent">
              <Ruler size={18} />
              <span className="text-xs font-semibold uppercase tracking-widest">
                Oʻlchamlarni hisoblash
              </span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
              {product.name} — individual oʻlcham
            </h3>
            <p className="mt-1.5 text-sm text-ink/55">
              Oʻzingizga mos oʻlchamlarni kiriting. Narx hajmga qarab avtomatik hisoblanadi.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { label: 'Eni (sm)', value: width, set: setWidth },
                { label: 'Baland (sm)', value: height, set: setHeight },
                { label: 'Chuqur (sm)', value: depth, set: setDepth },
              ].map((f) => (
                <label key={f.label} className="block">
                  <span className="block text-xs font-medium text-ink/60 mb-1.5">{f.label}</span>
                  <input
                    type="number"
                    min={10}
                    max={500}
                    value={f.value}
                    onChange={(e) => f.set(Math.max(10, Math.min(500, Number(e.target.value) || 0)))}
                    className="w-full h-12 rounded-xl border border-ink/15 px-3 text-base font-medium focus:outline-none focus:border-ink focus:ring-2 focus:ring-ink/5 transition"
                  />
                </label>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-neutral-50 p-5">
              <div className="flex items-center justify-between text-sm text-ink/60">
                <span>Hajm</span>
                <span className="font-medium text-ink">{volume.toFixed(2)} m³</span>
              </div>
              <div className="mt-4 flex items-end justify-between">
                <div>
                  <p className="text-xs text-ink/50">Hisoblangan narx</p>
                  <p className="font-display text-3xl font-bold tracking-tight">
                    {formatSoM(customPrice)}
                  </p>
                </div>
                <p className="inline-flex items-center gap-1 text-xs text-ink/55">
                  <Calculator size={12} />
                  Oyiga {formatSoM(installment)}
                </p>
              </div>
            </div>

            {error && <p className="mt-4 text-xs text-accent">{error}</p>}

            {done ? (
              <div className="mt-6 flex flex-col items-center gap-3 py-4 text-center">
                <div className="grid place-items-center h-14 w-14 rounded-full bg-green-50 text-green-600">
                  <CheckCircle2 size={32} />
                </div>
                <p className="text-sm font-medium">Maxsus buyurtmangiz qabul qilindi!</p>
                <button
                  onClick={onClose}
                  className="mt-1 inline-flex items-center h-11 px-5 rounded-full bg-ink text-white text-sm font-semibold"
                >
                  Yopish
                </button>
              </div>
            ) : (
              <button
                onClick={submit}
                disabled={submitting}
                className="mt-6 w-full h-13 py-3.5 rounded-full bg-accent text-white text-sm font-semibold hover:bg-accent-dark transition-colors active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
              >
                {submitting ? <Loader2 size={16} className="animate-spin" /> : null}
                {submitting ? 'Yuborilmoqda…' : 'Buyurtmani tasdiqlash'}
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
