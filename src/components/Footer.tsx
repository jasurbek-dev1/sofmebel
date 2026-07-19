import { Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-black/5 py-10">
      <div className="mx-auto max-w-8xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-display text-lg font-bold tracking-tightest">
          SOF<span className="text-accent">.</span>MEBEL
        </span>
        <p className="text-xs text-ink/40">© 2024 SOF MEBEL. Barcha huquqlar himoyalangan.</p>
        <a
          href="tel:+998712000000"
          className="inline-flex items-center gap-2 text-sm text-ink/60 hover:text-ink"
        >
          <Phone size={14} />
          +998 71 200 00 00
        </a>
      </div>
    </footer>
  );
}
