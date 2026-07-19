/*
# SOF MEBEL — Furniture Catalog Schema (single-tenant, no auth)

1. Purpose
   - Premium furniture e-commerce catalog for the brand "SOF MEBEL".
   - Single-tenant: no sign-in screen. The anon-key frontend reads the catalog
     and writes orders. All data is intentionally public/shared.

2. New Tables
   - `categories`
     - id (uuid, pk)
     - slug (text, unique) — e.g. "yumshoq-mebellar"
     - name (text) — display name in Uzbek
     - created_at (timestamptz)
   - `products`
     - id (uuid, pk)
     - category_id (uuid, fk -> categories.id)
     - name (text)
     - description (text)
     - base_price (integer) — price in Uzbek so'm
     - image_url (text) — primary Pexels image
     - image_url_alt (text) — secondary angle for hover reveal
     - colors (jsonb) — array of {name, hex, image_url, price_modifier}
     - badge (text, nullable) — e.g. "Yangi", "Chegirma"
     - created_at (timestamptz)
   - `orders`
     - id (uuid, pk)
     - customer_name (text)
     - customer_phone (text)
     - customer_address (text)
     - items (jsonb) — array of {product_id, name, color, price, qty}
     - total (integer)
     - telegram_sent (boolean, default false)
     - created_at (timestamptz)

3. Security
   - RLS enabled on all tables.
   - categories + products: public read (anon + authenticated), no writes from anon.
   - orders: anon + authenticated can INSERT (checkout flow) and SELECT their own
     by created_at window; for simplicity of this no-auth demo, INSERT is open and
     SELECT is open to anon/authenticated since there is no owner concept.

4. Important Notes
   - All money values are integers in so'm to avoid float issues.
   - `colors` jsonb lets each product carry its own swatch list with per-color
     image and price modifier, enabling instant image+price swap in the UI.
*/

CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_read_categories" ON categories;
CREATE POLICY "anon_read_categories" ON categories FOR SELECT
  TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  base_price integer NOT NULL,
  image_url text NOT NULL,
  image_url_alt text,
  colors jsonb NOT NULL DEFAULT '[]'::jsonb,
  badge text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_read_products" ON products;
CREATE POLICY "anon_read_products" ON products FOR SELECT
  TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  customer_address text NOT NULL,
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  total integer NOT NULL DEFAULT 0,
  telegram_sent boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_orders" ON orders;
CREATE POLICY "anon_insert_orders" ON orders FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_read_orders" ON orders;
CREATE POLICY "anon_read_orders" ON orders FOR SELECT
  TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS products_category_id_idx ON products(category_id);
