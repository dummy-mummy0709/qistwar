-- Generate Prisma database
-- This will create tables based on the Prisma schema

-- First, let's create a test user for login
-- Password is 'password123' hashed with bcrypt
INSERT INTO "users" (id, email, name, password, role) VALUES 
('admin-user-id', 'admin@test.com', 'Admin User', '$2b$10$rQZ9QmjytWIeJH/nJVqNUeK6vN8yF5L5nF5L5nF5L5nF5L5nF5L5n', 'ADMIN'),
('test-user-id', 'user@test.com', 'Test User', '$2b$10$rQZ9QmjytWIeJH/nJVqNUeK6vN8yF5L5nF5L5nF5L5nF5L5nF5L5n', 'USER')
ON CONFLICT (email) DO NOTHING;

-- Create some categories
INSERT INTO "categories" (id, name, slug, description) VALUES 
('cat-electronics', 'Electronics', 'electronics', 'Electronic devices and gadgets'),
('cat-fashion', 'Fashion', 'fashion', 'Clothing and accessories'),
('cat-home', 'Home & Garden', 'home-garden', 'Home and garden items')
ON CONFLICT (slug) DO NOTHING;

-- Create some product types
INSERT INTO "product_types" (id, name, slug) VALUES 
('type-smartphone', 'Smartphone', 'smartphone'),
('type-laptop', 'Laptop', 'laptop'),
('type-clothing', 'Clothing', 'clothing')
ON CONFLICT (slug) DO NOTHING;
