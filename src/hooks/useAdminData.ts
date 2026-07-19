import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Category, Order, Product, ProductInput } from '../types';

export function useAdminData() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    const [o, p, c] = await Promise.all([
      supabase.from('orders').select('*').order('created_at', { ascending: false }),
      supabase.from('products').select('*').order('created_at', { ascending: false }),
      supabase.from('categories').select('*').order('created_at', { ascending: true }),
    ]);
    if (o.error || p.error || c.error) {
      setError(o.error?.message || p.error?.message || c.error?.message || 'Xatolik');
    } else {
      setOrders(o.data as Order[]);
      setProducts(p.data as Product[]);
      setCategories(c.data as Category[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
    const sub = supabase
      .channel('admin-orders')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => refresh())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, () => refresh())
      .subscribe();
    return () => {
      supabase.removeChannel(sub);
    };
  }, [refresh]);

  const updateOrderStatus = async (id: string, status: string) => {
    await supabase.from('orders').update({ status }).eq('id', id);
  };

  const deleteProduct = async (id: string) => {
    await supabase.from('products').delete().eq('id', id);
  };

  const createProduct = async (input: ProductInput) => {
    const { error } = await supabase.from('products').insert(input);
    if (error) throw error;
  };

  const updateProductPrice = async (id: string, base_price: number) => {
    await supabase.from('products').update({ base_price }).eq('id', id);
  };

  return {
    orders,
    products,
    categories,
    loading,
    error,
    refresh,
    updateOrderStatus,
    deleteProduct,
    createProduct,
    updateProductPrice,
  };
}
