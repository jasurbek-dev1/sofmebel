import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Mail, Loader2, ArrowRight } from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';

export default function AdminLogin() {
  const { signIn, user, loading } = useAdminAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@sofmebel.uz');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (loading) return null;
  if (user) return <Navigate to="/admin/dashboard" replace />;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const { error } = await signIn(email.trim(), password);
    setSubmitting(false);
    if (error) setError(error);
    else navigate('/admin/dashboard');
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white">
      <div className="hidden lg:flex flex-col justify-between p-12 bg-ink text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative z-10">
          <span className="font-display text-3xl font-bold tracking-tightest">
            SOF<span className="text-accent">.</span>MEBEL
          </span>
        </div>
        <div className="relative z-10">
          <h1 className="font-display text-4xl font-bold tracking-tightest leading-tight">
            Admin panelga<br />xush kelibsiz
          </h1>
          <p className="mt-4 text-white/60 max-w-sm">
            Buyurtmalarni boshqaring, mahsulotlarni qoʻshing va doʻkoningizni bir joydan nazorat qiling.
          </p>
        </div>
        <div className="relative z-10 text-xs text-white/40">© 2024 SOF MEBEL</div>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm"
        >
          <div className="lg:hidden mb-8">
            <span className="font-display text-2xl font-bold tracking-tightest">
              SOF<span className="text-accent">.</span>MEBEL
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight">Tizimga kirish</h2>
          <p className="mt-2 text-sm text-ink/55">Administrator huquqlarida kirish.</p>

          <form onSubmit={submit} className="mt-8 space-y-4">
            <label className="block">
              <span className="block text-xs font-medium text-ink/60 mb-1.5">Email</span>
              <div className="relative">
                <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/30" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full h-12 rounded-xl border border-ink/15 pl-11 pr-4 text-sm focus:outline-none focus:border-ink focus:ring-2 focus:ring-ink/5 transition"
                />
              </div>
            </label>
            <label className="block">
              <span className="block text-xs font-medium text-ink/60 mb-1.5">Parol</span>
              <div className="relative">
                <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/30" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full h-12 rounded-xl border border-ink/15 pl-11 pr-4 text-sm focus:outline-none focus:border-ink focus:ring-2 focus:ring-ink/5 transition"
                />
              </div>
            </label>

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-sm text-accent bg-red-50 rounded-xl px-4 py-3"
              >
                {error}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 h-13 py-3.5 rounded-full bg-accent text-white text-sm font-semibold hover:bg-accent-dark transition-colors active:scale-[0.98] disabled:opacity-50"
            >
              {submitting ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
              {submitting ? 'Kirilmoqda…' : 'Kirish'}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-ink/40">
            Demo: admin@sofmebel.uz
          </p>
        </motion.div>
      </div>
    </div>
  );
}
