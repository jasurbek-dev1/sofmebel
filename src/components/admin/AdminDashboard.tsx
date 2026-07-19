import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  LogOut,
  Plus,
  Trash2,
  ExternalLink,
  RefreshCw,
  Loader2,
  X,
  Pencil,
} from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useAdminData } from '../../hooks/useAdminData';
import { formatSoM } from '../../lib/format';
import type { OrderStatus, Product, ProductInput } from '../../types';

const STATUSES: OrderStatus[] = ['Yangi', 'Yasalmoqda', 'Yetkazildi'];
const STATUS_STYLES: Record<string, string> = {
  Yangi: 'bg-accent/10 text-accent',
  Yasalmoqda: 'bg-amber-100 text-amber-700',
  Yetkazildi: 'bg-green-100 text-green-700',
};

type Tab = 'overview' | 'orders' | 'products';

export default function AdminDashboard() {
  const { user, signOut, loading } = useAdminAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('overview');

  if (loading) return null;
  if (!user) return <Navigate to="/admin/login" replace />;

  const handleSignOut = async () => {
    await signOut();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex">
      <aside className="w-64 shrink-0 bg-ink text-white flex flex-col fixed lg:sticky top-0 h-screen">
        <div className="p-6">
          <span className="font-display text-xl font-bold tracking-tightest">
            SOF<span className="text-accent">.</span>MEBEL
          </span>
          <p className="mt-1 text-xs text-white/40">Admin panel</p>
        </div>
        <nav className="flex-1 px-3 space-y-1">
          {[
            { id: 'overview' as Tab, label: 'Umumiy', icon: LayoutDashboard },
            { id: 'orders' as Tab, label: 'Buyurtmalar', icon: ShoppingBag },
            { id: 'products' as Tab, label: 'Mahsulotlar', icon: Package },
          ].map((n) => (
            <button
              key={n.id}
              onClick={() => setTab(n.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${
                tab === n.id ? 'bg-white/10 text-white' : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              <n.icon size={18} />
              {n.label}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium text-white/50 hover:text-white hover:bg-white/5 transition-colors"
          >
            <LogOut size={18} />
            Chiqish
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0 p-6 sm:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {tab === 'overview' && <Overview onGoOrders={() => setTab('orders')} onGoProducts={() => setTab('products')} />}
            {tab === 'orders' && <OrdersTab />}
            {tab === 'products' && <ProductsTab />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

function Overview({ onGoOrders, onGoProducts }: { onGoOrders: () => void; onGoProducts: () => void }) {
  const { orders, products, loading, error } = useAdminData();
  const newOrders = orders.filter((o) => o.status === 'Yangi');
  const revenue = orders
    .filter((o) => o.status === 'Yetkazildi')
    .reduce((s, o) => s + o.total, 0);

  return (
    <div>
      <h1 className="font-display text-3xl font-bold tracking-tight">Umumiy koʻrinish</h1>
      <p className="mt-1 text-sm text-ink/55">Doʻkoningiz holati real vaqtda.</p>

      {error && <p className="mt-4 text-sm text-accent">{error}</p>}

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Jami buyurtmalar', value: orders.length, icon: ShoppingBag, accent: false },
          { label: 'Yangi buyurtmalar', value: newOrders.length, icon: Package, accent: true },
          { label: 'Mahsulotlar', value: products.length, icon: Package, accent: false },
          { label: 'Yetkazilgan daromad', value: formatSoM(revenue), icon: LayoutDashboard, accent: false },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl bg-white p-5 border border-black/5">
            <div className={`grid place-items-center h-10 w-10 rounded-xl ${s.accent ? 'bg-accent text-white' : 'bg-ink/5 text-ink'}`}>
              <s.icon size={18} />
            </div>
            <p className="mt-4 text-2xl font-bold tracking-tight">{s.value}</p>
            <p className="text-xs text-ink/50 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid lg:grid-cols-2 gap-5">
        <button onClick={onGoOrders} className="text-left rounded-2xl bg-white p-6 border border-black/5 hover:border-accent/20 transition-colors">
          <ShoppingBag size={22} className="text-accent" />
          <h3 className="mt-3 font-display text-xl font-semibold">Buyurtmalarni boshqarish</h3>
          <p className="mt-1 text-sm text-ink/55">Yangi buyurtmalarni koʻring va holatini yangilang.</p>
        </button>
        <button onClick={onGoProducts} className="text-left rounded-2xl bg-white p-6 border border-black/5 hover:border-accent/20 transition-colors">
          <Package size={22} className="text-accent" />
          <h3 className="mt-3 font-display text-xl font-semibold">Mahsulotlar CRUD</h3>
          <p className="mt-1 text-sm text-ink/55">Yangi mebel qoʻshing, narxlarni tahrirlang.</p>
        </button>
      </div>

      {loading && (
        <div className="mt-8 flex items-center gap-2 text-sm text-ink/40">
          <Loader2 size={14} className="animate-spin" /> Yuklanmoqda…
        </div>
      )}
    </div>
  );
}

function OrdersTab() {
  const { orders, loading, error, updateOrderStatus, refresh } = useAdminData();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Buyurtmalar</h1>
          <p className="mt-1 text-sm text-ink/55">Mijozlardan tushgan buyurtmalar.</p>
        </div>
        <button onClick={refresh} className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white border border-ink/10 text-sm font-medium hover:bg-black/5">
          <RefreshCw size={15} /> Yangilash
        </button>
      </div>

      {error && <p className="mt-4 text-sm text-accent">{error}</p>}

      <div className="mt-6 rounded-2xl bg-white border border-black/5 overflow-hidden">
        {loading ? (
          <div className="p-10 flex items-center justify-center gap-2 text-sm text-ink/40">
            <Loader2 size={16} className="animate-spin" /> Yuklanmoqda…
          </div>
        ) : orders.length === 0 ? (
          <div className="p-12 text-center text-sm text-ink/40">Hozircha buyurtmalar yoʻq.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-black/5 text-left text-xs uppercase tracking-wider text-ink/40">
                  <th className="px-5 py-3.5 font-medium">Mijoz</th>
                  <th className="px-5 py-3.5 font-medium">Telefon</th>
                  <th className="px-5 py-3.5 font-medium">Manzil</th>
                  <th className="px-5 py-3.5 font-medium">Mahsulot</th>
                  <th className="px-5 py-3.5 font-medium">Oʻlcham</th>
                  <th className="px-5 py-3.5 font-medium">Summa</th>
                  <th className="px-5 py-3.5 font-medium">Holat</th>
                  <th className="px-5 py-3.5 font-medium">Telegram</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-b border-black/5 last:border-0 hover:bg-neutral-50/60">
                    <td className="px-5 py-4">
                      <p className="font-medium">{o.customer_name}</p>
                      <p className="text-xs text-ink/40">{new Date(o.created_at).toLocaleString('ru-RU')}</p>
                    </td>
                    <td className="px-5 py-4 text-ink/70">{o.customer_phone}</td>
                    <td className="px-5 py-4 text-ink/70 max-w-[200px] truncate">{o.customer_address}</td>
                    <td className="px-5 py-4">
                      <div className="space-y-0.5">
                        {o.items.map((i, idx) => (
                          <p key={idx} className="text-xs">
                            {i.name} <span className="text-ink/40">×{i.qty}</span>
                          </p>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      {o.custom_dimensions ? (
                        <span className="text-xs">
                          {o.custom_dimensions.width}×{o.custom_dimensions.height}×{o.custom_dimensions.depth} sm
                        </span>
                      ) : (
                        <span className="text-xs text-ink/30">—</span>
                      )}
                    </td>
                    <td className="px-5 py-4 font-semibold">{formatSoM(o.total)}</td>
                    <td className="px-5 py-4">
                      <select
                        value={o.status}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                        className={`h-9 rounded-full px-3 text-xs font-semibold border-0 cursor-pointer ${STATUS_STYLES[o.status] ?? 'bg-neutral-100'}`}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-4">
                      {o.telegram_sent ? (
                        <span className="text-xs text-green-600">Yuborildi</span>
                      ) : (
                        <span className="text-xs text-ink/30">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function ProductsTab() {
  const { products, categories, loading, error, deleteProduct, createProduct, updateProductPrice, refresh } = useAdminData();
  const [showForm, setShowForm] = useState(false);
  const [editingPrice, setEditingPrice] = useState<Record<string, string>>({});

  const catName = (id: string) => categories.find((c) => c.id === id)?.name ?? '—';

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Mahsulotlar</h1>
          <p className="mt-1 text-sm text-ink/55">Katalogni boshqaring.</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={refresh} className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white border border-ink/10 text-sm font-medium hover:bg-black/5">
            <RefreshCw size={15} /> Yangilash
          </button>
          <button onClick={() => setShowForm(true)} className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-accent text-white text-sm font-semibold hover:bg-accent-dark">
            <Plus size={16} /> Yangi mahsulot
          </button>
        </div>
      </div>

      {error && <p className="mt-4 text-sm text-accent">{error}</p>}

      <div className="mt-6 rounded-2xl bg-white border border-black/5 overflow-hidden">
        {loading ? (
          <div className="p-10 flex items-center justify-center gap-2 text-sm text-ink/40">
            <Loader2 size={16} className="animate-spin" /> Yuklanmoqda…
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-black/5 text-left text-xs uppercase tracking-wider text-ink/40">
                  <th className="px-5 py-3.5 font-medium">Mahsulot</th>
                  <th className="px-5 py-3.5 font-medium">Kategoriya</th>
                  <th className="px-5 py-3.5 font-medium">Narx</th>
                  <th className="px-5 py-3.5 font-medium">Ranglar</th>
                  <th className="px-5 py-3.5 font-medium">Amallar</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-b border-black/5 last:border-0 hover:bg-neutral-50/60">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img src={p.image_url} alt={p.name} className="h-12 w-12 rounded-xl object-cover bg-neutral-100" />
                        <div>
                          <p className="font-medium">{p.name}</p>
                          {p.badge && <span className="text-xs text-accent">{p.badge}</span>}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-ink/70">{catName(p.category_id)}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={editingPrice[p.id] ?? p.base_price}
                          onChange={(e) => setEditingPrice((s) => ({ ...s, [p.id]: e.target.value }))}
                          className="w-28 h-9 rounded-lg border border-ink/10 px-2.5 text-sm focus:outline-none focus:border-ink"
                        />
                        <button
                          onClick={() => {
                            const v = Number(editingPrice[p.id] ?? p.base_price);
                            if (v > 0) updateProductPrice(p.id, v);
                          }}
                          className="grid place-items-center h-9 w-9 rounded-lg bg-ink text-white hover:bg-accent"
                        >
                          <Pencil size={14} />
                        </button>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5">
                        {(p.colors ?? []).slice(0, 5).map((c) => (
                          <span key={c.name} className="h-5 w-5 rounded-full border border-black/10" style={{ backgroundColor: c.hex }} title={c.name} />
                        ))}
                        {(p.colors ?? []).length === 0 && <span className="text-xs text-ink/30">—</span>}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => {
                          if (confirm(`"${p.name}" mahsulotini oʻchirish?`)) deleteProduct(p.id);
                        }}
                        className="grid place-items-center h-9 w-9 rounded-lg text-ink/40 hover:text-accent hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AnimatePresence>
        {showForm && (
          <ProductForm
            categories={categories}
            onClose={() => setShowForm(false)}
            onSave={async (input) => {
              await createProduct(input);
              setShowForm(false);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function ProductForm({
  categories,
  onClose,
  onSave,
}: {
  categories: { id: string; name: string }[];
  onClose: () => void;
  onSave: (input: ProductInput) => Promise<void>;
}) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? '');
  const [basePrice, setBasePrice] = useState(5000000);
  const [imageUrl, setImageUrl] = useState('');
  const [imageAlt, setImageAlt] = useState('');
  const [badge, setBadge] = useState('');
  const [colors, setColors] = useState('[]');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      let parsedColors: Product['colors'] = [];
      try {
        parsedColors = colors.trim() ? JSON.parse(colors) : [];
      } catch {
        throw new Error('Ranglar JSON formatda boʻlishi kerak (yoki boʻsh)');
      }
      await onSave({
        category_id: categoryId,
        name,
        description,
        base_price: basePrice,
        image_url: imageUrl,
        image_url_alt: imageAlt || null,
        colors: parsedColors,
        badge: badge || null,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Saqlanmadi');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[90] grid place-items-center p-4">
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={onClose} />
      <motion.form
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        onSubmit={submit}
        className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <button type="button" onClick={onClose} className="absolute top-4 right-4 grid place-items-center h-10 w-10 rounded-full hover:bg-black/5">
          <X size={20} />
        </button>
        <h3 className="font-display text-2xl font-semibold tracking-tight">Yangi mahsulot</h3>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="block sm:col-span-2">
            <span className="block text-xs font-medium text-ink/60 mb-1.5">Nomi</span>
            <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full h-12 rounded-xl border border-ink/15 px-4 text-sm focus:outline-none focus:border-ink" />
          </label>
          <label className="block sm:col-span-2">
            <span className="block text-xs font-medium text-ink/60 mb-1.5">Tavsif</span>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm focus:outline-none focus:border-ink resize-none" />
          </label>
          <label className="block">
            <span className="block text-xs font-medium text-ink/60 mb-1.5">Kategoriya</span>
            <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="w-full h-12 rounded-xl border border-ink/15 px-3 text-sm focus:outline-none focus:border-ink">
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="block text-xs font-medium text-ink/60 mb-1.5">Bazaviy narx (soʻm)</span>
            <input type="number" value={basePrice} onChange={(e) => setBasePrice(Number(e.target.value))} min={0} className="w-full h-12 rounded-xl border border-ink/15 px-4 text-sm focus:outline-none focus:border-ink" />
          </label>
          <label className="block">
            <span className="block text-xs font-medium text-ink/60 mb-1.5">Asosiy rasm URL</span>
            <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} required placeholder="https://images.pexels.com/…" className="w-full h-12 rounded-xl border border-ink/15 px-4 text-sm focus:outline-none focus:border-ink" />
          </label>
          <label className="block">
            <span className="block text-xs font-medium text-ink/60 mb-1.5">Ikkinchi rasm URL (ixtiyoriy)</span>
            <input value={imageAlt} onChange={(e) => setImageAlt(e.target.value)} placeholder="https://…" className="w-full h-12 rounded-xl border border-ink/15 px-4 text-sm focus:outline-none focus:border-ink" />
          </label>
          <label className="block">
            <span className="block text-xs font-medium text-ink/60 mb-1.5">Badge (ixtiyoriy)</span>
            <input value={badge} onChange={(e) => setBadge(e.target.value)} placeholder="Yangi / Chegirma" className="w-full h-12 rounded-xl border border-ink/15 px-4 text-sm focus:outline-none focus:border-ink" />
          </label>
          <label className="block sm:col-span-2">
            <span className="block text-xs font-medium text-ink/60 mb-1.5">Ranglar (JSON, ixtiyoriy)</span>
            <textarea value={colors} onChange={(e) => setColors(e.target.value)} rows={3} placeholder='[{"name":"Bej","hex":"#d9c5b2","image_url":"…","price_modifier":0}]' className="w-full rounded-xl border border-ink/15 px-4 py-3 text-xs font-mono focus:outline-none focus:border-ink resize-none" />
          </label>
        </div>

        {error && <p className="mt-4 text-sm text-accent bg-red-50 rounded-xl px-4 py-3">{error}</p>}

        <button type="submit" disabled={saving} className="mt-6 w-full h-13 py-3.5 rounded-full bg-accent text-white text-sm font-semibold hover:bg-accent-dark transition-colors active:scale-[0.98] disabled:opacity-50 inline-flex items-center justify-center gap-2">
          {saving ? <Loader2 size={16} className="animate-spin" /> : null}
          {saving ? 'Saqlanmoqda…' : 'Mahsulotni qoʻshish'}
        </button>
      </motion.form>
    </div>
  );
}
