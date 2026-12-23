DROP DATABASE IF EXISTS online_shop;
CREATE DATABASE online_shop;
USE online_shop;

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  stock INT NOT NULL
);

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO products (name, price, stock) VALUES
  ('Notebook', 3.50, 20),
  ('Backpack', 45.00, 3),
  ('Pen', 1.20, 0),
  ('Desk lamp', 29.90, 7),
  ('Pencil', 0.80, 50),
  ('Eraser', 0.95, 40),
  ('Ruler', 1.50, 25),
  ('Highlighter', 1.80, 30),
  ('Sticky notes', 2.40, 35),
  ('Scissors', 4.20, 12),
  ('Stapler', 7.90, 10),
  ('Calculator', 14.50, 8),
  ('Folder', 2.10, 45),
  ('Pencil case', 8.90, 15),
  ('Water bottle', 12.00, 18),
  ('Coffee mug', 9.50, 14),
  ('USB stick', 11.90, 22),
  ('Headphones', 39.90, 5),
  ('Laptop stand', 34.50, 6),
  ('Desk chair', 119.00, 2);