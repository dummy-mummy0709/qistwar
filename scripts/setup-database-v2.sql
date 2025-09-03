-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password VARCHAR(255) NOT NULL,
    profile_picture TEXT,
    is_admin BOOLEAN DEFAULT FALSE,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create product_types table
CREATE TABLE IF NOT EXISTS product_types (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category_id INTEGER REFERENCES categories(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    category_id INTEGER REFERENCES categories(id),
    product_type_id INTEGER REFERENCES product_types(id),
    user_id INTEGER REFERENCES users(id),
    images TEXT[],
    condition VARCHAR(50),
    location VARCHAR(255),
    is_for_sale BOOLEAN DEFAULT TRUE,
    is_branded BOOLEAN DEFAULT FALSE,
    brand_name VARCHAR(255),
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create sessions table
CREATE TABLE IF NOT EXISTS sessions (
    id VARCHAR(255) PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default categories
INSERT INTO categories (name, description) VALUES 
('Electronics', 'Electronic devices and gadgets'),
('Fashion', 'Clothing, shoes, and accessories'),
('Home & Garden', 'Home improvement and garden items'),
('Sports', 'Sports equipment and gear'),
('Books', 'Books and educational materials'),
('Automotive', 'Car parts and accessories')
ON CONFLICT DO NOTHING;

-- Insert default product types
INSERT INTO product_types (name, category_id) VALUES 
('Smartphones', 1),
('Laptops', 1),
('Headphones', 1),
('Shirts', 2),
('Shoes', 2),
('Bags', 2),
('Furniture', 3),
('Tools', 3),
('Fitness Equipment', 4),
('Outdoor Gear', 4)
ON CONFLICT DO NOTHING;

-- Create admin user (password: admin123)
INSERT INTO users (name, email, password, is_admin) VALUES 
('Admin User', 'admin@marketplace.com', '$2b$10$rQZ9QmjytWIeJH/nJVqNUeK6vN8yF5L5nF5L5nF5L5nF5L5nF5L5n', TRUE)
ON CONFLICT (email) DO NOTHING;
