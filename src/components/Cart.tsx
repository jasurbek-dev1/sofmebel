import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, Send, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { supabase } from '../lib/supabase';
import { formatSoM, buildTelegramOrderUrl } from '../lib/format';

type FormState = { name: string; phone: string; address: string };

export default function Cart() {
  const { items, isOpen, close, setQty, remove, total, clear, count } = useCart();
  const [form, setForm] = useState<FormState>({ name: '', phone: '', address: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setSuccess(false);
      setError(null);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  const valid = form.name.trim() && form.phone.trim() && form.address.trim() && items.length > 0;

  const checkout = async () => {
    if (!valid || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const { data: inserted, error: dbError } = await supabase
        .from('orders')
        .insert({
          customer_name: form.name.trim(),
          customer_phone: form.phone.trim(),
          customer_address: form.address.trim(),
          items,
          total,
        })
        .select()
        .single();
      if (dbError) throw dbError;

      const fnUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/notify-telegram`;
      fetch(fnUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ order_id: inserted.id }),
      }).catch(() => {});

      const tgUrl = buildTelegramOrderUrl({
        customer_name: form.name.trim(),
        customer_phone: form.phone.trim(),
        customer_address: form.address.trim(),
        items,
        total,
      });
      window.open(tgUrl, '_blank', 'noopener,noreferrer');

      setSuccess(true);
      clear();
      setForm({ name: '', phone: '', address: '' });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Buyurtma yuborilmadi. Qayta urinib koʻring.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[70] bg-ink/40 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="fixed top-0 right-0 bottom-0 z-[80] w-full sm:w-[440px] bg-white flex flex-col"
          >
            <header className="flex items-center justify-between px-6 py-5 border-b border-black/5">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} />
                <h2 className="font-display text-lg font-semibold tracking-tight">
                  Savat {count > 0 && <span className="text-ink/40">({count})</span>}
                </h2>
              </div>
              <button
                onClick={close}
                className="grid place-items-center h-10 w-10 rounded-full hover:bg-black/5"
                aria-label="Yopish"
              >
                <X size={20} />
              </button>
            </header>

            {success ? (
              <div className="flex-1 grid place-items-center p-8 text-center">
                <div>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className="mx-auto grid place-items-center h-16 w-16 rounded-full bg-green-50 text-green-600"
                  >
                    <CheckCircle2 size={36} />
                  </motion.div>
                  <h3 className="mt-5 font-display text-2xl font-semibold">Rahmat!</h3>
                  <p className="mt-2 text-sm text-ink/60 max-w-xs">
                    Buyurtmangiz qabul qilindi. Telegram orqali tasdiqlash uchun yuborildi —
                    tez orada mutaxassis siz bilan bogʻlanadi.
                  </p>
                  <button
                    onClick={close}
                    className="mt-6 inline-flex items-center h-12 px-6 rounded-full bg-ink text-white text-sm font-semibold hover:bg-accent transition-colors"
                  >
                    Davom etish
                  </button>
                </div>
              </div>
            ) : items.length === 0 ? (
              <div className="flex-1 grid place-items-center p-8 text-center">
                <div>
                  <div className="mx-auto grid place-items-center h-16 w-16 rounded-full bg-neutral-100 text-ink/30">
                    <ShoppingBag size={32} />
                  </div>
                  <p className="mt-5 text-sm text-ink/50">Savat boʻsh</p>
                  <button
                    onClick={close}
                    className="mt-5 inline-flex items-center h-11 px-5 rounded-full bg-ink text-white text-sm font-semibold"
                  >
                    Katalogni koʻrish
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.div
                        key={`${item.product_id}-${item.color_name}`}
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex gap-3"
                      >
                        <img
                          src={item.image_url}
                          alt={item.name}
                          className="h-20 w-20 rounded-2xl object-cover bg-neutral-100"
                          loading="lazy"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-medium text-sm truncate">{item.name}</p>
                              <p className="text-xs text-ink/50">{item.color_name}</p>
                            </div>
                            <button
                              onClick={() => remove(item.product_id, item.color_name)}
                              className="grid place-items-center h-8 w-8 rounded-full hover:bg-black/5 text-ink/40 hover:text-accent"
                              aria-label="Oʻchirish"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-ink/10">
                              <button
                                onClick={() => setQty(item.product_id, item.color_name, item.qty - 1)}
                                className="grid place-items-center h-8 w-8 hover:bg-black/5 rounded-l-full"
                                aria-label="Kamaytirish"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="w-8 text-center text-sm font-medium">{item.qty}</span>
                              <button
                                onClick={() => setQty(item.product_id, item.color_name, item.qty + 1)}
                                className="grid place-items-center h-8 w-8 hover:bg-black/5 rounded-r-full"
                                aria-label="Koʻpaytirish"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            <p className="text-sm font-semibold">
                              {formatSoM(item.unit_price * item.qty)}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                <div className="border-t border-black/5 px-6 py-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-ink/60">Umumiy</span>
                    <span className="font-display text-2xl font-bold tracking-tight">
                      {formatSoM(total)}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5">
                    <input
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Ismingiz"
                      className="h-12 rounded-xl border border-ink/15 px-4 text-sm focus:outline-none focus:border-ink focus:ring-2 focus:ring-ink/5 transition"
                    />
                    <input
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      placeholder="Telefon raqami"
                      inputMode="tel"
                      className="h-12 rounded-xl border border-ink/15 px-4 text-sm focus:outline-none focus:border-ink focus:ring-2 focus:ring-ink/5 transition"
                    />
                    <input
                      value={form.address}
                      onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                      placeholder="Yetkazib berish manzili"
                      className="h-12 rounded-xl border border-ink/15 px-4 text-sm focus:outline-none focus:border-ink focus:ring-2 focus:ring-ink/5 transition"
                    />
                  </div>

                  {error && <p className="text-xs text-accent">{error}</p>}

                  <button
                    onClick={checkout}
                    disabled={!valid || submitting}
                    className="w-full inline-flex items-center justify-center gap-2 h-13 py-3.5 rounded-full bg-accent text-white text-sm font-semibold hover:bg-accent-dark transition-colors active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Send size={16} />
                    {submitting ? 'Yuborilmoqda…' : 'Buyurtma berish'}
                  </button>
                  <p className="text-center text-[11px] text-ink/40">
                    Buyurtma Telegram orqali mutaxsisga yuboriladi
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
