export type ColorVariant = {
  name: string;
  hex: string;
  image_url: string;
  price_modifier: number;
};

export type Product = {
  id: string;
  category_id: string;
  name: string;
  description: string;
  base_price: number;
  image_url: string;
  image_url_alt: string | null;
  colors: ColorVariant[];
  badge: string | null;
  created_at: string;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  created_at: string;
};

export type CartItem = {
  product_id: string;
  name: string;
  color_name: string;
  unit_price: number;
  qty: number;
  image_url: string;
};

export type OrderStatus = 'Yangi' | 'Yasalmoqda' | 'Yetkazildi';

export type Order = {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  items: CartItem[];
  total: number;
  status: OrderStatus | string;
  custom_dimensions: { width: number; height: number; depth: number; custom_price: number } | null;
  telegram_sent: boolean;
  created_at: string;
};

export type OrderInput = {
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  items: CartItem[];
  total: number;
  custom_dimensions?: { width: number; height: number; depth: number; custom_price: number } | null;
};

export type ProductInput = Omit<Product, 'id' | 'created_at'>;
