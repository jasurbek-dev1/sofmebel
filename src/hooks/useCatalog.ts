import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Category, Product } from '../types';

export function useCatalog() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      const [catRes, prodRes] = await Promise.all([
        supabase.from('categories').select('*').order('created_at', { ascending: true }),
        supabase.from('products').select('*').order('created_at', { ascending: false }),
      ]);
      if (!active) return;
      if (catRes.error || prodRes.error) {
        setError(catRes.error?.message || prodRes.error?.message || 'Maʻlumot yuklanmadi');
      } else {
        setCategories(catRes.data as Category[]);
        setProducts(prodRes.data as Product[]);
      }
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  return { categories, products, loading, error };
}
