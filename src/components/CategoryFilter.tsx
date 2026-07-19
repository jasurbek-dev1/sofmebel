import { motion } from 'framer-motion';
import type { Category } from '../types';

type Props = {
  categories: Category[];
  active: string;
  onChange: (slug: string) => void;
};

export default function CategoryFilter({ categories, active, onChange }: Props) {
  const tabs = [{ slug: 'all', name: 'Hammasi' }, ...categories];

  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
      {tabs.map((t) => {
        const isActive = active === t.slug;
        return (
          <button
            key={t.slug}
            onClick={() => onChange(t.slug)}
            className={`relative h-11 px-5 rounded-full text-sm font-medium transition-colors ${
              isActive ? 'text-white' : 'text-ink/70 hover:text-ink hover:bg-black/5'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="active-tab"
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10">{t.name}</span>
          </button>
        );
      })}
    </div>
  );
}
