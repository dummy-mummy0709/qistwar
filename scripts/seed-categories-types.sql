-- Seed default categories
INSERT INTO "public"."categories" ("name", "description") VALUES
  ('Electronics', 'Electronic devices and gadgets'),
  ('Fashion', 'Clothing, shoes, and accessories'),
  ('Home & Garden', 'Home improvement and garden items'),
  ('Sports', 'Sports equipment and gear'),
  ('Books', 'Books and educational materials'),
  ('Automotive', 'Car parts and accessories')
ON CONFLICT ("name") DO NOTHING;

-- Seed product types mapped to categories by name
-- Electronics
INSERT INTO "public"."product_types" ("name", "category_id")
SELECT 'Smartphones', c.id FROM "public"."categories" c WHERE c.name = 'Electronics'
ON CONFLICT ("name") DO NOTHING;

INSERT INTO "public"."product_types" ("name", "category_id")
SELECT 'Laptops', c.id FROM "public"."categories" c WHERE c.name = 'Electronics'
ON CONFLICT ("name") DO NOTHING;

INSERT INTO "public"."product_types" ("name", "category_id")
SELECT 'Headphones', c.id FROM "public"."categories" c WHERE c.name = 'Electronics'
ON CONFLICT ("name") DO NOTHING;

-- Fashion
INSERT INTO "public"."product_types" ("name", "category_id")
SELECT 'Shirts', c.id FROM "public"."categories" c WHERE c.name = 'Fashion'
ON CONFLICT ("name") DO NOTHING;

INSERT INTO "public"."product_types" ("name", "category_id")
SELECT 'Shoes', c.id FROM "public"."categories" c WHERE c.name = 'Fashion'
ON CONFLICT ("name") DO NOTHING;

INSERT INTO "public"."product_types" ("name", "category_id")
SELECT 'Bags', c.id FROM "public"."categories" c WHERE c.name = 'Fashion'
ON CONFLICT ("name") DO NOTHING;

-- Home & Garden
INSERT INTO "public"."product_types" ("name", "category_id")
SELECT 'Furniture', c.id FROM "public"."categories" c WHERE c.name = 'Home & Garden'
ON CONFLICT ("name") DO NOTHING;

INSERT INTO "public"."product_types" ("name", "category_id")
SELECT 'Tools', c.id FROM "public"."categories" c WHERE c.name = 'Home & Garden'
ON CONFLICT ("name") DO NOTHING;

-- Sports
INSERT INTO "public"."product_types" ("name", "category_id")
SELECT 'Fitness Equipment', c.id FROM "public"."categories" c WHERE c.name = 'Sports'
ON CONFLICT ("name") DO NOTHING;

INSERT INTO "public"."product_types" ("name", "category_id")
SELECT 'Outdoor Gear', c.id FROM "public"."categories" c WHERE c.name = 'Sports'
ON CONFLICT ("name") DO NOTHING;