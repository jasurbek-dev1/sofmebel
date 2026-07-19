/*
# SOF MEBEL — Admin backend: order status, custom dimensions, admin CRUD

1. Purpose
   - Support the admin dashboard: order status workflow, custom-dimension orders,
     and authenticated CRUD on products/categories.
   - Orders placed by customers (anon) get a default status of "Yangi".
   - Admins (authenticated) can update order status, and create/edit/delete products.

2. Modified Tables
   - `orders`
     - ADD `status` text NOT NULL DEFAULT 'Yangi'
     - ADD `custom_dimensions` jsonb — optional {width,height,depth,custom_price}
   - `products` — policies added for admin CRUD.
   - `categories` — policies added for admin CRUD.

3. Security changes (RLS policies)
   - `orders`: authenticated UPDATE (admin changes status).
   - `products`: authenticated INSERT / UPDATE / DELETE.
   - `categories`: authenticated INSERT / UPDATE / DELETE.

4. Important Notes
   - Admin identity enforced via Supabase Auth (email/password). Only authenticated
     admin can mutate catalog/orders; anon can still read catalog and insert orders.
*/

ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'Yangi',
  ADD COLUMN IF NOT EXISTS custom_dimensions jsonb DEFAULT NULL;

DROP POLICY IF EXISTS "auth_update_orders" ON orders;
CREATE POLICY "auth_update_orders" ON orders FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_insert_products" ON products;
CREATE POLICY "auth_insert_products" ON products FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_products" ON products;
CREATE POLICY "auth_update_products" ON products FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_products" ON products;
CREATE POLICY "auth_delete_products" ON products FOR DELETE
  TO authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_categories" ON categories;
CREATE POLICY "auth_insert_categories" ON categories FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_categories" ON categories;
CREATE POLICY "auth_update_categories" ON categories FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_categories" ON categories;
CREATE POLICY "categories_auth_delete" ON categories;
CREATE POLICY "auth_delete_categories" ON categories FOR DELETE
  TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS orders_status_idx ON orders(status);
CREATE INDEX IF NOT EXISTS orders_created_at_idx ON orders(created_at DESC);
