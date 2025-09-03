-- Create categories
INSERT INTO categories (id, name, slug, description) VALUES
('cat1', 'Electronics', 'electronics', 'Electronic devices and gadgets'),
('cat2', 'Fashion', 'fashion', 'Clothing and accessories'),
('cat3', 'Home & Garden', 'home-garden', 'Home improvement and garden items'),
('cat4', 'Sports', 'sports', 'Sports equipment and accessories'),
('cat5', 'Books', 'books', 'Books and educational materials'),
('cat6', 'Automotive', 'automotive', 'Car parts and accessories')
ON CONFLICT (slug) DO NOTHING;

-- Create product types
INSERT INTO product_types (id, name, slug) VALUES
('type1', 'Smartphone', 'smartphone'),
('type2', 'Laptop', 'laptop'),
('type3', 'Headphones', 'headphones'),
('type4', 'Clothing', 'clothing'),
('type5', 'Shoes', 'shoes'),
('type6', 'Furniture', 'furniture'),
('type7', 'Tools', 'tools'),
('type8', 'Fitness Equipment', 'fitness-equipment'),
('type9', 'Books', 'books'),
('type10', 'Car Parts', 'car-parts')
ON CONFLICT (slug) DO NOTHING;

-- Create admin user
INSERT INTO users (id, email, name, password, role) VALUES
('admin1', 'admin@marketplace.com', 'Admin User', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ADMIN')
ON CONFLICT (email) DO NOTHING;
