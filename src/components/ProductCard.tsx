import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check, Ruler, Calculator } from 'lucide-react';
import type { Product } from '../types';
import { formatSoM, installmentPerMonth } from '../lib/format';
import { useCart } from '../context/CartContext';

type Props = {
  product: Product;
  onCustomOrder: (product: Product) => void;
};

export default function ProductCard({ product, onCustomOrder }: Props) {
  const { add } = useCart();
  const colors = product.colors ?? [];
  const [colorIdx, setColorIdx] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);

  const activeColor = colors[colorIdx];
  const price = product.base_price + (activeColor?.price_modifier ?? 0);
  const installment = installmentPerMonth(price);
  const shownImage = activeColor?.image_url || product.image_url;
  const altImage = product.image_url_alt || product.image_url;

  const handleAdd = () => {
    add({
      product_id: product.id,
      name: product.name,
      color_name: activeColor?.name ?? 'Standart',
      unit_price: price,
      qty: 1,
      image_url: shownImage,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col rounded-3xl bg-white border border-black/5 overflow-hidden hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.18)] transition-shadow duration-500"
    >
      <div
        className="relative aspect-[4/5] overflow-hidden bg-neutral-100"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <AnimatePresence mode="popLayout">
          <motion.img
            key={shownImage}
            src={shownImage}
            alt={product.name}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        </AnimatePresence>

        <AnimatePresence>
          {hovered && altImage !== shownImage && (
            <motion.img
              key={altImage}
              src={altImage}
              alt=""
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
          )}
        </AnimatePresence>

        {product.badge && (
          <span className="absolute top-4 left-4 z-10 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold text-white">
            {product.badge}
          </span>
        )}

        <button
          onClick={() => onCustomOrder(product)}
          className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/85 backdrop-blur px-3.5 py-2 text-xs font-medium text-ink hover:bg-white transition-colors opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 duration-300"
        >
          <Ruler size={14} />
          Oʻlchamlarni hisoblash
        </button>
      </div>

      <div className="flex flex-col gap-4 p-5">
        <div>
          <h3 className="font-display text-xl font-semibold tracking-tight">{product.name}</h3>
          <p className="mt-1 text-sm text-ink/55 leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>

        {colors.length > 0 && (
          <div className="flex items-center gap-2.5">
            {colors.map((c, i) => (
              <button
                key={c.name}
                onClick={() => setColorIdx(i)}
                aria-label={c.name}
                title={c.name}
                className={`relative h-7 w-7 rounded-full transition-transform ${
                  i === colorIdx ? 'scale-110' : 'hover:scale-105'
                }`}
                style={{ backgroundColor: c.hex, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.12)' }}
              >
                {i === colorIdx && (
                  <span className="absolute -inset-1 rounded-full ring-1 ring-ink" />
                )}
              </button>
            ))}
            <span className="text-xs text-ink/50">{activeColor?.name}</span>
          </div>
        )}

        <div className="flex items-end justify-between">
          <div>
            <p className="font-semibold text-lg tracking-tight">{formatSoM(price)}</p>
            <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-ink/55">
              <Calculator size={12} />
              Muddatli: oyiga {formatSoM(installment)}
            </p>
          </div>
          <button
            onClick={handleAdd}
            className="relative inline-flex items-center justify-center h-11 w-11 rounded-full bg-ink text-white hover:bg-accent transition-colors active:scale-90"
            aria-label="Savatga qoʻshish"
          >
            <AnimatePresence mode="wait" initial={false}>
              {added ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                >
                  <Check size={18} />
                </motion.span>
              ) : (
                <motion.span
                  key="plus"
                  initial={{ scale: 0, rotate: 30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                >
                  <Plus size={18} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
