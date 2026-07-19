import { Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AdminAuthProvider } from './context/AdminAuthContext';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import ProductCard from './components/ProductCard';
import CustomOrderModal from './components/CustomOrderModal';
import Cart from './components/Cart';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import { useCatalog } from './hooks/useCatalog';
import { useMemo, useState } from 'react';
import type { Product } from './types';

function Catalog() {
  const { categories, products, loading, error } = useCatalog();
  const [active, setActive] = useState('all');
  const [customProduct, setCustomProduct] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    if (active === 'all') return products;
    const catId = categories.find((c) => c.slug === active)?.id ?? '';
    return products.filter((p) => p.category_id === catId);
  }, [products, active, categories]);

  return (
    <section id="katalog" className="py-24 sm:py-32">
      <div className="mx-auto max-w-8xl px-5 sm:px-8">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">Katalog</p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tightest">
                Kolleksiyamiz
              </h2>
            </div>
            <CategoryFilter categories={categories} active={active} onChange={setActive} />
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-3xl bg-neutral-100 animate-pulse overflow-hidden"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="aspect-[4/5] bg-neutral-200/70" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 w-2/3 rounded bg-neutral-200/70" />
                    <div className="h-4 w-1/2 rounded bg-neutral-200/70" />
                    <div className="h-9 w-full rounded bg-neutral-200/70" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="rounded-3xl bg-red-50 p-8 text-center">
              <p className="text-sm text-accent">{error}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} onCustomOrder={setCustomProduct} />
              ))}
            </div>
          )}
        </div>
      </div>

      <CustomOrderModal product={customProduct} onClose={() => setCustomProduct(null)} />
    </section>
  );
}

function Storefront() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Hero />
          <Catalog />
          <Services />
          <About />
          <Contact />
        </main>
        <Footer />
        <Cart />
      </div>
    </CartProvider>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Storefront />} />
      <Route
        path="/admin/login"
        element={
          <AdminAuthProvider>
            <AdminLogin />
          </AdminAuthProvider>
        }
      />
      <Route
        path="/admin/dashboard"
        element={
          <AdminAuthProvider>
            <AdminDashboard />
          </AdminAuthProvider>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
